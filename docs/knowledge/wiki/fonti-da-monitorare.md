---
tipo: operativo
aggiornato: 2026-12-06
fonti: []
stato: attuale
---
# Watchlist – Divisione Social

Aggiornata il 2026-12-04 (correzioni dell'ondata 2). Controllo settimanale: per ogni voce guardare solo le novità dall'ultimo controllo e annotarle in `changelog.md`. Gli URL marcati [NV] non sono stati aperti: verificarli la prima volta.

## Changelog ufficiali (priorità alta)
| Fonte | URL | Cosa controllare |
|---|---|---|
| Meta, Instagram Platform | https://developers.facebook.com/docs/instagram-platform/changelog | Business Discovery, Hashtag Search, `media_url`, limiti di accesso |
| Meta, Graph API | https://developers.facebook.com/docs/graph-api/changelog | Nuove versioni (v26.0 uscita 2026-07-29); deprecazioni |
| Meta, Hashtag `top_media` | https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-hashtag/top-media | Cambio algoritmo previsto dal 2027-02-16 (include Reel) |
| TikTok for Developers, changelog | https://developers.tiktok.com/docs/en/changelog | Research Tools, Display API; le versioni EN/ZH hanno date diverse |
| Apify, changelog attori Instagram ufficiali | https://apify.com/apify/instagram-scraper/changelog | Fix e cambi di input/output (campi usati dal Worker) |
| Apify, changelog hashtag | https://apify.com/apify/instagram-hashtag-scraper/changelog | `resultsLimit`, prezzo |
| Apify, changelog TikTok (ufficiale) | https://apify.com/clockworks/tiktok-scraper/changelog [NV] | Input `profiles`, `shouldDownloadVideos`, output |
| Apify, prezzo hashtag IG | https://apify.com/apify/instagram-hashtag-scraper/pricing | Prezzo per 1000 (2,30 o 1,90 $ discordanti) |
| Apify, changelog piattaforma | https://apify.com/change-log | Novità della piattaforma, crediti gratuiti |

## Repo GitHub (controllare release e ultimo commit)
| Repo | Feed release (Atom) | Cosa controllare |
|---|---|---|
| instaloader/instaloader | https://github.com/instaloader/instaloader/releases.atom [NV] | Versione (4.16.1 del 2026-11-29) e rotture Instagram |
| davidteather/TikTok-Api | https://github.com/davidteather/TikTok-Api/releases.atom [NV] | Attivo: v7.3.6 del 2026-11-28; verificare che lo scraping funzioni ancora |
| AlbertoQuian/instagram-tiktok-scraper | https://github.com/AlbertoQuian/instagram-tiktok-scraper/releases.atom [NV] | Release v2.x (v1.0.0 2026-03-16, v2.0.1 2026-05-01) |
| yt-dlp/yt-dlp | https://github.com/yt-dlp/yt-dlp/releases.atom | Estrattori TikTok/Instagram (`--impersonate`) |
| apify/apify-mcp-server | https://github.com/apify/apify-mcp-server/releases.atom | Release dell'MCP ufficiale Apify (v0.23.3 del 2026-12-03) |
| TranscriptFetch MCP | https://github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp | Ultimo commit (v0.3.0, ottobre 2026), crediti gratis |
| yt-dlp issue TikTok #17604 | https://github.com/yt-dlp/yt-dlp/issues/17604 | Chiusura (impersonation TikTok) |
| Ricerca nuovi repo | ricerca GitHub "instagram scraper" / "tiktok scraper" ordinata per aggiornamento (le pagine /topics/ danno 404) | Nuovi repo con stelle e data ultimo push |

## Registri MCP
| Fonte | URL | Cosa controllare |
|---|---|---|
| Registro MCP ufficiale | https://registry.modelcontextprotocol.io/v0/servers?search=apify (anche `instagram`, `tiktok`) | Nuovi server per Instagram, TikTok, Apify |
| Glama | https://glama.ai/mcp/servers [NV] | Server nuovi nella categoria social; stato iscrizioni |
| mcp.so | https://mcp.so [NV] | Nuovi server social |
| Smithery | https://smithery.ai [NV] | Proxy chiuso il 2026-10-31 [V]: gli MCP con URL Smithery non funzionano più |
| PulseMCP | https://www.pulsemcp.com [NV] | Distinzione ufficiale/comunità |

## Newsletter
| Fonte | URL | Cosa controllare |
|---|---|---|
| TLDR AI | https://tldr.tech/ai | Notizie su API social, MCP, agenti (cadenza feriale) |
| Ben's Bites | https://bensbites.com | Proprietà e frequenza (verificare: dubbi nel 2026) |

## Community e segnalazioni
| Fonte | URL | Cosa controllare |
|---|---|---|
| Hacker News (RSS) | https://news.ycombinator.com/rss | Cercare parole chiave: instagram, tiktok, scraper, mcp |
| Reddit r/SocialMediaMarketing | https://www.reddit.com/r/SocialMediaMarketing [NV] | Strumenti e cambi di policy |
| Reddit r/TikTokMarketing | https://www.reddit.com/r/TikTokMarketing [NV] | Scraper rotti, nuovi strumenti |
| Reddit r/InstagramMarketing | https://www.reddit.com/r/InstagramMarketing [NV] | Blocchi e restrizioni IG |
| Product Hunt | https://www.producthunt.com/topics/social-media [NV] | Lanci di analisi creator (nessun RSS ufficiale) |
| X | ricerca: "instagram api", "tiktok research api", "apify instagram" [NV] | Annunci di Meta/TikTok e sviluppatori |

## Fonti per scoperta dei creator
| Fonte | URL | Cosa controllare |
|---|---|---|
| TikTok Creative Center (Trends) | https://ads.tiktok.com/help/article/how-to-use-trends | Hashtag in crescita nella categoria Salute/Fitness [NV categoria] |
| Social Blade | https://socialblade.com/tiktok/ | Crescita dei creator della lista (solo pagine pubbliche) |
| CreatorDB, checker | https://creatordb.app/free-tools/free-fake-follower-checker/ | Controllo manuale di un candidato |

## Fonti aggiunte con l'ondata 3
| Fonte | URL | Cosa controllare |
|---|---|---|
| Meta, blog sviluppatori (oEmbed) | https://developers.facebook.com/blog/ | oEmbed senza token, campi, limiti |
| Cloudflare docs (GitHub) | https://github.com/cloudflare/cloudflare-docs/commits/production/src/content/docs/workers-ai | Prezzi/limiti Whisper e neuroni; Browser Run |
| Gemini API changelog | https://ai.google.dev/gemini-api/docs/changelog [NV] | Limiti inline/Files API, free tier, dismissione modelli |
| instaloader PR e issue sui doc_id | https://github.com/instaloader/instaloader/pulls | Cambi di doc_id e `web_profile_info` |
| Crosspost YouTube dei creator | canali in `worker/src/creators.ts` | Quali creator pubblicano gli stessi reel come Shorts |

## Aggiunte del brief v2
| Fonte | URL | Cosa controllare |
|---|---|---|
| Catalogo Workers AI (API) | `GET api.cloudflare.com/client/v4/accounts/<id>/ai/models/search?task=Automatic%20Speech%20Recognition` (token del progetto) | Prezzo e deprecazione di whisper-large-v3-turbo |
| yt-dlp target di impersonation TikTok | https://github.com/yt-dlp/yt-dlp/issues/17604 | Quale target funziona (oggi chrome-146:macos-26) |
| RSSHub route TikTok | https://github.com/DIYgod/RSSHub/tree/master/lib/routes/tiktok | Cambi alla route `/tiktok/user` |
| cobalt Instagram | https://github.com/imputnet/cobalt/issues/1587 | Se Instagram torna a funzionare |
| Meta oEmbed, termini d'uso | pagina oEmbed su developers.facebook.com | Restrizione "solo front-end" |

## Aggiunte (notte del 2026-12-04)
| Fonte | URL | Cosa controllare |
|---|---|---|
| Windsor.ai Instagram Public | https://windsor.ai/connectors/instagram-public/ | Piano gratuito, campi, API |
| transcriptor-mcp | https://mcpservers.org/servers/samson-art/transcriptor-mcp | Ultimo commit; supporto Instagram/TikTok |

## Watchlist estesa
`60-proposta-watchlist.md` raccoglie circa 90 fonti dai dossier `25`–`56`, con la priorità indicata.
- **Ogni settimana:** le fonti ad alta priorità, cioè
  - prezzi e crediti di Apify, ScrapeCreators, Supadata, TranscriptFetch, Make e Windsor;
  - termini di YouTube, Gemini, Skool, Instagram e TikTok;
  - limiti e deprecazioni di Gemini;
  - modelli Workers AI (`clef-omni`, Whisper, Gemma 4) e Media Transformations.
- **Una volta al mese:** le altre.
- Applicare anche la sezione "Da rimuovere o correggere" di quel file.

## Procedura settimanale
1. Aprire ogni URL della tabella "changelog" e le release dei repo; annotare solo le novità dall'ultimo controllo.
2. Per i registri MCP: cercare "instagram", "tiktok", "apify".
3. Aggiornare `changelog.md` con data e una riga per novità, con fonte.
4. Se una novità cambia un prezzo o un limite, aggiornare `docs/knowledge/costi.md` e `social-instagram-tiktok.md` nel repo principale.
5. Se un attore o una libreria è rotta, annotarlo come [rotto] nel dossier di pertinenza.
