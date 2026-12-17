import { chromium } from "playwright";
import assert from "node:assert/strict";
import { profile as p } from "../src/data/invitationData.ts";

const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 320, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.setDefaultTimeout(9000);
    await page.goto(process.env.APP_URL || "http://localhost:3000");
    await page.getByText(p.headline, {exact: false}).first().waitFor();
    await page.waitForTimeout(850);
    await page.screenshot({path: `.next/profile-${width}.png`, fullPage:true});
    assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth &&
      [...document.images].every(image => image.naturalWidth > 0)));
    await page.getByRole("button", {name:p.menu}).click();
    await page.getByRole("navigation").getByText(p.order).click();
    await page.getByRole("navigation").waitFor({state: "detached"});
    await page.getByLabel(p.services[1].name).check();
    await page.getByLabel(p.noteLabel).fill("Perayaan ulang tahun");
    if (!p.whatsapp) {
      await page.getByRole("button", {name:p.copy}).click();
      await page.getByText(p.copied).waitFor();
      const text = await page.evaluate(() => navigator.clipboard.readText());
      assert(text.includes(p.services[1].name.toLowerCase()) && text.includes("Perayaan ulang tahun"));
    } else {
      const url = await page.getByText(p.send).getAttribute("href");
      assert(new URL(url).searchParams.get("text").includes("Perayaan ulang tahun"));
    }
    await page.getByLabel(p.top).click();
    await page.getByText(p.demo).click();
    await page.waitForURL("**/ucapan");
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
