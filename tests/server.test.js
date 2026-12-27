"use strict";

/**
 * Smoke tests for the server helpers and the static routes.
 * Run with: npm test
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const { server, securityHeaders, safeFilePath, checkRules, consume, isEmail } = require("../server.js");

test("isEmail accepts real addresses and normalizes them", () => {
  assert.equal(isEmail("  John.Doe@Gmail.com "), "john.doe@gmail.com");
  assert.equal(isEmail("a@b.co"), "a@b.co");
});

test("isEmail rejects malformed addresses", () => {
  assert.equal(isEmail("plainaddress"), null);
  assert.equal(isEmail("two@@dots.com"), null);
  assert.equal(isEmail("space in@mail.com"), null);
  assert.equal(isEmail(""), null);
  assert.equal(isEmail(null), null);
  assert.equal(isEmail("a@" + "b".repeat(250) + ".com"), null);
});

test("safeFilePath serves the site and blocks server files", () => {
  const root = path.resolve(__dirname, "..");
  assert.equal(safeFilePath("/"), path.join(root, "index.html"));
  assert.equal(safeFilePath("/css/global.css"), path.join(root, "css", "global.css"));

  for (const blocked of ["/.env", "/.env.local", "/.env.production", "/server.js", "/package.json", "/.git/config", "/node_modules/x"]) {
    assert.equal(safeFilePath(blocked), null, blocked);
  }
  assert.equal(safeFilePath("/../etc/passwd"), null);
  assert.equal(safeFilePath("/%2e%2e/%2e%2e/etc/passwd"), null);
});

test("securityHeaders sets a tight CSP and standard headers", () => {
  const headers = securityHeaders({ headers: {}, socket: {} });
  assert.match(headers["Content-Security-Policy"], /default-src 'self'/);
  assert.match(headers["Content-Security-Policy"], /script-src 'self'/);
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
  assert.match(headers["Content-Security-Policy"], /style-src [^;]*cdnjs\.cloudflare\.com/);
  assert.equal(headers["X-Frame-Options"], "DENY");
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["Strict-Transport-Security"], undefined);
});

test("consume enforces a rule and reports retryAfter", () => {
  const rule = { max: 2, windowMs: 60 * 1000 };
  const key = "test:consume:" + Date.now();
  assert.equal(consume(rule, key).ok, true);
  assert.equal(consume(rule, key).ok, true);
  const blocked = consume(rule, key);
  assert.equal(blocked.ok, false);
  assert.ok(blocked.retryAfter >= 1);
});

test("checkRules limits per IP and shares global counters", () => {
  const ip = "203.0.113." + Math.floor(Math.random() * 200);
  assert.equal(checkRules("verify", ip).ok, true);
  assert.equal(checkRules("verify", ip).ok, true);
  assert.equal(checkRules("verify", ip).ok, true);

  const limited = checkRules("verify", ip);
  assert.equal(limited.ok, false);
  assert.equal(limited.scope, "perIpMinute");
  assert.ok(limited.retryAfter >= 1);

  // A different IP still has its own per-IP allowance.
  assert.equal(checkRules("verify", "198.51.100.7").ok, true);
});

test("the static server answers real routes", async (t) => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const health = await fetch(base + "/api/health");
  assert.equal(health.status, 200);
  const healthBody = await health.json();
  assert.equal(healthBody.ok, true);
  assert.equal(healthBody.service, "validax");
  assert.equal(typeof healthBody.deepMonthlyCap, "number");

  const page = await fetch(base + "/");
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-type"), /text\/html/);
  assert.match(await page.text(), /<title>Validax - Email Validation<\/title>/);

  const robots = await fetch(base + "/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get("content-type"), /text\/plain/);

  const sitemap = await fetch(base + "/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /application\/xml/);

  const manifest = await fetch(base + "/site.webmanifest");
  assert.equal(manifest.status, 200);
  assert.match(manifest.headers.get("content-type"), /application\/manifest\+json/);

  const llms = await fetch(base + "/llms.txt");
  assert.equal(llms.status, 200);
  assert.match(llms.headers.get("content-type"), /text\/plain/);
  assert.match(await llms.text(), /# Validax/);

  assert.equal((await fetch(base + "/.env")).status, 404);
  assert.equal((await fetch(base + "/.env.local")).status, 404);
  assert.equal((await fetch(base + "/server.js")).status, 404);

  const missing = await fetch(base + "/does-not-exist");
  assert.equal(missing.status, 404);
  assert.match(missing.headers.get("content-type"), /text\/html/);
  assert.match(await missing.text(), /This page does not exist/);

  const missingApi = await fetch(base + "/api/does-not-exist");
  assert.equal(missingApi.status, 404);
  assert.match(missingApi.headers.get("content-type"), /application\/json/);

  const verify = await fetch(base + "/api/verify", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "test@example.com" })
  });
  // No API key in the test environment: the proxy reports it is not configured.
  assert.equal(verify.status, 503);

  assert.equal((await fetch(base + "/api/verify")).status, 405);
});
