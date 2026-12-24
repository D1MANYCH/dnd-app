// Проверка сервера входа без сети: node server/auth/test.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const src = readFileSync(new URL("./worker.js", import.meta.url), "utf8");
const worker = (await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"))).default;

const SITE = "https://d1manych.github.io";
const REDIRECT = SITE + "/dnd-app/";
const SCOPE = "https://www.googleapis.com/auth/drive.appdata";
const env = { GOOGLE_CLIENT_ID: "id", GOOGLE_CLIENT_SECRET: "secret", SESSION_KEY: "key-1", ALLOWED_REDIRECTS: REDIRECT + " http://localhost:3017/" };
let google = null, sent = null;
globalThis.fetch = async (url, o) => {
  sent = Object.fromEntries(new URLSearchParams(o.body));
  return new Response(JSON.stringify(google.body), { status: google.status });
};
console.warn = () => {};

async function call(path, body, { origin = SITE, method = "POST", e = env } = {}) {
  sent = null;
  const headers = origin ? { Origin: origin } : {};
  const r = await worker.fetch(new Request("https://auth.test" + path, { method, headers, body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body || {})) : undefined }), e);
  const text = await r.text();
  let json = null;
  try { json = JSON.parse(text); } catch (x) {}
  return { status: r.status, json, text, headers: r.headers };
}

assert.equal((await call("/ping", {}, { origin: "https://evil.example" })).status, 403, "чужой сайт");
assert.equal((await call("/ping", {}, { origin: null })).status, 403, "без Origin");
assert.equal((await call("/ping", {}, { origin: "null" })).status, 403, "Origin: null");
assert.equal((await call("/ping")).status, 200);
assert.equal((await call("/ping", {}, { origin: "http://localhost:3017" })).status, 200);
assert.equal((await call("/ping", {}, { e: { ...env, SESSION_KEY: "" } })).status, 500, "без секрета");
const pre = await call("/token", null, { method: "OPTIONS" });
assert.equal(pre.status, 204);
assert.equal(pre.headers.get("Access-Control-Allow-Origin"), SITE);
assert.equal((await call("/token", null, { method: "GET" })).status, 405);
assert.equal((await call("/token", "{не json")).status, 400);
assert.equal((await call("/token", "x".repeat(9000))).status, 413);
assert.equal((await call("/other")).status, 404);

const good = { code: "c", verifier: "v", redirect_uri: REDIRECT };
assert.equal((await call("/token", { ...good, redirect_uri: "https://evil.example/" })).status, 400, "чужой адрес возврата");
assert.equal(sent, null, "до Google не дошло");

google = { status: 200, body: { access_token: "a1", refresh_token: "r-долгий", expires_in: 3599, scope: SCOPE } };
const tok = await call("/token", good);
assert.equal(tok.status, 200);
assert.deepEqual([sent.grant_type, sent.code, sent.code_verifier, sent.client_secret], ["authorization_code", "c", "v", "secret"]);
assert.equal(tok.json.access_token, "a1");
assert.ok(!tok.text.includes("r-долгий") && !tok.text.includes("secret"), "долгий ключ и секрет наружу не уходят");

google = { status: 200, body: { access_token: "a2", expires_in: 3599 } };
const ref = await call("/refresh", { session: tok.json.session });
assert.deepEqual(ref.json, { access_token: "a2", expires_in: 3599 });
assert.equal(sent.refresh_token, "r-долгий");

assert.equal((await call("/refresh", { session: tok.json.session }, { e: { ...env, SESSION_KEY: "key-2" } })).status, 401, "другой ключ шифрования");
assert.equal((await call("/refresh", { session: "мусор" })).status, 401);
google = { status: 400, body: { error: "invalid_grant" } };
assert.equal((await call("/refresh", { session: tok.json.session })).status, 401, "доступ отозван");
assert.equal((await call("/token", good)).status, 401);
google = { status: 503, body: {} };
assert.equal((await call("/refresh", { session: tok.json.session })).status, 502, "сбой Google вход не сбрасывает");
google = { status: 401, body: { error: "invalid_client" } };
assert.equal((await call("/refresh", { session: tok.json.session })).status, 502, "неверный секрет вход не сбрасывает");
google = { status: 200, body: { access_token: "a", refresh_token: "r", expires_in: 1, scope: "openid" } };
assert.equal((await call("/token", good)).status, 403, "без доступа к папке приложения");

console.log("Сервер входа: все проверки пройдены");
