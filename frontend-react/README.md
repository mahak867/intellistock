# IntelliStock web app

The Next.js front end for the IntelliStock API. It replaced the Streamlit dashboard, which now lives in
`../legacy/streamlit/` for reference.

## Pages

- **/** — public landing page with a ticker tape of demo quotes and a forecast preview
- **Terminal** — price chart with 20- and 50-day averages, the likely-range fan, and watchlists
- **Predictions, Research, Tools** — forecast ranges, company facts with NSE announcements and headlines, and
  calculators such as the pre-trade risk check, Time Machine, screener and stress test
- **Portfolio, Funds, Net worth** — holdings with return against NIFTY 50, mutual funds from a CAS statement,
  and every account in one total
- **Alerts, Broker, Backtesting, Settings, Help**

Every screen names where its prices come from. Without NSE data loaded, prices are synthetic paths scaled to
typical NSE levels and are labelled as demo prices.

## Run it

```bash
npm ci
echo "NEXT_PUBLIC_API_BASE=http://localhost:8000/api/v1" > .env.local
npm run dev
```

The API (`../backend/`) must be reachable at `NEXT_PUBLIC_API_BASE`. The quickest way to run both with a seeded
demo account is `python scripts/demo.py` from the repo root.

## Demo mode (no API, no sign-in)

Set `NEXT_PUBLIC_DEMO=1` at build time. The app then opens without signing in. The landing page and the Terminal
fall back to built-in synthetic data when the API is unreachable, so those two work when the app is hosted on its
own (for example on Vercel with the project root set to `frontend-react`). Account pages such as Portfolio, Funds
and Alerts still need the API.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Radix UI, lightweight-charts, Recharts and
lucide-react. `registry/` and `registry-reui/` hold [ReUI](https://github.com/keenthemes/reui) component source;
`app/globals.css` sets the theme tokens rather than forking the components.

## Motion

Transitions animate transform and opacity only, stay between 150 and 250 ms (page reveals under 400 ms), and all
of them stop under `prefers-reduced-motion`. See the Motion section at the end of `app/globals.css`.

## Checks

```bash
npx tsc --noEmit && npx eslint app components lib && npx next build
```
