---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/12-oembed-embed.md]
stato: attuale
---

# oEmbed e pagine embed di Instagram e TikTok

**In breve**
- Nota v4 del brief del capo divisione: oEmbed non va usato nella pipeline (termini Meta: solo vista front-end; autore e miniatura rimossi). Le pagine embed restano escluse.
- oEmbed Instagram è senza token dal 2026, ma restituisce quasi solo HTML di embed. Non dà il link diretto del video, né la trascrizione, né l'elenco dei post di un profilo.
- oEmbed TikTok non richiede autenticazione. Il titolo e l'autore compaiono solo nell'esempio di profilo.
- Ricerca incompleta: 12 ricerche riuscite su un obiettivo di 20. I domini ufficiali Meta e TikTok non si aprono.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| oEmbed Instagram senza token | Attivo. Campi: html, provider_name, provider_url, width, height, type, version | [V] (changelog 15 maggio 2026 e blog Meta 15 giugno 2026) | 2026-12-04 |
| Campi rimossi | author_name, author_url, thumbnail_url, thumbnail_width, thumbnail_height. Dal 3 novembre 2025 | [V] (due snippet) | 2026-12-04 |
| Titolo (didascalia) in oEmbed IG | Non elencato nei campi. Probabilmente assente | [NV] | 2026-12-04 |
| Limiti oEmbed | 1.000 richieste per endpoint all'ora senza token. Con token approvato fino a 5 milioni al giorno | [V] (snippet) | 2026-12-04 |
| Termini oEmbed | Uso solo per vista front-end. Metadati per altri scopi: "strictly prohibited" | [V] (snippet della doc Meta). Parere legale necessario | 2026-12-04 |
| TikTok oEmbed | Senza autenticazione. Esempio video: html, thumbnail_url, provider_name, provider_url, version, type | [V] per la forma. Risposta reale: [NV] | 2026-12-04 |
| Threads oEmbed | html, type, version, provider_name, provider_url, width. Nessun author_name | [V] (due snippet) | 2026-12-04 |
| Pagine /embed/captioned di Instagram con video_url | Nessuna fonte trovata | [NV] | 2026-12-04 |
| TikTok embed/v2 (playAddr, downloadAddr) | Solo da guide di terzi. Scraping, rischio ToS alto | [NV] | 2026-12-04 |
| InstaFix | Proxy self-host, uptime variabile, reel a volte bloccati | [NV] | 2026-12-04 |
| Costo | 0 euro per gli endpoint oEmbed | [V] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Usare oEmbed Instagram per il singolo link quando l'utente condivide un reel. Gratis e lecito per la vista front-end. (Superato dalla Nota v4 per la pipeline.)
- Non usare pagine embed né embed/v2 per estrarre video o didascalie come fonte primaria: rischio ToS e tecnico alto, nessuna prova che funzionino.
- Business Discovery resta il percorso più pulito per la lista dei reel recenti. oEmbed non sostituisce la lista.
- Chiedere a un legale se l'uso di html e title di oEmbed in un'app personale rispetta i termini.

**Correzioni successive**
- **Nota v4 (2026-12-04, brief del capo divisione):** oEmbed non va usato nella pipeline. Le pagine embed restano escluse.
- **Verifica ondata 2-bis (2026-12-04):**
  - La risposta di esempio di oEmbed IG non ha `title`. Didascalia nel html: probabilmente no ([NV]).
  - Rimozione di author_name e miniatura: confermata. Un snippet li cita ancora: discordanza.
  - Senza App Review: discordante tra blog (no) e pagina oEmbed (sì). Da leggere nella pagina completa.
  - Uso solo front-end e divieto di altri usi: confermato da snippet.
  - Pagine `/embed/captioned/` con `video_url`: non trovate.
  - TikTok: title, author_name e author_url non compaiono nell'esempio video. Erano dati per presenti nella sintesi originale: corretto.
- Il dossier 04 (citato nella fonte) diceva che oEmbed restituisce miniatura e autore: è sbagliato su entrambi i campi.

**Pagine wiki collegate**
- [oEmbed](../concetti/oembed.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Facebook Threads](../entita/facebook-threads.md)
- [Business Discovery](../concetti/business-discovery.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Costi](../costi.md)

**Fonte grezza**
- [12-oembed-embed.md](../../raw/divisione-social/12-oembed-embed.md)
