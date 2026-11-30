# Coach – training & nutrition

A personal fitness coach that installs on your iPhone like an app:

- **Train**: weekly gym schedule with yoga & mobility days, a 10-minute daily mobility routine, set/weight logging and hold/rest timers.
- **Eat**: daily calorie & macro targets and a 4-day rotating meal plan with recipes.
- **Shop**: an auto-generated shopping list for the next 4 days, grouped by aisle, with check-off and share.
- **Coach**: an AI coach (Claude) you check in with every couple of weeks. It reviews your training log, talks through goals, schedule and priorities, and then rebuilds your whole plan.

All your data (plans, logs, chat, API key) is stored **only on your phone**. Nothing personal is in this repository.

## Install on iPhone

1. Open the GitHub Pages URL of this repo in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open *Coach* from your Home Screen. Go to ⚙️ Settings and paste an Anthropic API key (console.anthropic.com → API Keys; add a little credit under Billing).
4. Open the **Coach** tab → *Start onboarding*. When you've agreed on a plan, tap **Build my plan**.

The app works offline except for the coach chat. Export a backup from Settings occasionally.

## Develop

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests
npm run build    # production build into dist/
```

Pushing to `main` deploys to GitHub Pages using `.github/workflows/deploy.yml`.
