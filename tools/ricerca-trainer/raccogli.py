"""
Raccoglie trascrizioni (e fotogrammi) dei video di tecnica dei trainer scelti,
per gli esercizi della libreria dell'app Coach.

  1. YouTube (principale): elenca i video del canale, tiene quelli il cui titolo
     nomina un nostro esercizio, scarica i sottotitoli (nessuna IA necessaria).
  2. Instagram (facoltativo, --instagram N): ultimi N reel, descrizione +
     trascrizione con faster-whisper.

Risultato: cartella "risultati" + file "risultati-trainer.zip" da mandare a Claude.

Uso (dal Prompt dei comandi, nella cartella dello script):
  python raccogli.py --prova          prova veloce: 1 trainer, pochi esercizi
  python raccogli.py                  tutti i trainer
  python raccogli.py --solo doctor-jo
  python raccogli.py --instagram 30   aggiunge gli ultimi 30 reel per trainer
"""
from __future__ import annotations

import argparse
import csv
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
import zipfile
from pathlib import Path

QUI = Path(__file__).resolve().parent
USCITA = QUI / "risultati"
PAROLE_TUTORIAL = (
    "how to", "technique", "form", "mistake", "tutorial", "guide", "cue", "fix",
    "proper", "correct", "explained", "beginner", "tips", "stretch", "pose",
)

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # console di Windows
except Exception:
    pass


# ---------------------------------------------------------------- utilità ----

def log(msg: str) -> None:
    print(msg, flush=True)
    with open(USCITA / "log.txt", "a", encoding="utf-8") as f:
        f.write(msg + "\n")


def normalizza(s: str) -> str:
    s = s.lower().replace("'", "").replace("’", "")
    s = re.sub(r"[^a-z0-9àèéìòù]+", " ", s)
    return f" {s.strip()} "


def trova_esercizi(testo: str, esercizi: list[dict]) -> list[str]:
    """Id degli esercizi nominati nel testo. Se due nomi si sovrappongono
    ("squat" dentro "front squat") vince quello più lungo."""
    t = normalizza(testo)
    trovati: list[tuple[str, str]] = []
    for e in esercizi:
        for nome in {e["nome"], *e["alias"]}:
            n = normalizza(nome).strip()
            if n and re.search(r"(?<![a-z0-9])" + re.escape(n) + r"(e?s)?(?![a-z0-9])", t):
                trovati.append((e["id"], n))
    tenuti: list[str] = []
    for eid, n in trovati:
        coperto = any(eid2 != eid and n != n2 and n in n2 for eid2, n2 in trovati)
        if not coperto and eid not in tenuti:
            tenuti.append(eid)
    return tenuti


def punteggio(titolo: str, visualizzazioni: int | None) -> tuple[int, int]:
    t = titolo.lower()
    return (sum(p in t for p in PAROLE_TUTORIAL), visualizzazioni or 0)


def vtt_in_testo(vtt: str) -> str:
    """Sottotitoli VTT -> testo leggibile, con un riferimento [mm:ss] ogni ~30 s."""
    righe_out: list[str] = []
    ultima = ""
    ultimo_segno = -999.0
    inizio = 0.0
    for riga in vtt.splitlines():
        riga = riga.strip()
        if not riga or riga.startswith(("WEBVTT", "Kind:", "Language:", "NOTE")) or riga.isdigit():
            continue
        if "-->" in riga:
            m = re.match(r"(?:(\d+):)?(\d+):(\d+)[.,]", riga)
            if m:
                h, mi, se = int(m.group(1) or 0), int(m.group(2)), int(m.group(3))
                inizio = h * 3600 + mi * 60 + se
            continue
        testo = html.unescape(re.sub(r"<[^>]+>", "", riga)).strip()
        if not testo or testo == ultima:
            continue
        if inizio - ultimo_segno >= 30:
            righe_out.append(f"\n[{int(inizio // 60):02d}:{int(inizio % 60):02d}]")
            ultimo_segno = inizio
        righe_out.append(testo)
        ultima = testo
    return " ".join(righe_out).replace(" \n", "\n").strip()


def ffmpeg() -> str | None:
    return shutil.which("ffmpeg")


def estrai_fotogrammi(video: Path, destinazione: Path, n: int, durata: float | None) -> int:
    if not ffmpeg() or n <= 0:
        return 0
    durata = durata or 30
    fps = max(n / max(durata, 1), 0.01)
    schema = str(destinazione) + "_f%02d.jpg"
    subprocess.run(
        [ffmpeg(), "-loglevel", "error", "-y", "-i", str(video),
         "-vf", f"fps={fps:.4f},scale=480:-2", "-frames:v", str(n), "-q:v", "5", schema],
        check=False,
    )
    return len(list(destinazione.parent.glob(destinazione.name + "_f*.jpg")))


