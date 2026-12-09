---
tipo: operativo
aggiornato: 2026-12-09
stato: attuale
---
# Prompt per Gemini: estrarre la conoscenza dai video dei trainer

**Perché.** YouTube è bloccato nell'ambiente di Claude e le API Gemini sono senza crediti. L'utente usa l'app Gemini, che guarda i video YouTube, e salva le risposte in Google Docs. Il CEO le legge con il connettore Google Drive e le importa sul server (database Cloudflare o repo privato), mai in questo repo pubblico.

**Cosa chiediamo:** conoscenza strutturata nello schema delle schede esercizio, non trascrizioni integrali. Per le immagini chiediamo i minutaggi delle posizioni chiave (partenza, punto più basso, metà della risalita) e una descrizione del corpo in quelle posizioni.

**Trainer prioritari** (dettagli in [creator.md](../creator.md)):
- **Palestra:** Jeff Nippard, Squat University, E3 Rehab, Dr. Milo Wolf, Mike Israetel / RP Strength.
- **Calisthenics** [NV, da verificare]: FitnessFAQs, Calisthenicmovement, Hybrid Calisthenics, Antranik.
- **Yoga e mobilità:** Yoga With Adriene, Yoga with Kassandra, Tom Merrick.

Il prompt da incollare è nella risposta del CEO del 9/12/2026 ed è ripetuto sotto.

```text
Sei un preparatore atletico esperto. Ti do un canale YouTube: {CANALE}.

1. Cerca sul canale i 15 video più utili per insegnare gli esercizi: tecnica di un esercizio, errori comuni, progressioni e regressioni, programmazione (serie, ripetizioni, frequenza, progressione del carico), riscaldamento e mobilità. Escludi vlog, reazioni, pubblicità e video senza contenuto tecnico. Elenca titolo, link e data prima di iniziare.

2. Guarda ogni video (audio e immagini) e per ogni ESERCIZIO trattato scrivi una scheda con questi campi:
   - Esercizio (nome inglese e italiano), video (titolo e link), area (palestra / calisthenics / yoga-mobilità)
   - Muscoli principali
   - Attrezzatura
   - Livello (principiante / intermedio / avanzato)
   - Setup: posizione di partenza passo per passo
   - Esecuzione: le fasi del movimento, con respirazione e tempo
   - Cue: le frasi brevi che il trainer usa per correggere, parafrasate
   - Errori comuni e come correggerli
   - Regressioni (più facili) e progressioni (più difficili), in ordine
   - Sicurezza: dolori, controindicazioni, quando fermarsi
   - Programmazione consigliata: serie, ripetizioni o tempo, recupero, RIR, frequenza
   - Immagini chiave: per 3–4 momenti (partenza, punto critico, fine) indica il minutaggio esatto (mm:ss) e descrivi la posizione del corpo: angoli di anca, ginocchio, gomito, schiena, piedi, sguardo, presa. Descrivi anche il punto di vista della camera.
   - Livello di certezza: se il trainer cita studi, riportali (autore, anno); se è opinione sua, scrivilo

3. Alla fine aggiungi "Principi generali del trainer": le sue regole di programmazione, progressione, recupero e riscaldamento che valgono per più esercizi, ciascuna con il video da cui viene.

Regole:
- Non trascrivere il video parola per parola: riassumi con parole tue, in modo completo e preciso.
- Non inventare: se un dato non è nel video, scrivi "non indicato".
- Scrivi in inglese, in Markdown, una sezione per video.
- Se superi la lunghezza massima, fermati alla fine di un video e scrivi "CONTINUA": ti chiederò di proseguire.
```
