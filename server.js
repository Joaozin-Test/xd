export default {
    async fetch(request, env) {

        const url = new URL(request.url);

        if (url.pathname === "/script/raw") {
            return new Response(env.ManoxScript, {
                headers: {
                    "Content-Type": "text/plain; charset=utf-8",
                    "Cache-Control": "no-store"
                }
            });
        }

        return new Response("Not Found", {
            status: 404
        });
    }
};