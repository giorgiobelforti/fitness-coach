# Handoff – "Coach" fitness app

Last updated: 2026-12-03 · `main` at commit `7da95d6` (plus this file).
**This repository is public: no secrets belong here.** Where secrets live is listed below, never their values.

## What it is
A personal fitness and nutrition coach that installs on iPhone as a Home Screen web app (PWA). It covers:
- training: gym sessions plus yoga and mobility;
- a 4-day meal plan and a 4-day shopping list (Waitrose packs);
- an AI coach chat (Claude) for check-ins, which can also change training, reminders and the shopping store directly;
- push notifications and reminders;
- a focused "Start workout" mode with figures, automatic timers and a rep counter.

The user speaks Italian. The UI is mostly English (Notifications/Reminders are in Italian); the coach replies in the user's language.

## Where things run
| Part | Where | Notes |
|---|---|---|
| App (static PWA) | https://giorgiobelforti.github.io/fitness-coach/ | GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main` (tests + build). |
| Server | https://fitness-coach-api.pmaraldij1.workers.dev | Cloudflare Worker `fitness-coach-api` + Durable Object `CoachDO` (SQLite), cron every minute. Code in `worker/`. Account id `672676e0339f7cf91eb0d8006c2c6ab1`. |
| Repo | https://github.com/giorgiobelforti/fitness-coach | Commit as `giorgiobelforti <363134694+giorgiobelforti@users.noreply.github.com>` (never the user's personal email). |
| Cloud environment | Claude Code env "fitness-coach" | Allowed hosts: api.cloudflare.com, the workers.dev host, www.waitrose.com (Waitrose blocks it anyway, see below). It holds the Cloudflare API token as a network secret. |

## Secrets (values are NOT in the repo)
- **Cloudflare API token** ("Edit Cloudflare Workers" + Workers Scripts Edit): saved as a network secret on the "fitness-coach" environment. With wrangler, use `CLOUDFLARE_API_TOKEN=proxy-injected`; the proxy injects the real one.
- **Worker secrets** (`wrangler secret put`):
  - `APP_TOKEN` is the "server code" the phone pastes in Settings → Notifiche. The user has it.
  - `VAPID_PRIVATE_KEY` is the Web Push private key. The matching public key is in `worker/wrangler.toml` and `.env.production`.
  - Rotating either means generating a new value and `wrangler secret put`. After a new VAPID key, the phone must tap "Attiva notifiche" again.
- **Anthropic API key**: the user's own. It is stored on the phone (localStorage) and on the server (Durable Object storage) after pairing.

## Architecture (short)
- `src/` is the React + Vite + TS app. State lives in `src/store.ts` (localStorage, one object). Key views are `src/views/{Today,Train,Eat,Shop,Coach,Settings}.tsx`.
- **Plan**: `src/planSchema.ts` (zod; also the structured-output schema for "Build my plan") and the starter plan in `src/defaultPlan.ts`.
- **Coach**:
  - `src/coach/prompts.ts` holds the system prompt, the context (profile, plan, logs, reminders, one-off changes, store) and the plan-build instructions (with Waitrose packs).
  - `src/coach/client.ts` builds the request params; it also has a direct-mode tool loop for when no server is paired.
  - Model `claude-opus-5-5`, effort medium, server-side refusal fallbacks.
- **Server jobs**: the phone sends the full request to `POST /jobs` and the Durable Object runs it in an alarm. The tool loop lives in `worker/src/index.ts`. The phone polls `GET /jobs/:id` and resumes after a lock or reload; a push arrives when the job is done.
- **Coach tools** (`worker/src/reminderTools.ts`, shared by the Worker and the app):
  - `manage_reminder`, `set_notification_prefs`, `set_shopping_store`;
  - `schedule_session` (one-off change for a date), `edit_weekly_session` (lasting change to one weekday), `reset_session`.
  - Plan edits are validated on the server and returned as `planEdits`; the phone applies them with `src/planEdits.ts` (`applyPlanEdits`, `dayFor(date)`).
- **Reminders and notifications**: the schedule logic is in `worker/src/schedule.ts` (pure, tested). Reminders repeat every 15 minutes, for at most 3 hours, until acknowledged. The service worker is `src/sw.ts` and the client helpers are in `src/server.ts` (settings sync is versioned with `remindersUpdatedAt`).
- **Workout mode**: `src/workout/` (`steps.ts` builds the steps, `WorkoutMode.tsx`). The SVG exercise figures are in `src/exercises/` (78 entries) and can be previewed at `#figures`.
- **Shopping**: `src/shopping.ts` aggregates the ingredients. `src/shopping/packs.ts` and `src/shopping/stores/waitrose.ts` turn them into whole Waitrose packs (sizes are APPROXIMATE). The user can correct a pack size in Shop; corrections are kept in `packOverrides`.
- **Updates**: `src/pwa.ts` registers the service worker and reloads when a new version takes over, but never during a workout or a pending coach job.

## How to work on it
```bash
npm install && npm test && npm run build          # app (tests: vitest)
cd worker && npm install && npm test && npx tsc   # server
CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=672676e0339f7cf91eb0d8006c2c6ab1 npx wrangler deploy   # from worker/
```
- Deploy the Worker when anything in `worker/` changes, since the app imports `worker/src/*.ts` too. Then push `main` and check the Pages run with `gh run list`.
- Local end-to-end testing has worked well this way:
  - `wrangler dev` with `.dev.vars` (`APP_TOKEN`, `VAPID_PRIVATE_KEY`, `ANTHROPIC_BASE_URL=http://localhost:8788`) plus a small SSE mock of the Messages API;
  - Playwright with `devices['iPhone 15']` against `vite preview`;
  - mocking `https://api.anthropic.com/**` for direct mode.