_whisper = None


def trascrivi_audio(file: Path) -> str:
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel  # pip install faster-whisper
        log("   (carico il modello Whisper 'small': la prima volta lo scarica, ~500 MB)")
        _whisper = WhisperModel("small", device="cpu", compute_type="int8")
    segmenti, _ = _whisper.transcribe(str(file), vad_filter=True)
    out = []
    for s in segmenti:
        out.append(f"[{int(s.start // 60):02d}:{int(s.start % 60):02d}] {s.text.strip()}")
    return "\n".join(out)


def whisper_disponibile() -> bool:
    try:
        import faster_whisper  # noqa: F401
        return True
    except ImportError:
        return False


def scrivi_scheda(percorso: Path, intestazione: dict, testo: str) -> None:
    percorso.parent.mkdir(parents=True, exist_ok=True)
    righe = [f"{k}: {v}" for k, v in intestazione.items() if v]
    percorso.write_text("\n".join(righe) + "\n\n--- TRASCRIZIONE ---\n" + (testo or "(nessuna)") + "\n",
                        encoding="utf-8")


# ---------------------------------------------------------------- YouTube ----

def ydl(opzioni: dict):
    import yt_dlp
    base = {"quiet": True, "no_warnings": True, "ignoreerrors": True,
            "sleep_interval_requests": 1, "retries": 3}
    base.update(opzioni)
    return yt_dlp.YoutubeDL(base)


def elenca_canale(url: str) -> list[dict]:
    video: list[dict] = []
    for scheda in ("/videos", "/shorts"):
        with ydl({"extract_flat": "in_playlist"}) as y:
            info = y.extract_info(url.rstrip("/") + scheda, download=False)
        for e in (info or {}).get("entries") or []:
            if e and e.get("id") and e.get("title"):
                e["_short"] = scheda == "/shorts"
                video.append(e)
    return video


def cerca(query: str, filtro: str, quanti: int = 10) -> list[dict]:
    with ydl({"extract_flat": "in_playlist"}) as y:
        info = y.extract_info(f"ytsearch{quanti}:{query}", download=False)
    out = []
    for e in (info or {}).get("entries") or []:
        if not e or not e.get("title"):
            continue
        canale = f"{e.get('channel') or ''} {e.get('uploader') or ''}".lower()
        if filtro.lower() in canale:
            e["_short"] = "/shorts/" in (e.get("url") or "")
            out.append(e)
    return out


def scarica_video_youtube(v: dict, trainer: dict, esercizio_id: str, args, indice: list) -> None:
    vid = v["id"]
    cartella = USCITA / trainer["id"] / esercizio_id
    scheda = cartella / f"yt_{vid}.txt"
    if scheda.exists():
        log(f"   = già fatto: {v['title']}")
        indice.append([trainer["id"], "youtube", esercizio_id, v["title"], f"https://youtu.be/{vid}", "", str(scheda.relative_to(USCITA))])
        return
    url = f"https://www.youtube.com/watch?v={vid}"
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        with ydl({
            "skip_download": True, "writesubtitles": True, "writeautomaticsub": True,
            "subtitleslangs": ["en", "en-US", "en-GB", "en-orig"], "subtitlesformat": "vtt",
            "outtmpl": {"default": str(tmp / "%(id)s.%(ext)s")},
        }) as y:
            info = y.extract_info(url, download=True) or {}
        vtt = sorted(tmp.glob("*.vtt"), key=lambda p: (".en.vtt" not in p.name, p.name))
        testo = vtt_in_testo(vtt[0].read_text(encoding="utf-8", errors="replace")) if vtt else ""
        fonte = "sottotitoli YouTube" if testo else ""
        durata = info.get("duration") or v.get("duration")

        if not testo and args.whisper:
            with ydl({"format": "ba/b", "outtmpl": {"default": str(tmp / "audio.%(ext)s")}}) as y:
                y.download([url])
            audio = next(iter(tmp.glob("audio.*")), None)
            if audio:
                testo, fonte = trascrivi_audio(audio), "whisper"

        n_foto = 0
        breve = v.get("_short") or (durata and durata <= 180)
        if args.fotogrammi and breve and ffmpeg():
            with ydl({"format": "bv*[height<=480]/b[height<=480]/wv*/w",
                      "outtmpl": {"default": str(tmp / "video.%(ext)s")}}) as y:
                y.download([url])
            vf = next(iter(tmp.glob("video.*")), None)
            if vf:
                cartella.mkdir(parents=True, exist_ok=True)
                n_foto = estrai_fotogrammi(vf, cartella / f"yt_{vid}", args.fotogrammi, durata)

    scrivi_scheda(scheda, {
        "Trainer": trainer["nome"], "Esercizio": esercizio_id, "Titolo": info.get("title") or v["title"],
        "URL": url, "Durata (s)": durata, "Data": info.get("upload_date"),
        "Fonte testo": fonte or "nessun sottotitolo (usa --whisper)", "Fotogrammi": n_foto or "",
        "Descrizione": (info.get("description") or "")[:3000],
    }, testo)
    indice.append([trainer["id"], "youtube", esercizio_id, v["title"], url, durata or "", str(scheda.relative_to(USCITA))])
    log(f"   + {v['title']}  ({fonte or 'senza testo'}{', ' + str(n_foto) + ' foto' if n_foto else ''})")


