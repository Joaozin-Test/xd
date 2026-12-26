export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        if (url.pathname !== "/loader") {
            return new Response("Not Found", {
                status: 404
            });
        }

        const userAgent =
            request.headers.get("User-Agent") || "";

        const isRoblox = /Roblox/i.test(userAgent);

        if (isRoblox && env.ManoxScript) {
            return new Response(env.ManoxScript, {
                headers: {
                    "Content-Type": "text/plain; charset=utf-8",
                    "Cache-Control": "no-store"
                }
            });
        }

        return new Response(
            'loadstring(game:HttpGet("https://manox-hub.com/loader-protect-script"))()',
            {
                headers: {
                    "Content-Type": "text/plain",
                    "Cache-Control": "no-store"
                }
            }
        );
    }
};
