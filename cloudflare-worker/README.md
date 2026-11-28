# OpenWeather Worker

This Worker proxies current-weather requests so the OpenWeather API key stays in Cloudflare and is not included in the GitHub Pages JavaScript.

## Deploy

From the repository root, run:

```powershell
cd cloudflare-worker
npx wrangler login
npx wrangler deploy
npx wrangler secret put OPENWEATHER_API_KEY
```

Enter the replacement OpenWeather key only at Wrangler's prompt. `wrangler deploy` prints the Worker URL. Update `WEATHER_API_URL` in `../js/weather-locations.js` to that URL followed by `/weather`, for example `https://weather-api.<your-subdomain>.workers.dev/weather`.

The Worker allows the default GitHub Pages origin and VS Code Live Server on port 5500. If the site uses a custom domain or another local port, add its origin to `ALLOWED_ORIGINS` in `wrangler.toml` and redeploy.

After updating `WEATHER_API_URL`, commit and push the frontend change so the GitHub Pages workflow republishes the site.
