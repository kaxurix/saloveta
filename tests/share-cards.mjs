// Run against a local production build to refresh the link previews.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { designs, profile } from "../src/data/invitationData.ts";

mkdirSync("public/previews", { recursive: true });
const hashes = new Set();
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const design of designs.slice(3)) {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      javaScriptEnabled: false,
      reducedMotion: "reduce",
    });
    await page.goto(process.env.APP_URL || "http://localhost:3000");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(
      ({ design, index, profile }) => {
        const title = document.querySelector("h1");
        const copy = title.parentElement;
        const hero = copy.parentElement;
        const brand = document.querySelector("header a");
        copy.firstElementChild.replaceWith(brand);
        copy.lastElementChild.remove();
        Object.assign(hero.style, {
          height: "630px",
          padding: "0 80px",
          gridTemplateColumns: "50% 50%",
        });
        if (design) {
          const cover = document.querySelector('[data-design="' + index + '"]');
          cover.querySelector("span").remove();
          cover.style.aspectRatio = "1.16";
          cover.style.borderRadius = "38px";
          cover.style.transform = "rotate(3deg)";
          hero.lastElementChild.replaceWith(cover);
          const accent = document.createElement("em");
          accent.textContent = profile.filters[design.category];
          accent.style.cssText =
            "display:block;font-size:50px;margin-bottom:20px";
          title.style.fontSize = "67px";
          title.replaceChildren(accent, design.name);
          copy.querySelector("p").textContent = design.detail;
        }
        document.querySelector("header").remove();
        return document.fonts.ready.then(() => true);
      },
      { design, index: designs.indexOf(design), profile },
    );
    assert((await page.locator("h1").innerText()).includes(design.name));
    const card = await page.screenshot({
      path: "public/previews/" + design.href.split("/").pop() + ".jpg",
      quality: 90,
    });
    const digest = createHash("sha256").update(card).digest("hex");
    assert(!hashes.has(digest), "Duplicate image for " + design.name);
    hashes.add(digest);
    await page.close();
  }
} finally {
  await browser.close();
}
