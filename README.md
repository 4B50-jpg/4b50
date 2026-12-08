# AtlasAgent — Around-the-World Travel Agent

An interactive **Around-the-World (RTW) Travel Agent** web application that turns natural-language trip requests into optimized multi-continent routes, day-by-day itineraries, flight & budget estimates, passport visa checks, live destination weather, and exportable travel dossiers.

## Features

- **Natural-Language Travel Agent Chat:** Describe your dream trip (e.g. *"21 days around the world from Mumbai under $4,500 visiting Tokyo, Paris, New York, and Rio"*) or pick curated RTW templates.
- **Circumnavigation Route Optimizer:** Orders stops eastbound or westbound from your origin city, computing great-circle Haversine distances, estimated flight durations, and CO2 footprint.
- **Interactive SVG World Route Map:** Visualizes every flight leg on a projected world map with animated great-circle arcs, leg numbers, and one-click stop management (add, remove, reorder).
- **Day-by-Day Itinerary & Live Telemetry:** Generates morning/afternoon/evening plans per stop, fetches live destination weather from **Open-Meteo**, converts budgets via **Frankfurter FX** rates, and checks visa requirements for major passports (`IN`, `US`, `UK`, `EU`, `AU`).
- **Optional Gemini AI Mode:** Plug in your own Gemini API key in Settings (stored locally in `localStorage`) for custom conversational travel advice, with automatic deterministic fallback when offline or unconfigured.
- **Smart Packing List & Export:** Climate-aware checklist saved locally, plus 1-click **Markdown (`.md`)** and **JSON (`.json`)** itinerary export.

## Local Development

```bash
npm install
npm test
npm run dev
```

Build for production:

```bash
npm run build
```
