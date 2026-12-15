// Ora del server per il countdown: mai in cache, né sul server né nel browser.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ora: Date.now() }, { headers: { "Cache-Control": "no-store" } });
}
