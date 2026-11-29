# OpenWeather Worker

This Worker proxies current-weather requests so the OpenWeather API key stays in Cloudflare and is not included in the GitHub Pages JavaScript. It also provides the chat UI with a hosted LLM through Cloudflare Workers AI, so no Ollama server or model API key is needed.

## Deploy

From the repository root, run:

```powershell
cd cloudflare-worker
npx wrangler login
npx wrangler deploy
npx wrangler secret put OPENWEATHER_API_KEY
```

Enter the replacement OpenWeather key only at Wrangler's prompt. `wrangler deploy` prints the Worker URL. Update `WEATHER_API_URL` in `../js/weather-locations.js` to that URL followed by `/weather`, for example `https://weather-api.<your-subdomain>.workers.dev/weather`. The chat endpoint is available at the same Worker URL followed by `/chat`.

The Worker uses `@cf/ibm-granite/granite-4.0-h-micro` through the Workers AI binding configured in `wrangler.toml`. Responses may use up to 768 output tokens. Cloudflare currently includes 10,000 Neurons per day on its Free plan. After that daily allocation is used, inference requests stop until the limit resets; using more requires upgrading to the Workers Paid plan. Check Cloudflare's current [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) before deployment because plans and limits can change.

The dashboard searches worldwide for countries, administrative regions, cities, and towns using the [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api), which uses GeoNames location data. This non-commercial API is subject to its [usage limits and CC BY 4.0 attribution terms](https://open-meteo.com/en/terms); the dashboard links to Open-Meteo/GeoNames. OpenWeather weather requests use coordinates through this Worker, so the OpenWeather key remains private.

Weather questions require a valid Firebase sign-in. If a question names a place, the chat resolves it and fetches its weather in the background even when the dashboard is showing another location; without a named place, it uses the selected dashboard location. It retries weather requests three times, then apologizes. A location that returns an explicit 404 is excluded from suggestions for that browser; temporary network errors, API-key errors, and rate limits do not remove locations. Signed-out users are not sent weather data or weather API requests. General questions can be asked while signed out, but those chats are temporary. Signed-in conversations are saved under that user's UID in Firestore. Enable Firestore for the Firebase project, then deploy the owner-only rules from the repository root:

```powershell
firebase deploy --only firestore:rules --project hello-6dba2
```

The Worker verifies Firebase ID tokens against the project's configured `FIREBASE_PROJECT_ID` before allowing weather answers.

The Worker allows the default GitHub Pages origin and VS Code Live Server on port 5500. If the site uses a custom domain or another local port, add its origin to `ALLOWED_ORIGINS` in `wrangler.toml` and redeploy.

After updating `WEATHER_API_URL`, commit and push the frontend change so the GitHub Pages workflow republishes the site.
