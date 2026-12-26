import { chromium } from "playwright";
import { createServer } from "node:http";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import worker from "./worker.mjs";
import assert from "node:assert/strict";

const db = new DatabaseSync(":memory:");
for (const name of fs.readdirSync("migrations").sort()) db.exec(fs.readFileSync("migrations/" + name, "utf8"));
const env = {
  DB: { prepare(sql) { return { async first() { return db.prepare(sql).get(); }, async all() { return { results: db.prepare(sql).all() }; } }; } },
  ASSETS: { async fetch(request) { const path = new URL(request.url).pathname; const file = "dist" + path; if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return new Response("Not found", { status: 404 }); const ext = path.split(".").pop(); const types = { html: "text/html", js: "application/javascript", css: "text/css", woff2: "font/woff2", jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml" }; return new Response(fs.readFileSync(file), { headers: { "Content-Type": types[ext] || "application/octet-stream" } }); } }
};
const server = createServer(async (request, response) => { const result = await worker.fetch(new Request("http://localhost:4178" + request.url, { method: request.method }), env); for (const [key, value] of result.headers) response.setHeader(key, value); response.statusCode = result.status; response.end(Buffer.from(await result.arrayBuffer())); });
await new Promise((resolve) => server.listen(4178, "127.0.0.1", resolve));

const account = { authenticated: true, admin: true, role: "owner", user: { id: "fixture", name: "معلم اختبار", email: "fixture@example.invalid" }, subscription: { name: "الباقة المجانية", status: "free", ends_at: null }, invoices: [] };
const plans = { plans: [{ id: "free", name: "مجانية", price_halalas: 0, billing_period: "none" }, { id: "monthly", name: "شهرية", price_halalas: 500, billing_period: "month" }, { id: "yearly", name: "سنوية", price_halalas: 2500, billing_period: "year" }] };
const reports = { reports: [{ id: "report-1", title: "تقرير اختبار", revision: 1, updated_at: new Date().toISOString() }] };

let browser;
try {
  browser = await chromium.launch({ headless: true });
  for (const viewport of [{ width: 1280, height: 900 }, { width: 768, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport });
    const pageErrors = []; const failedResponses = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("response", (response) => { if (response.status() >= 500) failedResponses.push(response.status() + " " + response.url()); });
    await page.route("**/api/account", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(account) }));
    await page.route("**/api/status", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ auth_enabled: false, checkout_enabled: false, test_checkout_enabled: false }) }));
    await page.route("**/api/plans", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(plans) }));
    await page.route("**/api/reports", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(reports) }));
    await page.route("**/api/profile", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ profile: { display_name: "معلم اختبار", school: "" } }) }));
    await page.route("**/api/admin/**", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ counts: { users: 1, reports: 1, errors: 0 }, plans: [] }) }));

    await page.goto("http://localhost:4178/");
    await page.getByRole("heading", { name: /تقاريرك المدرسية/ }).waitFor();
    await page.getByRole("link", { name: /إنشاء حساب/ }).click();
    await page.getByRole("heading", { name: "إنشاء حساب" }).waitFor();
    await page.goto("http://localhost:4178/");
    await page.locator('a[href="/editor.html?new=1"]').first().click();
    assert.match(page.url(), /editor\.html\?new=1/);
    await page.goto("http://localhost:4178/app");
    await page.getByRole("heading", { name: /مرحبًا/ }).waitFor();
    await page.getByRole("complementary").locator('a[href="/app/reports"]').click();
    await page.getByRole("heading", { name: "تقاريري", exact: true }).waitFor();
    await page.getByPlaceholder("اكتب اسم التقرير").fill("اختبار");
    await page.locator('a[href="/editor.html?sync=report-1"]').waitFor();
    assert.equal(await page.locator('a[href="/editor.html?sync=report-1"]').count(), 1);
    await page.getByRole("link", { name: "فتح" }).click();
    assert.match(page.url(), /editor.html/);
    await page.goto("http://localhost:4178/admin");
    await page.getByRole("heading", { name: "لوحة الإدارة" }).waitFor();
    await page.goto("http://localhost:4178/does-not-exist");
    await page.getByRole("heading", { name: "الصفحة غير موجودة" }).waitFor();
    assert.equal(pageErrors.length, 0, `page errors at ${viewport.width}`);
    assert.deepEqual(failedResponses, [], `failed responses at ${viewport.width}`);
    await page.close();
    console.log("PASS browser viewport", viewport.width);
  }
  const customer = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const customerAccount = { ...account, admin: false, role: "client" };
  await customer.route("**/api/account", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(customerAccount) }));
  await customer.goto("http://localhost:4178/admin");
  await customer.getByRole("heading", { name: "غير مصرح" }).waitFor();
  console.log("PASS customer cannot enter owner console");
} finally { await browser?.close(); server.close(); }
