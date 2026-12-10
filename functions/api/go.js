const ALLOWED_SOURCES = new Set(["website", "instagram", "tiktok", "snapchat", "facebook"]);
const WHATSAPP_DESTINATION = "https://wa.me/966591940913";
const TRACKING_ENDPOINT = "https://massagevip-riyadh.hatchable.site/api/tracking";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const requestedSource = (url.searchParams.get("source") || "website").toLowerCase();
  const source = ALLOWED_SOURCES.has(requestedSource) ? requestedSource : "website";
  const event = {
    event_id: crypto.randomUUID(),
    event_name: "whatsapp_click",
    page_path: "/",
    source,
    medium: source === "website" ? "owned_site" : "social",
    campaign: "organic_social",
    referrer: context.request.headers.get("referer") || "",
    destination: WHATSAPP_DESTINATION
  };

  // Tracking is best-effort: a tracking outage must never block a customer's WhatsApp link.
  context.waitUntil(
    fetch(TRACKING_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(event)
    }).catch(() => undefined)
  );

  return Response.redirect(WHATSAPP_DESTINATION, 302);
}