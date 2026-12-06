---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/41-sottotitoli-nativi.md]
stato: attuale
---

# 41 - Sottotitoli automatici nativi di Instagram e TikTok

## In breve
- TikTok ha sottotitoli nativi leggibili senza login. Il codice di yt-dlp li prende da tre punti. La via web (`subtitleInfos`) è la più semplice, ma passa dalla sfida JavaScript di TikTok.
- Instagram non espone i sottotitoli automatici dei reel. Né la Graph API né yt-dlp hanno un campo per la trascrizione. Il campo `caption` è il testo scritto dal creator.
- La quota di video con sottotitoli non è stata misurata. Va contata su un campione di creator.
- Gli attori Apify e i servizi a pagamento esistono, ma costano o richiedono una chiave API.
- Per Instagram il testo viene dalla trascrizione dell'audio (Gemini). Le caption native sono un bonus che non si può contare.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| `subtitleInfos` (pagina web TikTok) | Percorso C di yt-dlp. Formato `webvtt`. Se manca `Url` la voce viene scartata | [V] codice letto. Funzionamento attuale [NV] | 2026-12-04 |
| `cla_info.caption_infos` (feed TikTok) | Percorso B. Da API app | [V] codice. Funzionamento [NV] | 2026-12-04 |
| `auto_captions` (API app TikTok) | Percorso A. Richiede `app_info` configurato | [V] codice. Funzionamento [NV] | 2026-12-04 |
| Campo `Source: ASR` | Visto in un issue. yt-dlp lo ignora | [V] (issue). Ignorato da yt-dlp [V] | 2026-12-04 |
| Nome `captionInfos` | Non esiste nel codice. Il nome corretto è `subtitleInfos` | [V] | 2026-12-04 |
| Auto-caption TikTok | Lanciate ad aprile 2021 (inglese americano e giapponese) | [V] (newsroom TikTok) | 2021-04 |
| Auto-caption Instagram | Attive di default per i creator dal 2022 nei video caricati | [V] (blog Instagram) | 2022 |
| Quota di video con sottotitoli | Non trovata | [NV] | 2026-12-04 |
| ScrapeCreators (transcript) | Richiede chiave API. Fallback AI a pagamento | [NV] | 2026-12-04 |
| TranscriptFetch | Crediti gratis: 50 o 100 al mese, fonti discordanti. 0,01 $ a caption | [NV] | 2026-12-04 |
| Caricamento SRT su reel Instagram | Non possibile (fonte RNIB, data non verificata) | [V] | Data non verificata |
| Apify Clockworks, `subtitleLinks` | Campo `videoMeta.subtitleLinks[].downloadLink`. Richiede account Apify e crediti | [V] nome campo dalla doc (snippet). Copertura [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. TikTok, prima scelta a costo zero: provare il percorso `subtitleInfos` con yt-dlp (`--impersonate chrome --write-subs --sub-langs it,en --skip-download`), da PC di casa e senza login. Se non risponde, il fallback è `cla_info`. Non usare il Cloudflare Worker per questo: ha IP datacenter.
2. Misurare la quota: su 50 video di creator pubblici, contare quanti hanno `subtitleInfos` non vuoti e quanti `Source: ASR`. È il dato che manca.
3. Instagram: non contare sulle caption native. Usare la trascrizione dell'audio con Gemini, o l'attore Apify solo se il budget lo permette. Annotare il costo in `costi.md`.
4. Non usare ScrapeCreators o TranscriptFetch per ora: serve una chiave e i crediti gratis non sono chiari.
5. Apify Clockworks: se serve un fallback TikTok già pronto, `videoMeta.subtitleLinks[].downloadLink` è il campo da usare.

Nota: la fonte riporta che la sfida JavaScript di TikTok è stata risolta a marzo 2026 e rotta in parte a settembre 2026 (issue yt-dlp #17604). Gli endpoint web cambiano spesso.

## Correzioni successive
Nessuna sezione di correzione in questa fonte. Test pratici su instagram.com e tiktok.com non fatti: la sessione non risolveva i due domini.

## Pagine wiki collegate
- [Sottotitoli nativi](../concetti/sottotitoli-nativi.md)
- [TikTok](../entita/tiktok.md)
- [Instagram](../entita/instagram.md)
- [yt-dlp](../entita/yt-dlp.md)
- [Apify](../entita/apify.md)
- [ScrapeCreators](../entita/scrapecreators.md)
- [TranscriptFetch](../entita/transcriptfetch.md)
- [Gemini](../entita/gemini.md)
- [Trascrizione video](../concetti/trascrizione-video.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)

## Fonte grezza
[raw/divisione-social/41-sottotitoli-nativi.md](../../raw/divisione-social/41-sottotitoli-nativi.md)