def youtube_trainer(trainer: dict, esercizi: list[dict], args, indice: list, riepilogo: dict) -> None:
    log(f"\n=== {trainer['nome']} — YouTube ===")
    scelti: dict[str, list[dict]] = {e["id"]: [] for e in esercizi}
    canale_ok = False
    if trainer.get("youtube"):
        try:
            video = elenca_canale(trainer["youtube"])
        except Exception as err:  # noqa: BLE001
            video = []
            log(f"   ! canale non leggibile: {err}")
        if video:
            canale_ok = True
            log(f"   canale trovato: {len(video)} video. Cerco gli esercizi nei titoli…")
            for v in video:
                for eid in trova_esercizi(v["title"], esercizi):
                    scelti[eid].append(v)
        else:
            log(f"   ! nessun video dal canale {trainer['youtube']}: passo alla ricerca per nome")
    if not canale_ok:
        for e in esercizi:
            for v in cerca(f"{trainer['cerca']} {e['nome']}", trainer["filtro_canale"]):
                if e["id"] in trova_esercizi(v["title"], esercizi):
                    scelti[e["id"]].append(v)
            time.sleep(1)
    riepilogo[trainer["id"]] = {"canale_letto": canale_ok, "esercizi_coperti": 0, "video": 0}
    for e in esercizi:
        candidati = {v["id"]: v for v in scelti[e["id"]]}.values()
        migliori = sorted(candidati, key=lambda v: punteggio(v["title"], v.get("view_count")), reverse=True)
        migliori = migliori[: args.max_per_esercizio]
        if not migliori:
            continue
        riepilogo[trainer["id"]]["esercizi_coperti"] += 1
        log(f" - {e['nome']}: {len(migliori)} video")
        for v in migliori:
            try:
                scarica_video_youtube(v, trainer, e["id"], args, indice)
                riepilogo[trainer["id"]]["video"] += 1
            except Exception as err:  # noqa: BLE001
                log(f"   ! errore su {v.get('title')}: {err}")
            time.sleep(args.pausa)


# -------------------------------------------------------------- Instagram ----

def instagram_trainer(trainer: dict, esercizi: list[dict], args, indice: list) -> None:
    handle = trainer.get("instagram")
    if not handle:
        return
    log(f"\n=== {trainer['nome']} — Instagram @{handle} (ultimi {args.instagram} reel) ===")
    try:
        import instaloader
    except ImportError:
        log("   ! manca instaloader: esegui  python -m pip install instaloader")
        return
    L = instaloader.Instaloader(download_pictures=False, download_videos=False,
                                download_video_thumbnails=False, save_metadata=False, quiet=True)
    if args.ig_utente:
        try:
            L.load_session_from_file(args.ig_utente)
        except Exception as err:  # noqa: BLE001
            log(f"   ! sessione non trovata ({err}). Esegui prima:  instaloader --login {args.ig_utente}")
    try:
        profilo = instaloader.Profile.from_username(L.context, handle)
    except Exception as err:  # noqa: BLE001
        log(f"   ! profilo non leggibile ({err}). Spesso Instagram chiede il login: vedi LEGGIMI.")
        return
    usa_whisper = whisper_disponibile()
    if not usa_whisper:
        log("   (faster-whisper non installato: salvo solo le descrizioni dei reel)")
    fatti = 0
    try:
        for post in profilo.get_posts():
            if fatti >= args.instagram:
                break
            if not post.is_video:
                continue
            fatti += 1
            didascalia = post.caption or ""
            testo, n_foto = "", 0
            with tempfile.TemporaryDirectory() as tmp:
                vf = Path(tmp) / "reel.mp4"
                if usa_whisper or (args.fotogrammi and ffmpeg()):
                    try:
                        urllib.request.urlretrieve(post.video_url, vf)
                    except Exception as err:  # noqa: BLE001
                        log(f"   ! download reel fallito: {err}")
                if vf.exists() and usa_whisper:
                    testo = trascrivi_audio(vf)
                ids = trova_esercizi(didascalia + " " + testo, esercizi) or ["_non_classificati"]
                cartella = USCITA / trainer["id"] / ids[0]
                if vf.exists() and args.fotogrammi:
                    cartella.mkdir(parents=True, exist_ok=True)
                    n_foto = estrai_fotogrammi(vf, cartella / f"ig_{post.shortcode}", args.fotogrammi,
                                               post.video_duration)
            url = f"https://www.instagram.com/reel/{post.shortcode}/"
            for eid in ids:
                scheda = USCITA / trainer["id"] / eid / f"ig_{post.shortcode}.txt"
                scrivi_scheda(scheda, {
                    "Trainer": trainer["nome"], "Esercizio": eid, "URL": url,
                    "Data": post.date_utc.date().isoformat(), "Durata (s)": post.video_duration,
                    "Fonte testo": "whisper" if testo else "solo descrizione",
                    "Fotogrammi": n_foto or "", "Descrizione": didascalia[:3000],
                }, testo)
                indice.append([trainer["id"], "instagram", eid, didascalia[:80].replace("\n", " "), url,
                               post.video_duration or "", str(scheda.relative_to(USCITA))])
            log(f"   + reel {post.shortcode} → {', '.join(ids)}")
            time.sleep(args.pausa + 3)
    except Exception as err:  # noqa: BLE001
        log(f"   ! Instagram ha interrotto la lettura dopo {fatti} reel: {err}")


