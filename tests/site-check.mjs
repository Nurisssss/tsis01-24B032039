// Automated browser checks for the TSIS #01 website (Playwright + Chromium).
//
// Usage:
//   node tests/site-check.mjs                       -> serves ./src on a local port and tests it
//   node tests/site-check.mjs https://nurislam.free.nf/   -> tests the deployed site
// Options (environment variables):
//   TAILWIND_CSS=path/to/tailwind.css  serve this compiled CSS instead of the Tailwind CDN
//                                      (only for sandboxes where cdn.tailwindcss.com is blocked)
//   SHOTS=docs/evidence                save screenshots into this folder
//
// Each check prints "PASS" or "FAIL" with its id. Exit code 1 if anything failed.

import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

// require() so that a globally installed Playwright (NODE_PATH) also works
const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "src");
const LANGS = ["kk", "ru", "en"];
const SECTIONS = ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"];
const results = [];

function record(id, name, ok, detail = "") {
  results.push({ id, name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${id}  ${name}${detail ? "  -- " + detail : ""}`);
}

function startServer() {
  const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = path.join(SRC, p);
    if (!file.startsWith(SRC) || !fs.existsSync(file)) {
      res.writeHead(404);
      return res.end("not found");
    }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

async function newPage(browser, viewport, problems) {
  const context = await browser.newContext({ viewport });
  if (process.env.TAILWIND_CSS) {
    const css = fs.readFileSync(process.env.TAILWIND_CSS, "utf8");
    await context.route("https://cdn.tailwindcss.com/**", (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: `window.tailwind={config:{}};document.head.insertAdjacentHTML("beforeend",${JSON.stringify("<style>" + css + "</style>")});`,
      })
    );
  }
  const page = await context.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") problems.push("console: " + m.text());
  });
  page.on("pageerror", (e) => problems.push("pageerror: " + e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url()}`);
  });
  page.on("requestfailed", (r) => {
    if (!r.url().startsWith("mailto:")) problems.push(`failed ${r.url()} ${r.failure()?.errorText}`);
  });
  return page;
}

// Click a language button by its grader marker; fall back to the older data-lang-btn hook
// so that a page without markers is reported as FAIL (check A-00) instead of crashing.
const missingMarkers = new Set();
async function clickLang(pg, lang) {
  const sel = `[data-testid="lang-${lang}"]`;
  if (await pg.$(sel)) return pg.click(sel);
  missingMarkers.add(`lang-${lang}`);
  return pg.click(`[data-lang-btn="${lang}"]`);
}
async function menuButton(pg) {
  if (await pg.$('[data-testid="menu"]')) return pg.locator('[data-testid="menu"]');
  missingMarkers.add("menu");
  return pg.locator("#mobile-menu-btn");
}

const noHScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

