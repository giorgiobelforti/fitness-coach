---
tipo: analisi
aggiornato: 2026-12-06
fonti: [wiki/ (sezioni "Contraddizioni e dubbi" di tutte le pagine)]
stato: attuale
---
# Contraddizioni aperte (lint del 2026-12-06)

Raccolta dei punti in cui le fonti non concordano, emersi durante la compilazione della wiki. Si chiude un punto quando una fonte nuova o una prova lo risolve: in quel caso si aggiorna la pagina indicata e si registra nel [log](../log.md).

## Priorità alta (cambiano costi o decisioni)
| # | Tema | Versioni in conflitto | Pagina | Come chiuderlo |
|---|---|---|---|---|
| 1 | Prezzo Apify Instagram Reel Scraper | 2,30 / 1,00 / 1,30 / 2,70 $ per 1000 | [apify](../entita/apify.md) | Prima run reale: leggere `usageTotalUsd` |
| 2 | Costo e uso di Clockworks (TikTok) sul piano Free | 0,3–0,6 $/mese (brief) contro 0,90–3,00 $ per 300 video (`45`); attori di terzi forse solo in demo sul Free | [apify](../entita/apify.md), [tiktok](../entita/tiktok.md) | Prima run reale |
| 3 | Costo di Gemini a pagamento | ≈1,6 / 2–3 / 3,3 $ al mese, ≈7 $ nel caso peggiore; token video 258/s contro 70 per fotogramma (LOW) | [gemini](../entita/gemini.md) | Fattura del primo mese |
| 4 | Errore 400 "User location" di Gemini dal Worker | Rischio alto (`63`, `64`) contro la Biblioteca che oggi riceve risposte | [gemini](../entita/gemini.md), [youtube](../entita/youtube.md) | Log del Worker |
| 5 | Limite gratuito di Gemini | 8 h di video/giorno (doc) contro 20 richieste/giorno (errore reale su 3.8-flash) e ≈40 video/giorno osservati | [gemini-free-tier-ue](../concetti/gemini-free-tier-ue.md) | Superato: Gemini a pagamento dal 2026-12-06 |
| 6 | Amministratore della Pagina Facebook per Make/Windsor | Profilo personale (`55`, `65`) contro divieto dell'account principale (`CLAUDE.md`) | [profilo-dedicato](../concetti/profilo-dedicato.md) | **Decisione dell'utente** |
| 7 | Workers AI e dati personali | "Via a costo zero per tutta l'app" contro sede di elaborazione UE non dichiarata (`57`) | [workers-ai](../entita/workers-ai.md) | Regola attuale: solo contenuti pubblici dei creator |

## Priorità media
| # | Tema | Conflitto | Pagina |
|---|---|---|---|
| 8 | TranscriptFetch crediti gratuiti | 50/mese (README) contro 100/mese (fonti terze) | [transcriptfetch](../entita/transcriptfetch.md) |
| 9 | Make Free e Windsor Free | Valori confermati solo da blog di terzi; API di Windsor sul Free non verificata | [make](../entita/make.md), [windsor-ai](../entita/windsor-ai.md) |
| 10 | Limite di Business Discovery | 200/ora (blog) contro 240–1.000 contro 1.000/ora (giugno 2026) | [business-discovery](../concetti/business-discovery.md) |
| 11 | Data dell'oEmbed Instagram senza token e campi TikTok | 15/05 contro 15/06/2026; titolo e autore TikTok sì o no | [oembed](../concetti/oembed.md) |
| 12 | Target di impersonation yt-dlp su Windows | chrome-146 funziona (issue, macOS) contro non verificato su Windows | [yt-dlp](../entita/yt-dlp.md) |
| 13 | Account secondario in `raccogli.py` | Lo script lo consente (LEGGIMI) contro la strategia che vuole la modalità anonima | [pc-windows](../entita/pc-windows.md) |
| 14 | Frequenza del Piano B | Pull ogni 5–15 minuti (`46`) contro due volte a settimana (`28`) | [pc-windows](../entita/pc-windows.md) |
| 15 | Header di opt-out TDM | `tdm-reservation` confermato (`07`) contro nome non confermato (`62`) | [opt-out-tdm](../concetti/opt-out-tdm.md) |
| 16 | Limite inline di Gemini | 20 MB contro 100 MB (gennaio 2026); il codice manda fino a 14 MB, quindi sicuro in entrambi i casi | [gemini](../entita/gemini.md) |
| 17 | Data Portability API di TikTok, tempi dell'export Instagram | Da minuti a 48 ore, fino a 30 giorni | [export-dati-personali](../concetti/export-dati-personali.md) |

## Priorità bassa
| # | Tema | Conflitto |
|---|---|---|
| 18 | Dr Idz su YouTube | "Nessun canale" (`43`) contro ID in `creators.ts` (`29`) |
| 19 | Shorts di Nippard, RP e Squat University | Dati per confermati (`20`) contro non verificabili (`21a`, `21b`) |
| 20 | Whisper: neuroni al minuto | 46,6 / 46,63 / 46,7 (turbo) e 41,14 (base): differenze di arrotondamento |
| 21 | Browser Run: browser concorrenti | 1 contro 3 |
| 22 | Community Skool gratuite | "Una quindicina" contro un numero minore in `33` |
| 23 | Video esercizi | Trasferimento di movimento da clip (contro i ToS) contro immagini generate nell'app |
| 24 | Stronger by Science | Proposto come fonte di testo (`20`) contro nessun feed pubblico trovato (`35`, `56`) |
