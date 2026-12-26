export default {
    async fetch(request, env) {
        const userAgent = request.headers.get("User-Agent");

        return Response.json({
            userAgent: userAgent,
            hasScript: Boolean(env.ManoxScript),
            method: request.method
        });
    }
};
