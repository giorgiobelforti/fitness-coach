#!/usr/bin/env python3
"""Rigenera wiki/index.md dalle pagine della wiki (frontmatter + prima riga di "In breve").

Uso, da docs/knowledge/:  python3 tools/genera_indice.py
Controlla anche i link relativi rotti e le pagine orfane (utile per il lint).
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIKI = os.path.join(ROOT, "wiki")

SEZIONI = [
    ("Pagine operative e di sintesi", ""),
    ("Analisi e decisioni", "analisi"),
    ("Entità (strumenti, servizi, piattaforme)", "entita"),
    ("Concetti", "concetti"),
    ("Fonti (una pagina per fonte grezza)", "fonti"),
]


def leggi(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def meta(testo):
    fm = {}
    m = re.match(r"---\n(.*?)\n---\n", testo, re.S)
    if m:
        for riga in m.group(1).splitlines():
            if ":" in riga:
                k, v = riga.split(":", 1)
                fm[k.strip()] = v.strip()
        testo = testo[m.end():]
    titolo = re.search(r"^# (.+)$", testo, re.M)
    sintesi = ""
    m2 = re.search(r"\*\*In breve\*\*[:\s]*\n*(.+)|##+ In breve\s*\n+(.+)", testo)
    if m2:
        sintesi = (m2.group(1) or m2.group(2) or "").strip()
    if not sintesi:
        for riga in testo.splitlines():
            r = riga.strip()
            if r and not r.startswith(("#", ">", "|", "-", "```")):
                sintesi = r
                break
    sintesi = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", sintesi)
    sintesi = sintesi.lstrip("-* ").replace("|", "/")
    if len(sintesi) > 160:
        sintesi = sintesi[:157].rsplit(" ", 1)[0] + "…"
    return (titolo.group(1).strip() if titolo else ""), sintesi, fm


def pagine(sotto):
    base = os.path.join(WIKI, sotto) if sotto else WIKI
    if not os.path.isdir(base):
        return []
    out = []
    for nome in sorted(os.listdir(base)):
        if nome.endswith(".md") and not (sotto == "" and nome in ("index.md",)):
            out.append(os.path.join(sotto, nome) if sotto else nome)
    return out


def main():
    righe = [
        "---", "tipo: operativo", "aggiornato: AUTO", "fonti: []", "stato: attuale", "---",
        "# Indice della wiki",
        "",
        "Catalogo di tutte le pagine (generato da `tools/genera_indice.py`). Si legge **per primo**. "
        "Regole in [../CLAUDE.md](../CLAUDE.md); registro in [log.md](log.md); sintesi generale in [panoramica.md](panoramica.md).",
        "",
    ]
    totale = 0
    for titolo_sez, sotto in SEZIONI:
        elenco = pagine(sotto)
        if not elenco:
            continue
        righe += [f"## {titolo_sez} ({len(elenco)})", "", "| Pagina | Sintesi | Stato |", "|---|---|---|"]
        for rel in elenco:
            t, s, fm = meta(leggi(os.path.join(WIKI, rel)))
            righe.append(f"| [{t or rel}]({rel}) | {s} | {fm.get('stato', '')} |")
            totale += 1
        righe.append("")
    from datetime import date
    testo = "\n".join(righe).replace("aggiornato: AUTO", f"aggiornato: {date.today().isoformat()}")
    with open(os.path.join(WIKI, "index.md"), "w", encoding="utf-8") as f:
        f.write(testo)
    print(f"index.md: {totale} pagine")

    # Lint: link rotti e pagine orfane
    entranti = {}
    rotti = []
    for cartella, _, files in os.walk(WIKI):
        for nome in files:
            if not nome.endswith(".md"):
                continue
            p = os.path.join(cartella, nome)
            for link in re.findall(r"\]\(([^)#\s]+\.md)(?:#[^)]*)?\)", leggi(p)):
                if link.startswith("http"):
                    continue
                dest = os.path.normpath(os.path.join(cartella, link))
                if not os.path.exists(dest):
                    rotti.append((os.path.relpath(p, ROOT), link))
                else:
                    entranti.setdefault(dest, set()).add(p)
    orfane = []
    for cartella, _, files in os.walk(WIKI):
        for nome in files:
            p = os.path.join(cartella, nome)
            if nome.endswith(".md") and nome != "index.md" and len(entranti.get(p, set()) - {os.path.join(WIKI, "index.md")}) == 0:
                orfane.append(os.path.relpath(p, ROOT))
    print(f"link rotti: {len(rotti)}")
    for a, b in rotti[:200]:
        print(f"  ROTTO {a} -> {b}")
    print(f"pagine orfane (solo l'indice le linka): {len(orfane)}")
    for o in sorted(orfane):
        print(f"  ORFANA {o}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