# ------------------------------------------------------------------ main -----

def controlla_requisiti() -> None:
    try:
        import yt_dlp  # noqa: F401
    except ImportError:
        sys.exit("Manca yt-dlp. Esegui:  python -m pip install -U yt-dlp")
    if not ffmpeg():
        print("Nota: ffmpeg non trovato, quindi niente fotogrammi (vedi LEGGIMI).")


def main() -> None:
    ap = argparse.ArgumentParser(description="Raccolta trascrizioni dei trainer per l'app Coach")
    ap.add_argument("--prova", action="store_true", help="prova veloce: primo trainer, 5 esercizi, 1 video ciascuno")
    ap.add_argument("--solo", help="id del trainer (vedi trainer.json), separati da virgola")
    ap.add_argument("--max-per-esercizio", type=int, default=3)
    ap.add_argument("--fotogrammi", type=int, default=6, help="fotogrammi per i video brevi (0 = nessuno)")
    ap.add_argument("--whisper", action="store_true", help="trascrivi con Whisper i video YouTube senza sottotitoli")
    ap.add_argument("--instagram", type=int, default=0, help="quanti reel Instagram per trainer (0 = salta)")
    ap.add_argument("--ig-utente", help="account Instagram secondario già collegato con 'instaloader --login'")
    ap.add_argument("--pausa", type=float, default=2.0, help="secondi di pausa tra un video e l'altro")
    args = ap.parse_args()

    USCITA.mkdir(exist_ok=True)
    controlla_requisiti()
    esercizi = json.loads((QUI / "esercizi.json").read_text(encoding="utf-8"))
    trainers = json.loads((QUI / "trainer.json").read_text(encoding="utf-8"))["trainer"]
    if args.solo:
        voluti = {s.strip() for s in args.solo.split(",")}
        trainers = [t for t in trainers if t["id"] in voluti]
    if args.prova:
        trainers = trainers[:1]
        args.max_per_esercizio = 1
        args.instagram = min(args.instagram, 3)

    indice: list[list] = []
    riepilogo: dict = {}
    for t in trainers:
        suoi = [e for e in esercizi if e["area"] in t["aree"]]
        if t.get("esercizi"):
            suoi = [e for e in suoi if e["id"] in t["esercizi"]]
        if args.prova:
            suoi = suoi[:5]
        try:
            youtube_trainer(t, suoi, args, indice, riepilogo)
        except Exception as err:  # noqa: BLE001
            log(f"!! YouTube non disponibile per {t['nome']}: {err}")
        if args.instagram:
            instagram_trainer(t, suoi, args, indice)

    with open(USCITA / "indice.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["trainer", "piattaforma", "esercizio", "titolo", "url", "durata_s", "file"])
        w.writerows(indice)
    (USCITA / "riepilogo.json").write_text(json.dumps(riepilogo, indent=1, ensure_ascii=False), encoding="utf-8")

    zip_path = QUI / "risultati-trainer.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for p in USCITA.rglob("*"):
            if p.is_file():
                z.write(p, p.relative_to(QUI))
    log(f"\nFatto. {len(indice)} schede raccolte.")
    for tid, r in riepilogo.items():
        stato = "canale ok" if r["canale_letto"] else "ricerca per nome"
        log(f"  {tid}: {r['video']} video su {r['esercizi_coperti']} esercizi ({stato})")
    log(f"\nManda a Claude questo file:  {zip_path}")


if __name__ == "__main__":
    main()