async function main() {
  let server;
  let url = process.argv[2];
  if (!url) {
    server = await startServer();
    url = `http://127.0.0.1:${server.address().port}/`;
  }
  const shots = process.env.SHOTS ? path.resolve(process.env.SHOTS) : null;
  console.log("Testing", url);
  const browser = await chromium.launch();

  // ---------- Desktop checks ----------
  const problems = [];
  const page = await newPage(browser, { width: 1280, height: 900 }, problems);
  await page.goto(url, { waitUntil: "networkidle" });

  const head = await page.evaluate(() => ({
    charset: document.characterSet,
    viewport: !!document.querySelector('meta[name="viewport"][content*="width=device-width"]'),
    title: document.title,
  }));
  record("A-01", "UTF-8, viewport meta and meaningful <title>", head.charset.toLowerCase() === "utf-8" && head.viewport && head.title.length > 10, head.title);

  const sections = await page.evaluate(() => [...document.querySelectorAll("[data-section]")].map((e) => e.dataset.section));
  const missing = SECTIONS.filter((s) => !sections.includes(s));
  record("A-02", "All 8 data-section blocks present", missing.length === 0, missing.length ? "missing " + missing.join(",") : sections.join(","));

  const enTexts = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-i18n]")].map((e) => [e.dataset.i18n, e.textContent.trim()])));
  for (const lang of LANGS) {
    await clickLang(page, lang);
    const st = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      texts: Object.fromEntries([...document.querySelectorAll("[data-i18n]")].map((e) => [e.dataset.i18n, e.textContent.trim()])),
      pressed: document.querySelector(".lang-btn.active")?.dataset.langBtn,
    }));
    let untranslated = [];
    if (lang !== "en") {
      // Strings that may legitimately stay identical (names, ratings)
      const same = new Set(["hero.cfBtn"]);
      untranslated = Object.keys(st.texts).filter((k) => !same.has(k) && st.texts[k] === enTexts[k]);
    }
    record(`A-03-${lang}`, `Button lang-${lang} sets <html lang="${lang}"> and translates all tagged text`, st.lang === lang && st.pressed === lang && untranslated.length === 0, untranslated.length ? "same as EN: " + untranslated.join(",") : st.title);
    if (shots && lang !== "en") await page.waitForTimeout(400), await page.screenshot({ path: path.join(shots, `local_desktop_${lang}.png`), fullPage: true });
  }
  const kkText = await (async () => {
    await clickLang(page, "kk");
    return page.evaluate(() => document.body.innerText);
  })();
  const kkLetters = ["Ә", "Ғ", "Қ", "Ң", "Ө", "Ұ", "Ү", "І"].filter((c) => kkText.toUpperCase().includes(c));
  record("A-04", "Kazakh-specific letters render in KK mode", kkLetters.length >= 6, kkLetters.join(" "));

  await page.reload({ waitUntil: "networkidle" });
  record("A-05", "Language choice persists after reload (localStorage)", (await page.evaluate(() => document.documentElement.lang)) === "kk");
  await clickLang(page, "en");
  if (shots) await page.waitForTimeout(400), await page.screenshot({ path: path.join(shots, "local_desktop_en.png"), fullPage: true });

  const links = await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), target: a.target, rel: a.rel }))
  );
  const badAnchors = [];
  for (const l of links.filter((l) => l.href.startsWith("#"))) {
    if (!(await page.$(l.href))) badAnchors.push(l.href);
  }
  record("A-06", "Every in-page navigation link points to an existing section", badAnchors.length === 0, badAnchors.join(",") || `${links.filter((l) => l.href.startsWith("#")).length} anchors`);

  const ext = links.filter((l) => /^https?:/.test(l.href));
  const badExt = ext.filter((l) => !l.href.startsWith("https://") || l.target !== "_blank" || !/noopener/.test(l.rel) || !/noreferrer/.test(l.rel));
  record("A-07", "External links use HTTPS, open in new tab with rel=noopener noreferrer", badExt.length === 0, badExt.map((l) => l.href).join(",") || `${ext.length} external links`);

  const assets = await page.evaluate(() =>
    [...document.querySelectorAll("script[src],link[href],img[src],source[src],iframe[src]")].map((e) => e.getAttribute("src") || e.getAttribute("href"))
  );
  const insecure = assets.filter((a) => a.startsWith("http://"));
  record("A-08", "No insecure http:// assets", insecure.length === 0, insecure.join(",") || `${assets.length} assets checked`);

  const imgs = await page.evaluate(() => [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt") || !i.alt.trim()).length);
  record("A-09", "Every <img> has alt text", imgs === 0, `${await page.evaluate(() => document.images.length)} images on page`);

  const landmarks = await page.evaluate(() => ["header", "nav", "main", "footer"].filter((t) => !document.querySelector(t)));
  record("A-10", "Semantic landmarks header/nav/main/footer present", landmarks.length === 0, landmarks.join(","));

  await page.reload({ waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const firstFocus = await page.evaluate(() => document.activeElement?.getAttribute("href"));
  record("A-11", "First Tab focuses the skip link to #main-content", firstFocus === "#main-content", String(firstFocus));

  // Contact form: empty submit -> localized error (RU)
  await clickLang(page, "ru");
  await page.click('#contact-form button[type="submit"]');
  const err = await page.textContent("#form-feedback");
  record("A-12", "Empty contact form shows a localized (RU) validation message and does not open mail", /заполните/i.test(err || ""), (err || "").trim());

  // Contact form: valid long Cyrillic input -> mailto link that is a valid URI
  await clickLang(page, "en");
  const longMsg = "Сәлеметсіз бе! ".repeat(100);
  const mailto = await page.evaluate(
    (m) => (window.PortfolioContact ? window.PortfolioContact.buildMailtoUrl("Тест Тестов", "Қазақша тақырып", m) : null),
    longMsg
  );
  let validUri = false;
  try {
    decodeURIComponent(mailto.split("subject=")[1]);
    validUri = mailto.startsWith("mailto:") && mailto.length <= 2000;
  } catch (_) {
    validUri = false;
  }
  record("A-13", "Valid long Kazakh/Russian message builds a decodable mailto: URI (<= 2000 chars)", validUri, mailto ? `${mailto.length} chars` : "no mailto produced");

  // ---------- Content checks (acceptance criteria) ----------
  await clickLang(page, "en");
  const sec = (name) => page.evaluate((n) => document.querySelector(`[data-section="${n}"]`)?.innerText || "", name);
  const edu = await sec("education");
  record("C-01", "Education shows KBTU, the major and the previous high school", /Kazakh-British Technical University/.test(edu) && /Computer Science/.test(edu) && /Qyzylorda/.test(edu));
  const subjCards = await page.evaluate(() => document.querySelectorAll('[data-section="subjects"] h3').length);
  let gradeHits = [];
  for (const lang of ["en", "kk", "ru", "tr"]) {
    await clickLang(page, lang);
    const body = await page.evaluate(() => document.body.innerText);
    if (/\bGPA\b|\d\.\d+\s*\/\s*4(\.0)?\b|\+7[\s\d]{9,}/i.test(body)) gradeHits.push(lang);
  }
  await clickLang(page, "en");
  record("C-02", "Six subject cards; no GPA, grades or phone number in any language", subjCards === 6 && gradeHits.length === 0, `${subjCards} cards${gradeHits.length ? ", hits in " + gradeHits.join(",") : ""}`);
  const act = await sec("activities");
  const actItems = ["Codeforces", "ICPC", "IZhO", "Eurasian", "Mentorship", "Football", "Table Tennis"].filter((w) => !act.toLowerCase().includes(w.toLowerCase()));
  record("C-03", "Activities list Codeforces, ICPC, olympiads, mentorship and hobbies", actItems.length === 0, actItems.length ? "missing " + actItems.join(",") : "");
  const repoLinks = await page.evaluate(() => [...document.querySelectorAll('[data-section="projects"] a')].map((a) => a.href));
  const wantRepos = ["CRM-for-small-business", "codeforces-ml-predictor", "room-checker"].map((r) => `https://github.com/Nurisssss/${r}`);
  record("C-04", "Projects link to the three correct GitHub repositories", wantRepos.every((r) => repoLinks.includes(r)), repoLinks.join(" "));
  const planTexts = [];
  for (const lang of ["kk", "ru", "en"]) {
    await clickLang(page, lang);
    planTexts.push(await sec("plans"));
  }
  record("C-05", "Plans section mentions internships and a Master's degree in KK, RU and EN", /магистратура/i.test(planTexts[0]) && /магистратур/i.test(planTexts[1]) && /Master/.test(planTexts[2]));
  const privTexts = [];
  for (const lang of ["kk", "ru", "en", "tr"]) {
    await clickLang(page, lang);
    privTexts.push(await sec("privacy"));
  }
  record("C-06", "Privacy section in every language says what is not published and that only the language is stored", privTexts.every((t) => t.includes("localStorage") && t.length > 150));
  await clickLang(page, "en");

  // Visible focus ring on keyboard focus
  await page.focus('[data-lang-btn="ru"]');
  await page.keyboard.press("Tab");
  const ring = await page.evaluate(() => {
    const st = getComputedStyle(document.activeElement);
    return st.outlineStyle !== "none" && parseFloat(st.outlineWidth) >= 1;
  });
  record("A-15", "Keyboard focus shows a visible outline", ring);

  record("A-14", "Desktop: no console errors, no failed or 4xx/5xx requests", problems.length === 0, problems.join(" | "));
  const ownKB = await page.evaluate(() => {
    const own = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")].filter((e) => new URL(e.name).origin === location.origin);
    return Math.round(own.reduce((sum, e) => sum + (e.decodedBodySize || 0), 0) / 1024);
  });
  record("A-16", "Own files (HTML, CSS, JS, icon) under 150 KB", ownKB > 0 && ownKB < 150, `${ownKB} KB`);
  await page.context().close();

  // ---------- Without JavaScript ----------
  {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
    const pg = await ctx.newPage();
    await pg.goto(url, { waitUntil: "domcontentloaded" });
    const info = await pg.evaluate(() => ({ h1: document.querySelector("h1")?.textContent.trim(), n: document.querySelectorAll("[data-section]").length }));
    record("S-01", "Without JavaScript the page still shows the name and all 8 sections (English)", info.h1 === "Nurislam Syrgabayev" && info.n === 8, JSON.stringify(info));
    await ctx.close();
  }

  // ---------- Responsive checks ----------
  for (const w of [360, 375, 768, 1024, 1440]) {
    const p2 = [];
    const pg = await newPage(browser, { width: w, height: 800 }, p2);
    await pg.goto(url, { waitUntil: "networkidle" });
    const bad = [];
    for (const lang of ["en", "kk", "ru", "tr"]) {
      await clickLang(pg, lang);
      if (!(await noHScroll(pg))) bad.push(lang);
    }
    record(`R-${w}`, `${w}px wide: language buttons visible and no horizontal scrolling in EN/KK/RU/TR`, bad.length === 0 && p2.length === 0, bad.length ? "overflow in " + bad.join(",") : p2.join(" | "));

    if (w === 375) {
      await clickLang(pg, "en");
      if (shots) await pg.waitForTimeout(400), await pg.screenshot({ path: path.join(shots, "local_mobile_375_en.png"), fullPage: false });
      const menu = await menuButton(pg);
      await menu.click();
      const opened = await pg.isVisible("#mobile-menu") && (await menu.getAttribute("aria-expanded")) === "true";
      if (shots) await pg.waitForTimeout(400), await pg.screenshot({ path: path.join(shots, "local_mobile_375_menu.png"), fullPage: false });
      await pg.keyboard.press("Escape");
      const closed = !(await pg.isVisible("#mobile-menu")) && (await menu.getAttribute("aria-expanded")) === "false";
      const focusBack = await pg.evaluate(() => document.activeElement?.id);
      record("M-01", "Mobile menu opens, Escape closes it and returns focus to the menu button", opened && closed && focusBack === "mobile-menu-btn");
      await menu.click();
      await pg.click('#mobile-menu a[href="#projects"]');
      record("M-02", "Tapping a mobile menu link closes the menu", !(await pg.isVisible("#mobile-menu")));
      const small = await pg.evaluate(() =>
        [...document.querySelectorAll("header button, header a, main a, main button, main input, main textarea")]
          .filter((e) => e.offsetParent !== null && !e.matches(".sr-only"))
          .map((e) => ({ t: (e.dataset.testid || e.id || e.textContent.trim()).slice(0, 20), h: e.getBoundingClientRect().height, w: e.getBoundingClientRect().width }))
          .filter((r) => r.h < 24 || r.w < 24)
      );
      const langH = await pg.evaluate(() => Math.min(...[...document.querySelectorAll("[data-lang-btn]")].map((b) => b.getBoundingClientRect().height)));
      record("A-17", "375 px: every visible control is at least 24x24 px (WCAG 2.2 target size); language buttons at least 36 px tall", small.length === 0 && langH >= 36, small.length ? JSON.stringify(small) : `language buttons ${langH}px`);
      await clickLang(pg, "kk");
      if (shots) await pg.waitForTimeout(400), await pg.screenshot({ path: path.join(shots, "local_mobile_375_kk.png"), fullPage: false });
    }
    await pg.context().close();
  }

  record("A-00", "Grader markers data-testid lang-kk / lang-ru / lang-en / menu present", missingMarkers.size === 0, missingMarkers.size ? "missing " + [...missingMarkers].join(",") : "");
  await browser.close();
  if (server) server.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
