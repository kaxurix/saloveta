import assert from "node:assert/strict";
import { chromium } from "playwright";
import {
  profile as p,
  play as t,
  specials,
  journey as j,
  stories,
  designs,
} from "../src/data/invitationData.ts";

const baseURL = process.env.APP_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({ channel: "msedge" });
try {
  const errors = [];
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const tap = (name) => button(name).click();
  await page.goto("/");
  await tap(p.next);
  await page
    .getByRole("link", { name: specials[0].name, exact: true })
    .first()
    .waitFor();
  await tap(p.save + " " + specials[0].name);
  await page.reload();
  await tap(p.favorites + " 1");
  assert.equal(await page.locator("article").count(), 1);
  await tap(p.unsave + " " + specials[0].name);
  await tap(p.clear);
  assert.equal(await page.locator("article").count(), designs.length);
  for (const item of specials) {
    const href = "/demo/" + item.slug;
    assert.equal(
      await page
        .getByRole("link", { name: p.preview + " " + item.name, exact: true })
        .getAttribute("href"),
      href,
    );
    await page.goto(href);
    const og = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    assert.equal(new URL(og).pathname, "/previews/" + item.slug + ".jpg");
    await page.getByRole("heading", { name: item.name }).waitFor();
    await tap(t.start);
    const story = stories[item.slug];
    await page.getByText(story.headline).waitFor();
    for (let i = 0; i < 3; i++) {
      await page.getByText(story.notes[i].split("|")[1]).waitFor();
      if (item.slug === "piringan") {
        await page.waitForFunction((src) => {
          const audio = document.querySelector("audio");
          return !audio.paused && audio.currentTime > 0 && audio.currentSrc.endsWith(src);
        }, j.tunes[(story.score + i) % 3][1]);
      }
      await page.getByText(i === 2 ? j.play : j.next, { exact: true }).click();
    }
    await page.getByText(item.action).waitFor();
    await page.waitForTimeout(380);
    await page.screenshot({
      path: ".next/" + item.slug + ".png",
      fullPage: true,
    });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    switch (item.slug) {
      case "botol":
        await tap(t.shake);
        for (let i = 2; i <= 6; i++) await tap(t.paper + " " + i);
        await tap(t.finish);
        break;
      case "buket":
        for (const name of t.blossoms.slice(0, 3)) await tap(name);
        await tap(t.finish);
        break;
      case "kue":
        for (const name of t.toppings) await tap(name);
        await tap(t.finish);
        break;
      case "bulan":
        for (let i = 1; i <= 10; i++) await tap(t.stars + " " + i);
        await tap(t.finish);
        break;
      case "kafe":
        await tap(t.drinks[1]);
        await tap(t.milks[0]);
        await tap(t.mix);
        break;
      case "piringan":
        await tap(t.listen);
        for (const i of t.rhythm) await tap(t.tune[i]);
        break;
      case "detak":
        for (let i = 0; i < 10 && (await button(t.hold).count()); i++)
          await tap(t.hold);
        await tap(t.finish);
        break;
      case "kamera":
        for (let i = 1; i <= 3; i++) await tap(t.develop + " · " + i + " / 3");
        await tap(t.finish);
        break;
      case "labu": {
        const cards = page.locator("section button");
        const map = new Map();
        for (let i = 0; i < 8; i += 2) {
          const first = cards.nth(i),
            second = cards.nth(i + 1);
          await first.click();
          await second.click();
          const a = await first.innerText(),
            b = await second.innerText();
          if (a === b) continue;
          for (const [symbol, index] of [
            [a, i],
            [b, i + 1],
          ])
            map.set(symbol, [...(map.get(symbol) || []), index]);
          await page.waitForTimeout(850);
        }
        for (const pair of map.values())
          for (const i of pair) await cards.nth(i).click();
        await tap(t.finish);
        break;
      }
      case "ayah":
        for (const label of t.dad) await tap(label);
        await tap(t.finish);
        break;
      case "wisuda":
        await page.getByLabel(t.name).fill("Nara");
        await tap(t.print);
        break;
      case "roket":
        for (const i of [2, 0, 2, 0, 2, 0]) await tap(t.directions[i]);
        break;
      case "kado":
        await tap(t.gift + " 1");
        break;
    }
    await page.getByText(item.letter).waitFor();
    if (item.slug === "detak") {
      await tap(t.repeat);
      await button(t.hold).click({ delay: 2600 });
      await tap(t.finish);
    }
    await tap(j.choose);
    await tap(story.plans[1]);
    await tap(j.days[0]);
    await tap(j.claim);
    const download = page.waitForEvent("download");
    await tap(j.download);
    const ticket = await download;
    assert.equal(
      ticket.suggestedFilename(),
      p.brand + "-" + item.slug + ".png",
    );
    assert.equal(await ticket.failure(), null);
    await ticket.saveAs(".next/ticket-" + item.slug + ".png");
    await page.getByRole("link", { name: p.pick }).click();
    await page
      .locator("#pesan")
      .getByText(item.name, { exact: true })
      .waitFor();
    console.log(item.slug, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
