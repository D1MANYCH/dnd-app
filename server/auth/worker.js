// Сервер входа для синхронизации: меняет код Google на ключи и продлевает часовой ключ.
// Ничего не хранит: долгий ключ шифруется и возвращается на устройство игрока.
// Секреты: GOOGLE_CLIENT_SECRET, SESSION_KEY. Остальное — vars в wrangler.toml.

const GOOGLE_TOKEN = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/drive.appdata";
const MAX_BODY = 8192;

const enc = new TextEncoder();

function toB64(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64(str) {
  const s = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

async function sessionKey(env) {
  const hash = await crypto.subtle.digest("SHA-256", enc.encode(env.SESSION_KEY));
  return crypto.subtle.importKey("raw", hash, "AES-GCM", false, ["encrypt", "decrypt"]);
}

async function seal(text, env) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await sessionKey(env), enc.encode(text)));
  const out = new Uint8Array(iv.length + data.length);
  out.set(iv);
  out.set(data, iv.length);
  return toB64(out);
}

// null — сессия испорчена или зашифрована другим ключом
async function unseal(session, env) {
  const key = await sessionKey(env);
  try {
    const raw = fromB64(session);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(0, 12) }, key, raw.slice(12)));
  } catch (e) {
    return null;
  }
}

function googleToken(params, env) {
  return fetch(GOOGLE_TOKEN, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, ...params }).toString()
  }).then(async (r) => ({ ok: r.ok, body: await r.json().catch(() => ({})) }));
}

const isStr = (v) => typeof v === "string" && v.length > 0;

async function handleToken(body, env, redirects) {
  if (!isStr(body.code) || !isStr(body.verifier) || !redirects.includes(body.redirect_uri)) return [400, { error: "bad_request" }];
  const g = await googleToken({
    grant_type: "authorization_code", code: body.code, code_verifier: body.verifier, redirect_uri: body.redirect_uri
  }, env);
  if (!g.ok) {
    console.warn("token:", g.body.error);
    return g.body.error === "invalid_grant" ? [401, { error: "expired" }] : [502, { error: "google" }];
  }
  if (!isStr(g.body.access_token) || !isStr(g.body.refresh_token)) return [502, { error: "google" }];
  if (!String(g.body.scope || "").split(" ").includes(SCOPE)) return [403, { error: "scope" }];
  return [200, { access_token: g.body.access_token, expires_in: g.body.expires_in, session: await seal(g.body.refresh_token, env) }];
}

async function handleRefresh(body, env) {
  if (!isStr(body.session)) return [400, { error: "bad_request" }];
  const refresh = await unseal(body.session, env);
  if (!refresh) return [401, { error: "expired" }];
  const g = await googleToken({ grant_type: "refresh_token", refresh_token: refresh }, env);
  if (!g.ok) {
    console.warn("refresh:", g.body.error);
    // только invalid_grant значит «войдите снова»; сбой Google или настроек вход не сбрасывает
    return g.body.error === "invalid_grant" ? [401, { error: "expired" }] : [502, { error: "google" }];
  }
  if (!isStr(g.body.access_token)) return [502, { error: "google" }];
  return [200, { access_token: g.body.access_token, expires_in: g.body.expires_in }];
}

export default {
  async fetch(request, env) {
    const redirects = String(env.ALLOWED_REDIRECTS || "").split(/\s+/).filter(Boolean);
    const origin = request.headers.get("Origin");
    if (!origin || !redirects.some((r) => new URL(r).origin === origin)) return new Response("Forbidden", { status: 403 });

    const headers = {
      "Access-Control-Allow-Origin": origin, "Vary": "Origin", "Cache-Control": "no-store", "Content-Type": "application/json"
    };
    const reply = (status, data) => new Response(JSON.stringify(data), { status, headers });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: { ...headers,
        "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } });
    }
    if (request.method !== "POST") return reply(405, { error: "method" });

    const path = new URL(request.url).pathname;
    try {
      if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !env.SESSION_KEY) return reply(500, { error: "config" });
      if (path === "/ping") return reply(200, { ok: true });
      if (path !== "/token" && path !== "/refresh") return reply(404, { error: "not_found" });

      const text = await request.text();
      if (text.length > MAX_BODY) return reply(413, { error: "too_large" });
      let body = null;
      try { body = JSON.parse(text); } catch (e) {}
      if (!body || typeof body !== "object") return reply(400, { error: "bad_request" });

      return reply(...(path === "/token" ? await handleToken(body, env, redirects) : await handleRefresh(body, env)));
    } catch (e) {
      console.error(path, e && e.message);
      return reply(502, { error: "server" });
    }
  }
};
