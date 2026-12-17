import { chromium } from "playwright";
import assert from "node:assert/strict";
import { data as d } from "../src/data/invitationData.ts";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 320, 1280]) {
    const page = await browser.newPage({
      permissions: ["clipboard-read", "clipboard-write"],
      viewport: { width, height: width === 320 ? 640 : 844 },
    });
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (m) => {
      if (m.type() === "error")
        console.log(m.location().url, m.text().slice(0, 180));
    });
    await page.goto(new URL("/ucapan", process.env.APP_URL || "http://localhost:3000").href);
    const click = (name) =>
      page.getByRole("button", { name, exact: true }).click({ timeout: 7000 });
    const check = async () => {
      await page.waitForTimeout(400);
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth === innerWidth &&
            [...document.querySelectorAll("button")].every((b) => {
              const r = b.getBoundingClientRect();
              return r.x >= 0 && r.right <= innerWidth;
            }),
        ),
      );
    };
    await check();
    if (width === 390) await page.screenshot({ path: ".next/gate.png" });
    await click(d.gate.pet);
    await page.getByText(d.gate.meows[1]).waitFor();
    for (const [, label] of d.gate.prompts) await click(label);
    await click(d.pause);
    for (const label of d.dodge.no) {
      await click(label);
      await check();
    }
    await click(d.dodge.yes);
    for (const item of d.quiz) {
      const choice = width === 390 ? 0 : width === 320 ? 1 : 2;
      await click(item.options[choice]);
      await page.getByText(item.feedback[choice]).waitFor();
      await check();
      await click(d.next);
    }
    for (const item of d.memories) {
      await click(item.title);
      await check();
      await click(item.note);
      await click(d.nextPhoto);
    }
    await click(d.read);
    await page.getByText(d.wish.title).waitFor();
    await check();
    if (width === 390) await page.screenshot({ path: ".next/cake.png" });
    for (const n of [2, 1, 3]) await click(d.wish.candle + " " + n);
    await click(d.wish.read);
    await check();
    await click(d.letter.cta);
    for (let i = 0; i < d.vouchers.length; i++)
      await page
        .getByRole("button", { name: d.claim, exact: true })
        .first()
        .click({ timeout: 7000 });
    await check();
    assert.equal(await page.locator("strong").count(), d.vouchers.length);
    await click(d.invoice.copy);
    await page.getByText(d.invoice.copied).waitFor();
    const invoice = await page.evaluate(() => navigator.clipboard.readText());
    for (const item of d.vouchers) assert(invoice.includes(item.title));
    await click(d.restart);
    await page.getByText(d.gate.label).waitFor({ timeout: 5000 });
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
