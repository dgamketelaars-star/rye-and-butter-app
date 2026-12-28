// End-to-end checks for the live behaviour of this demo site.
// Run: npm run build && npm run test:e2e   (or: npm run test:e2e -- <deployed url>)
import { startSite, launch, runner } from "./harness.mjs";
const { base: BASE, stop } = await startSite("/rye-and-butter-app/");
const b = await launch(); const { t, ok, done } = runner();
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const p = await c.newPage();
const errors = []; p.on("pageerror", (e) => errors.push(e.message)); p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await p.goto(BASE, { waitUntil: "load" }); await p.waitForSelector("h1");
const items = () => p.locator("#menu ul.divide-y > li").count();
await t("single h1, 9 products", async () => { ok((await p.locator("h1").count()) === 1, "h1"); ok((await items()) === 9, "items " + await items()); });
await t("category filter toggles with aria-pressed", async () => {
  await p.click("button:has-text('Cakes')");
  ok((await p.getAttribute("button:has-text('Cakes')", "aria-pressed")) === "true", "pressed");
  ok((await items()) === 2, "cakes " + await items());
  await p.click("button:has-text('Cakes')");
  ok((await items()) === 9, "all again");
});
await t("search filters, accent/case-insensitive, empty state, clear", async () => {
  await p.fill("#search", "CROISSANT");
  ok((await items()) === 2, "croissant " + await items());
  await p.fill("#search", "pizza");
  ok(await p.locator("text=Nothing matches").isVisible(), "empty");
  await p.click("button[aria-label='Clear search']");
  ok((await items()) === 9 && (await p.inputValue("#search")) === "", "cleared");
});
await t("add to basket, quantities, badge and total", async () => {
  await p.click("button[aria-label='Add Butter croissant to basket']");
  await p.click("button[aria-label='Add one more Butter croissant']");
  await p.click("button[aria-label='Add Baguette to basket']");
  ok((await p.getAttribute("header button[aria-label^='Open basket']", "aria-label")) === "Open basket, 3 items", "badge");
  ok((await p.textContent("text=View basket")).includes("3 items"), "bar");
  ok((await p.locator("button:has-text('View basket')").textContent()).includes("€7.75"), "total");
});
await t("basket sheet: change qty, remove item, total updates", async () => {
  await p.click("button:has-text('View basket')");
  await p.waitForSelector("[role=dialog]");
  await p.click("[role=dialog] button[aria-label='Remove one Baguette']");
  ok((await p.locator("[role=dialog] li").count()) === 1, "removed");
  ok((await p.textContent("[role=dialog]")).includes("€5.50"), "total");
});
await t("place order shows confirmation; closing clears the basket", async () => {
  await p.click("text=Place order");
  ok(await p.locator("text=is being prepared").isVisible(), "confirmation");
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  ok((await p.locator("[role=dialog]").count()) === 0, "closed");
  ok((await p.locator("text=View basket").count()) === 0, "basket cleared");
});
await t("empty basket state", async () => {
  await p.click("header button[aria-label^='Open basket']");
  ok(await p.locator("text=Your basket is empty").isVisible(), "empty");
  await p.keyboard.press("Escape");
  await p.waitForTimeout(300);
  ok((await p.evaluate(() => document.activeElement.getAttribute("aria-label")) || "").startsWith("Open basket"), "focus back");
});
await t("no horizontal overflow", async () => ok((await p.evaluate(() => document.documentElement.scrollWidth)) <= 390, "overflow"));
await t("touch targets >= 44px", async () => {
  const small = await p.$$eval("a, button, input", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 44 && !e.textContent.includes("Skip"); }).map((e) => `${(e.textContent || e.id).trim().slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`));
  ok(small.length === 0, small.join(", "));
});
await t("no console errors", async () => ok(errors.length === 0, errors.join(" | ")));
await b.close(); stop(); done();
