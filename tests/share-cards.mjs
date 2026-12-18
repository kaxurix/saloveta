// Run against a local production build to refresh the link previews.
import { chromium } from "playwright";
import { designs, profile } from "../src/data/invitationData.ts";

const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const design of [null, ...designs]) {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      reducedMotion: "reduce",
    });
    await page.goto(process.env.APP_URL || "http://localhost:3000");
    await page.waitForLoadState("networkidle");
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
          cover.style.transform = "rotate(3deg)";
          hero.lastElementChild.replaceWith(cover);
          const accent = document.createElement("em");
          accent.textContent = profile.filters[index + 1];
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
    await page.waitForTimeout(500);
    await page.screenshot({
      path: "src/app" + (design?.href ?? "") + "/opengraph-image.jpg",
      quality: 90,
    });
    await page.close();
  }
} finally {
  await browser.close();
}
