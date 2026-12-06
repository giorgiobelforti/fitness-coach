# CLAUDE.md – regole permanenti per questo progetto

Questo file viene letto automaticamente da ogni sessione di Claude Code. Tienilo aggiornato.

## Obiettivo
Un'app di salute completa e personale (iPhone, PWA) che organizza **allenamenti, alimentazione e spesa**, con un coach AI.
L'utente parla italiano: rispondigli in italiano.

## Principi generali (validi sempre, dati dall'utente)
1. **Non limitarti a ciò che sai fare.** Prima di dire "non si può", cerca online (web, GitHub, YouTube, blog) come altri usano Claude per farlo: MCP server, skill, API di terze parti, GitHub Actions, scorciatoie iOS, ecc. Usa più agenti in parallelo per studiare le alternative.
2. **Costo il più basso possibile.** Preferisci livelli gratuiti e servizi già in uso (GitHub Pages, Cloudflare Workers free, Gemini free tier). Per ogni nuova dipendenza annota il costo in `docs/knowledge/costi.md`.
3. **Conserva tutta la conoscenza acquisita.** Ogni ricerca, decisione, prova fallita e numero (prezzi, limiti) va scritto in `docs/knowledge/` prima di chiudere la sessione. Non ripetere ricerche già fatte: leggi prima quei file.
4. **Priorità: accesso ai contenuti di trainer e nutrizionisti** su YouTube, TikTok e Instagram, per far imparare il coach. L'utente è disposto a creare profili social dedicati: chiediglielo quando serve, mai usare il suo account principale.
5. La base esistente va bene, ma va migliorata: proponi miglioramenti concreti.

## Regole pratiche
- **Il repo è pubblico.** Niente segreti, niente dati personali (peso, salute, nomi), niente trascrizioni integrali di contenuti protetti. Le conoscenze estratte dai creator e i dati dell'utente stanno sul server (Cloudflare) o sul telefono, non qui.
- Commit: autore `giorgiobelforti <363134694+giorgiobelforti@users.noreply.github.com>`, committer `Claude <noreply@anthropic.com>` (richiesto dal controllo dei commit).
- Deploy del Worker: Cloudflare a volte risponde "code 971" (troppe richieste): aspettare 2-3 minuti e riprovare.
- Architettura, deploy e segreti: vedi `docs/HANDOFF.md`.
- Indice della conoscenza: `docs/knowledge/README.md`.

## Divisione Social (AI × Instagram/TikTok)
- Per qualsiasi domanda o decisione su Instagram/TikTok usa l'agente **`capo-divisione-social`** (`.claude/agents/`). Lui delega la ricerca ai **`ricercatore-social`** (Haiku, economici).
- Base di conoscenza: `docs/knowledge/divisione-social/`. Parti sempre da `00-brief-capo-divisione.md`. Novità in `changelog.md`, fonti da monitorare in `watchlist.md`.
- Ogni settimana una sessione programmata aggiorna i dossier.

## Divisione Nutrizione (nutrizione basata su prove)
- Per qualsiasi domanda di nutrizione che richieda numeri o prove usa l'agente **`capo-divisione-nutrizione`**. Lui delega ai **`ricercatore-nutrizione`** (Sonnet) e fa controllare ogni scheda ai **`verificatore-nutrizione`** (Opus).
- Metodo e regole: `docs/knowledge/divisione-nutrizione/00-metodo.md`. Curriculum in `curriculum.md`, fonti da monitorare in `watchlist.md`, novità in `changelog.md`.
- **I contenuti (schede, pagine wiki, citazioni) stanno solo su Cloudflare D1** (`fitness-coach-kb`) e si leggono con `node scripts/kb/kb.mjs` (`help`, `search`, `card`, `page`, `coverage`). Mai scriverli in file del repo.
- Nessun numero di nutrizione a memoria: prima `kb.mjs search`; se manca, dillo e proponi di studiarlo.
- Aggiornamento sulla ricerca: una sessione programmata al mese.
