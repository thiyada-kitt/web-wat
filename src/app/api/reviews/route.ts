// API route to receive reviews from the frontend and forward them to a Google
// Sheets webhook (e.g., a Google Apps Script web app URL). The webhook URL
// must be provided in the environment variable `SHEETS_WEBHOOK_URL`.

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const webhook = process.env.SHEETS_WEBHOOK_URL;
    if (!webhook) {
      return new Response(
        JSON.stringify({ error: "SHEETS_WEBHOOK_URL not configured" }),
        { status: 500 }
      );
    }

    const r = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!r.ok) {
      const text = await r.text().catch(() => "");
      return new Response(
        JSON.stringify({ error: "webhook failed", details: text }),
        { status: 502 }
      );
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
    });
  }
}

export const runtime = "edge";
