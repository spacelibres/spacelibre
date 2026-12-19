import roadmap from "./roadmap.json" with { type: "json" };
import { guide, focus } from "./mission.js";
import tokens from "./palette-tokens.json" with { type: "json" };
import { chromium } from "playwright";
import { createServer } from "vite";
import locales from "./locales.js";
import assert from "node:assert/strict";
const server = await createServer({ server: { host: "127.0.0.1" } });
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    locale: "zh-CN",
    deviceScaleFactor: 0.5,
  });
  page.setDefaultTimeout(3000);
  page.on("pageerror", console.error);
  await page.goto(server.resolvedUrls.local[0]);
  for (const width of [1440, 375, 1130, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const lang of Object.keys(locales)) {
      await page.selectOption("[aria-label=Language]", lang);
      assert.equal(
        await page.locator("html").getAttribute("dir"),
        ["ar", "fa", "he"].includes(lang) ? "rtl" : "ltr",
      );
      assert.equal(await page.locator("#roadmap details").count(), 10);
      assert.equal(await page.locator(".repo").count(), 28);
      assert.equal(await page.locator(".fork").count(), 12);
      assert.equal(roadmap[lang].length, 45);
      assert(roadmap[lang].every((s) => s.trim()));
      assert.equal(guide[lang].length, 37);
      assert(guide[lang].every((x) => x.trim().length));
      assert.equal(
        await page.locator(".mission h2").innerText(),
        guide[lang][24],
      );
      assert.equal(
        await page.locator(".mission select,.mission .tabs").count(),
        0,
      );
      assert.equal(
        await page
          .locator('a[href="#satellites"]')
          .innerText()
          .then((x) => x.trim()),
        focus[lang],
      );
      assert.equal(locales[lang].split("|").length, 24);
      assert.equal(await page.locator(".grid a").count(), 8);
      assert(
        await page
          .locator('.grid a[href="https://www.spaceeyes.cn"] p')
          .innerText(),
      );
      assert(guide[lang][32].includes("SpaceEyes"));
      assert.equal(await page.locator(".steps a").count(), 5);
      await page.locator(".lab button").click();
      assert.equal(await page.locator("output code").count(), 4);
      for (const line of await page.locator("output code").allTextContents())
        assert(Number(line.split("=")[1].trim().split(" ")[0]) < 0.001);
      if (lang === "zh" && process.env.TEMP)
        await page
          .locator("#satellites")
          .screenshot({ path: process.env.TEMP + "/mission" + width + ".png" });
      const links = await page
        .locator("#sponsor a")
        .evaluateAll((nodes) => nodes.map((n) => n.href));
      assert.equal(new Set(links).size, 2);
      assert(
        links.every(
          (url) =>
            url.startsWith("mailto:37892215@qq.com?subject=") &&
            !url.includes("undefined"),
        ),
      );
      if (lang === "zh" && process.env.TEMP) {
        await page.locator('a[href="#sponsor"]').click();
        await page
          .locator("#sponsor")
          .screenshot({ path: process.env.TEMP + "/support" + width + ".png" });
        await page.locator("header a").first().click();
      }
      if (lang === "zh" && process.env.TEMP)
        await page.screenshot({
          path: process.env.TEMP + "/sl" + width + ".png",
        });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        lang + width,
      );
    }
  }
  for (const [i, option] of tokens.entries()) {
    await page.locator(".swatches button").nth(i).click();
    assert.equal(await page.inputValue("[aria-label=VI]"), String(i));
    const svg = decodeURIComponent(
      await page.locator("header img").getAttribute("src"),
    );
    assert(svg.includes(option.colors.planetOnLight));
    assert(svg.includes(option.colors.primaryOnLight));
  }
  await page.reload();
  await page.waitForSelector("[aria-label=VI]");
  assert.equal(await page.inputValue("[aria-label=VI]"), "5");

  await page.locator("#repositories input").fill("spacesafety");
  assert.equal(await page.locator(".repo").count(), 1);
  await page.locator("#repositories input").clear();
  await page.locator("#repositories button").last().click();
  assert.equal(await page.locator(".repo").count(), 12);
  await page.locator(".filters button").nth(2).click();
  assert.equal(await page.locator(".grid a").count(), 4);
  assert(
    await page.locator('.grid a[href="https://www.spaceeyes.cn"]').isVisible(),
  );
  await page.locator(".filters button").nth(1).click();
  assert.equal(await page.locator(".grid a").count(), 2);
  await page.reload();
  await page.waitForSelector("html[lang=ru]");
  const changeLanguages = async (languages) =>
    page.evaluate((values) => {
      Object.defineProperty(navigator, "languages", {
        configurable: true,
        value: values,
      });
      window.dispatchEvent(new Event("languagechange"));
    }, languages);
  await changeLanguages(["da-DK", "zh-HK"]);
  assert.equal(await page.locator("html").getAttribute("lang"), "ru");
  await page.selectOption("[aria-label=Language]", "auto");
  await page.waitForSelector('html[lang="zh-Hant"]');
  await changeLanguages(["he-IL"]);
  await page.waitForSelector('html[lang="he"][dir="rtl"]');
  await page.evaluate(() => (localStorage.locale = "ru"));
  await page.reload();
  await page.waitForSelector('html[lang="zh"][dir="ltr"] .swatches');
  assert.equal(await page.inputValue("[aria-label=Language]"), "auto");
  for (const [locale, expected] of [
    ["zh-TW", "zh-Hant"],
    ["fa-IR", "fa"],
    ["ko-KR", "ko"],
    ["da-DK", "en"],
  ]) {
    const fresh = await browser.newPage({ locale });
    await fresh.goto(server.resolvedUrls.local[0]);
    await fresh.waitForSelector('html[lang="' + expected + '"] .swatches');
    await fresh.close();
  }
} finally {
  await browser.close();
  await server.close();
}