## Sub-chats (Claude Code sessions created from this one)
- **"SUPERMERCATI"** (originally "Waitrose – catalogo prodotti reali"), `session_01DvPE8voGCHiKobEs3LtroJ`. Goal: replace the approximate Waitrose packs with real products, prices and links. waitrose.com blocks cloud/data-centre IPs (even robots.txt), so it needs the user's computer (Remote Control) or a third-party price source. Last seen: looking for third-party Waitrose price sources.
- **"Animazioni esercizi – persona reale"**, `session_01DvPE8vhqGMhG7f2izzPPB5`. Goal: replace the SVG figures with images or animations of a real person, generated from the user's photos. This needs an external model (e.g. Nano Banana / Gemini image, or a video model). Privacy question: the repo and site are public. It added `tools/ricerca-trainer/` (a Windows script that collects trainer technique transcripts). Last seen: waiting for the user to upload `risultati-trainer.zip`.

## Library (Biblioteca) – trainer content → coach
- Code: `worker/src/library.ts` (pure logic, tested), `worker/src/libraryStore.ts` (SQLite tables in the Durable Object: `lib_sources`, `lib_items`, `lib_tips`, `lib_technique`, `lib_sheets`, `user_frames`), seeded creators in `worker/src/creators.ts`.
- The cron calls `libraryTick()` every minute. Each tick checks one creator for new videos (YouTube Data API with the Gemini/YouTube key, else RSS) and analyses one queued video with Gemini from its YouTube URL. When the queue is empty, it merges one exercise sheet instead. Limits: 40 analyses/day and 3 minutes between them, set in `lib:config`.
- Keys (Gemini, optional YouTube Data API) are pasted in the app (Coach → 📚 Biblioteca → 🔑) and stored in the Durable Object. They can also be Worker secrets `GEMINI_API_KEY` / `YOUTUBE_API_KEY`.
- The coach gets a `search_library` tool, added server-side in `withLibrary`, which returns the exercise sheet plus matching tips.
- App: `src/views/Library.tsx`, `src/exercises/ExerciseSheet.tsx` (sheet, demo clip, mistakes box, Nano Banana frames maker and player), `src/exercises/myFrames.ts` (user images: server plus IndexedDB).
- Local testing: `GEMINI_BASE_URL`, `YOUTUBE_BASE_URL` and `ANTHROPIC_BASE_URL` in `.dev.vars` point to a mock.
- Knowledge and decisions: `docs/knowledge/`.

## Known limitations / open items
- Waitrose pack sizes are approximate (see above). There is no price or basket total yet.
- The exercise figures are simple and some poses are only indicative; the animations sub-chat is replacing them.
- The coach-driven features (reminder tools, plan-edit tools, the store tool) were tested with a mocked Claude API, not yet with the real one on the phone.
- The plan lives only on the phone. The server only sees reminders, prefs, this week's session titles and one-off changes. Back up from Settings → Export backup.
- Notification taps can't have action buttons on iOS, so reminders are confirmed in the app (Today → ✅ Fatto).

## Nutrition knowledge base (Divisione Nutrizione, 2026-12-06)

Method and rules: `docs/knowledge/divisione-nutrizione/00-metodo.md`. Content lives only in Cloudflare D1, never in this public repo.

State on 2026-12-06 (evening): the D1 database `fitness-coach-kb` exists (id in `scripts/kb/config.json`), both migrations in `worker/migrations/kb/` are applied, the curriculum is loaded and a first pilot ran (see `docs/knowledge/divisione-nutrizione/changelog.md`). The token needed **Account → D1 → Edit**, which the user added.

New migrations are applied one file at a time, from `worker/`:
```
CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=672676e0339f7cf91eb0d8006c2c6ab1 npx wrangler d1 execute fitness-coach-kb --remote --yes --file migrations/kb/<file>.sql
```

State on 2026-12-06 (night): the Worker is deployed with the `KB` binding (`/health` ok; the nutrition tools have not yet been exercised by a real coach chat). Two scheduled tasks exist on claude.ai: "Divisione Nutrizione – studio area 1" (every 2 hours, fresh session, 8 topics of area 1 per run, disables itself when area 1 is done or after 2026-12-13) and "Divisione Nutrizione – aggiornamento mensile" (2nd of each month, 04:23 Europe/Rome). Both check out `claude/clever-feynman-j969ou` because `main` does not yet contain the nutrition files: once the branch is merged, they fall back to `main`. Still to do: review usage and quality after area 1 before starting areas 2–4 (a new study task with `--area N`), merge the branch so the app changes reach the phone, align `NUTRITION_CONSTANTS` with verified cards. A study session follows `.claude/agents/capo-divisione-nutrizione.md`.

Scripts: `node scripts/kb/kb.mjs help`. Local trial without Cloudflare: `KB_LOCAL=/tmp/kb.sqlite node scripts/kb/kb.mjs migrate`. Tests: `node --test scripts/kb/lib.test.mjs`, and `worker/src/nutrition.test.ts` in the worker suite.

Cloud environment: the scientific hosts (PubMed E-utilities, Europe PMC, Crossref, EFSA, WHO, CREA, SINU, ESPEN) were added to the allowed hosts on 2026-12-06. The EFSA site itself rejects automated requests (429/403); use PubMed or Europe PMC for EFSA Journal papers.

Known pre-existing issue: `worker/package-lock.json` is out of sync with `package.json` (`npm ci` fails on `@types/node`); `npm install --no-package-lock` works.
