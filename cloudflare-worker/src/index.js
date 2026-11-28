const weatherQueryPattern = /^[A-Za-z][A-Za-z .'-]{0,59},[A-Z]{2}$/;

function jsonResponse(data, status, headers) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            ...headers,
        },
    });
}

export default {
    async fetch(request, env) {
        const origin = request.headers.get("Origin");
        const allowedOrigins = (env.ALLOWED_ORIGINS || "")
            .split(",")
            .map(value => value.trim())
            .filter(Boolean);

        if (origin && !allowedOrigins.includes(origin)) {
            return jsonResponse({ message: "Origin is not allowed." }, 403, {
                "Vary": "Origin",
            });
        }

        const corsHeaders = {
            "Vary": "Origin",
            ...(origin ? { "Access-Control-Allow-Origin": origin } : {}),
        };

        if (request.method === "OPTIONS") {
            return new Response(null, {
                status: 204,
                headers: {
                    ...corsHeaders,
                    "Access-Control-Allow-Methods": "GET, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Max-Age": "86400",
                },
            });
        }

        const requestUrl = new URL(request.url);
        if (requestUrl.pathname !== "/weather") {
            return jsonResponse({ message: "Not found." }, 404, corsHeaders);
        }
        if (request.method !== "GET") {
            return jsonResponse({ message: "Only GET requests are supported." }, 405, {
                ...corsHeaders,
                "Allow": "GET, OPTIONS",
            });
        }

        const query = requestUrl.searchParams.get("q") || "";
        if (!weatherQueryPattern.test(query)) {
            return jsonResponse({
                message: "A valid city and two-letter country code are required.",
            }, 400, corsHeaders);
        }
        if (!env.OPENWEATHER_API_KEY) {
            return jsonResponse({ message: "Weather service is not configured." }, 503, corsHeaders);
        }

        const upstreamUrl = new URL("https://api.openweathermap.org/data/2.5/weather");
        upstreamUrl.searchParams.set("q", query);
        upstreamUrl.searchParams.set("units", "metric");
        upstreamUrl.searchParams.set("appid", env.OPENWEATHER_API_KEY);

        try {
            const upstream = await fetch(upstreamUrl);
            const body = await upstream.text();
            return new Response(body, {
                status: upstream.status,
                headers: {
                    ...corsHeaders,
                    "Content-Type": upstream.headers.get("Content-Type") || "application/json; charset=utf-8",
                    "Cache-Control": "public, max-age=60, s-maxage=60",
                },
            });
        } catch (error) {
            console.error("OpenWeather request failed:", error instanceof Error ? error.name : "UnknownError");
            return jsonResponse({
                message: "Weather service is temporarily unavailable.",
            }, 502, corsHeaders);
        }
    },
};
