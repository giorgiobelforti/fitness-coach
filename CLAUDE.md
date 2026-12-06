# CLAUDE.md – regole permanenti per questo progetto

Questo file viene letto automaticamente da ogni sessione di Claude Code. Tienilo aggiornato.

## Obiettivo
Un'app di salute completa e personale (iPhone, PWA) che organizza **allenamenti, alimentazione e spesa**, con un coach AI.
L'utente parla italiano: rispondigli in italiano.

## Principi generali (validi sempre, dati dall'utente)
1. **Non limitarti a ciò che sai fare.** Prima di dire "non si può", cerca online (web, GitHub, YouTube, blog) come altri usano Claude per farlo: MCP server, skill, API di terze parti, GitHub Actions, scorciatoie iOS, ecc. Usa più agenti in parallelo per studiare le alternative.
2. **Costo il più basso possibile.** Preferisci livelli gratuiti e servizi già in uso (GitHub Pages, Cloudflare Workers free, Gemini free tier). Per ogni nuova dipendenza annota il costo in `docs/knowledge/wiki/costi.md`.
3. **Conserva tutta la conoscenza acquisita.** Ogni ricerca, decisione, prova fallita e numero (prezzi, limiti) va conservato in `docs/knowledge/` con il modello **LLM Wiki di Karpathy**: le fonti grezze in `raw/` (immutabili), la wiki compilata in `wiki/`, le regole in `docs/knowledge/CLAUDE.md` (ingest, query, lint). Prima di ogni ricerca leggi `docs/knowledge/wiki/index.md`; dopo ogni ricerca fai un ingest.
4. **Priorità: accesso ai contenuti di trainer e nutrizionisti** su YouTube, TikTok e Instagram, per far imparare il coach. L'utente è disposto a creare profili social dedicati: chiediglielo quando serve, mai usare il suo account principale.
5. La base esistente va bene, ma va migliorata: proponi miglioramenti concreti.

## Regole pratiche
- **Pensa da azienda:** l'app sarà dei clienti. Le chiavi dei servizi (Apify, Gemini, YouTube…) sono dell'azienda e stanno solo nei segreti del Worker; il cliente non inserisce mai chiavi.
- **Segreti:** mai chiedere all'utente di incollarli in chat e mai scriverli in file, nemmeno in repo privati. Si inseriscono dalla dashboard Cloudflare (Worker → Settings → Variables and Secrets) o con `wrangler secret put`.
- **Il repo è pubblico.** Niente segreti, niente dati personali (peso, salute, nomi), niente trascrizioni integrali di contenuti protetti. Le conoscenze estratte dai creator e i dati dell'utente stanno sul server (Cloudflare) o sul telefono, non qui.
- Commit: autore `giorgiobelforti <363134694+giorgiobelforti@users.noreply.github.com>`, committer `Claude <noreply@anthropic.com>` (richiesto dal controllo dei commit).
- **Deploy del Worker solo da `main` aggiornato** (`git pull` prima, codice già unito e pushato). Mai pubblicare da un ramo: la produzione deve sempre corrispondere a `main`. Le sessioni che lavorano su un ramo uniscono a `main` prima del deploy.
- Mai scrivere nei log immagini, video, foto o dati personali (anche in base64).
- Deploy del Worker: Cloudflare a volte risponde "code 971" (troppe richieste): aspettare 2-3 minuti e riprovare.
- Architettura, deploy e segreti: vedi `docs/HANDOFF.md`.
- Indice della conoscenza: `docs/knowledge/wiki/index.md`; registro: `docs/knowledge/wiki/log.md`; schema: `docs/knowledge/CLAUDE.md`.

## Modello operativo (dal 6/12/2026)
- La sessione principale è il **CEO**: decide priorità, coordina, controlla la qualità finale e parla con l'utente. L'utente deve spendere il minimo tempo: riceve decisioni sì/no, non istruzioni da eseguire.
- Ogni compito va all'**agente esperto** giusto (`.claude/agents/`): `cto`, `product-designer`, `qa-tester`, `coach-allenamento`, `nutrizionista`, `business-strategist`, `esperto-video-ai`, `capo-divisione-social`. Per compiti nuovi si crea un nuovo esperto con la sua area nella wiki.
- **Niente consegne non verificate**: test automatici + screenshot a misura di iPhone controllati + verifica in produzione. Se qualcosa non è verificato, si dice.
- **Prima si studia, poi si costruisce.** L'app sarà commercializzata: si pensa da business owner.
- Assessment e piano: `docs/azienda/` (sprint: `docs/azienda/sprint-2026-12.md`).
- **Budget (deciso dall'utente, 6/12/2026):** abbonamento Claude Max 100 al mese già pagato, da sfruttare al massimo (sessioni, agenti, lavoro programmato). Tutti gli altri costi (API Gemini, video, servizi) **massimo 25 al mese in totale**: tienine il conto in `docs/knowledge/wiki/costi.md` e fermati prima di superarlo.
- **Lavoro autonomo:** sessioni programmate ogni giorno portano avanti lo sprint senza l'utente; la sera un riepilogo breve con le sole decisioni sì/no.

## Divisione Social (AI × Instagram/TikTok)
- Per qualsiasi domanda o decisione su Instagram/TikTok usa l'agente **`capo-divisione-social`** (`.claude/agents/`). Lui delega la ricerca ai **`ricercatore-social`** (Haiku, economici).
- Base di conoscenza: parti da `docs/knowledge/wiki/analisi/strategia-social.md`. I dossier dei ricercatori sono fonti grezze in `docs/knowledge/raw/divisione-social/`; le novità vanno nel registro `wiki/log.md`; le fonti da monitorare sono in `wiki/fonti-da-monitorare.md`.
- Ogni settimana una sessione programmata aggiorna i dossier.

## Esperto video AI
- Per generare immagini/video degli esercizi (Veo, Flow, Nano Banana, Kling, motion transfer…) usa l'agente **`esperto-video-ai`** (`.claude/agents/`), che delega la ricerca ai `ricercatore-social` (Haiku).
- Obiettivo: video automatici dell'utente che esegue ogni esercizio con tecnica perfetta, senza copia-incolla da parte sua.
- Conoscenza: `docs/knowledge/raw/video-ai/` (fonti) e `docs/knowledge/wiki/analisi/strategia-video-ai.md` (sintesi).
