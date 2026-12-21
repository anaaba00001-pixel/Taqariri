const json = (payload, status = 200, extra = {}) => new Response(JSON.stringify(payload), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", ...extra }
});
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!["/", "/api/health", "/api/plans"].includes(pathname)) return json({error:"not_found"},404);
    if (request.method !== "GET") return json({error:"method_not_allowed"},405,{"Allow":"GET"});
    try {
      if (pathname === "/") return json({service:"Taqariri",environment:"development",status:"foundation",endpoints:["/api/health","/api/plans"]});
      if (pathname === "/api/health") {
        const result = await env.DB.prepare("SELECT 1 AS ok").first();
        return json({status: result?.ok === 1 ? "ok" : "unavailable"}, result?.ok === 1 ? 200 : 503);
      }
      const {results} = await env.DB.prepare("SELECT id, name, price_halalas, currency, billing_period FROM plans WHERE active = 1 ORDER BY price_halalas").all();
      return json({plans:results, checkout_enabled:false});
    } catch {
      console.error(JSON.stringify({event:"foundation_api_error"}));
      return json({error:"service_unavailable"},503);
    }
  }
};