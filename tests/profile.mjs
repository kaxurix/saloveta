import { chromium } from "playwright";
import assert from "node:assert/strict";
import {
  profile as p,
  album,
  data,
  wedding,
  designs,
} from "../src/data/invitationData.ts";

const origin = process.env.APP_URL || "http://localhost:3000";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [390, 320, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 320 ? 640 : 844 },
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.setDefaultTimeout(9000);
    const click = (name) =>
      page.getByRole("button", { name, exact: true }).click();
    const link = (name) =>
      page.getByRole("link", { name, exact: true }).click();
    const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
    async function check(name) {
      await page.waitForTimeout(450);
      await page.screenshot({
        path: `.next/${name}-${width}.png`,
        fullPage: true,
      });
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth === innerWidth &&
            [...document.images].every((image) => image.naturalWidth > 0),
        ),
        name,
      );
    }
    await page.goto(origin);
    await page.getByText(p.headline, { exact: false }).first().waitFor();
    await check("profile");
    if (width < 800) await click(p.menu);
    await link(p.collection);
    for (const design of designs.slice(0, 3)) {
      await click(p.filters[design.category]);
      assert.equal(
        await page.locator("article").count(),
        designs.filter((d) => d.category === design.category).length,
      );
      await page.getByLabel(p.search).fill(design.name);
      assert.equal(
        await page
          .getByRole("link", { name: p.preview + " " + design.name })
          .getAttribute("href"),
        design.href,
      );
      await click(p.share);
      await page.getByText(p.shared).waitFor();
      assert.equal(await clipboard(), new URL(design.href, origin).href);
      await page.getByLabel(p.search).clear();
    }
    await link(p.pick);
    await page.getByLabel(p.noteLabel).fill("Perayaan bulan Mei");
    let text;
    if (!p.whatsapp) {
      await click(p.copy);
      await page.getByText(p.copied).waitFor();
      text = await clipboard();
    } else {
      text = new URL(
        await page.getByText(p.send).getAttribute("href"),
      ).searchParams.get("text");
    }
    assert(
      text.includes(p.services[1].name.toLowerCase()) &&
        text.includes("Perayaan bulan Mei") &&
        text.includes(designs[2].name),
    );
    await page.getByLabel(p.top).click();
    await link(p.demo);
    await page.waitForURL("**/demo/piringan");
    await link(p.collection);
    await page.waitForURL("**/#koleksi");
    await page.goto(new URL(designs[1].href, origin).href);
    await check("album");
    await click(album.open);
    await click(data.pause);
    for (const [i, item] of data.memories.entries()) {
      await page.getByRole("heading", { name: item.title }).waitFor();
      await page.locator("button[aria-pressed=false]").click();
      await page.locator("button[aria-pressed=true]").waitFor();
      if (!i) await check("flip");
      await click(i === data.memories.length - 1 ? album.read : data.nextPhoto);
    }
    await page.getByText(album.body).waitFor();
    await click(album.replay);
    await page.goto(new URL(designs[2].href, origin).href);
    await check("wedding");
    await click(wedding.open);
    await page.getByLabel(wedding.guest).fill("Dina");
    await page.getByLabel(wedding.answers[1]).check();
    await click(wedding.confirm);
    await page.getByText(wedding.thanks + "Dina", { exact: false }).waitFor();
    await check("rsvp");
    await click(wedding.edit);
    await page.getByLabel(wedding.guest).waitFor();
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
