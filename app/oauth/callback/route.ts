const securityHeaders = {
  "Cache-Control": "no-store, max-age=0",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const state = requestUrl.searchParams.get("state");
  const error = requestUrl.searchParams.get("error");

  if ((code && state) || error) {
    const destination = new URL("cptsdhelper://oura/oauth/callback");
    if (code) destination.searchParams.set("code", code);
    if (state) destination.searchParams.set("state", state);
    if (error) destination.searchParams.set("error", error);

    return new Response(null, {
      status: 302,
      headers: { ...securityHeaders, Location: destination.toString() },
    });
  }

  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Oura authorization · CPTSD Helper</title><style>body{margin:0;background:#f6f2e9;color:#17352d;font:18px system-ui;min-height:100vh;display:grid;place-items:center}.panel{max-width:620px;margin:24px;padding:44px;background:#fffdf8;border:1px solid #d8ded7;border-radius:24px}p{color:#64736d;line-height:1.65}.label{color:#176a50;text-transform:uppercase;letter-spacing:.13em;font:650 12px ui-monospace}h1{font-size:48px;letter-spacing:-.04em;margin:16px 0}</style><main class="panel"><p class="label">Oura authorization</p><h1>No response received.</h1><p>Return to CPTSD Helper to begin connecting your Oura account. You may close this page.</p></main>`,
    { status: 400, headers: { ...securityHeaders, "Content-Type": "text/html; charset=utf-8" } },
  );
}
