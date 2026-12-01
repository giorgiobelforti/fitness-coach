# Coach – training & nutrition

A personal fitness coach that installs on your iPhone like an app:

- **Train**: weekly gym schedule with yoga & mobility days, a 10-minute daily mobility routine, set/weight logging and hold/rest timers.
- **Eat**: daily calorie & macro targets and a 4-day rotating meal plan with recipes.
- **Shop**: an auto-generated shopping list for the next 4 days, grouped by aisle, with check-off and share.
- **Coach**: an AI coach (Claude) you check in with every couple of weeks. It reviews your training log, talks through goals, schedule and priorities, and then rebuilds your whole plan.

Your plans, logs and chat are stored on your phone. Nothing personal is in this repository.

## Coach server (background chat + notifications)

`worker/` is a Cloudflare Worker with one Durable Object. It:

- runs coach requests in the background, so a reply or a new plan still arrives if the phone locks or the app closes, and sends a push notification when it's ready;
- sends push notifications and reminders (e.g. 💊 creatine at 08:00, repeated every 15 min for up to 3 h until you tap ✅ Done), plus optional workout, check-in and evening-mobility notifications.

The phone authenticates with a server code (`APP_TOKEN` secret). When paired, the Anthropic API key is also stored on the server. The server URL and VAPID public key are in `.env.production`; both are public.

Redeploy the server:

```bash
cd worker
npm install
npm test
npx wrangler deploy            # needs CLOUDFLARE_API_TOKEN
npx wrangler secret put APP_TOKEN          # only when rotating
npx wrangler secret put VAPID_PRIVATE_KEY  # only when rotating (also update VAPID_PUBLIC_KEY in wrangler.toml and .env.production)
```

## Install on iPhone

1. Open the GitHub Pages URL of this repo in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open *Coach* from your Home Screen. Go to ⚙️ Settings and paste an Anthropic API key (console.anthropic.com → API Keys; add a little credit under Billing).
4. ⚙️ Settings → **Notifiche**: paste the server code → **Collega**, then **Attiva notifiche**, and add reminders.
5. Open the **Coach** tab → *Start onboarding*. When you've agreed on a plan, tap **Build my plan**.

The app works offline except for the coach chat. Export a backup from Settings occasionally.

## Develop

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests
npm run build    # production build into dist/
```

Pushing to `main` deploys to GitHub Pages using `.github/workflows/deploy.yml`.
