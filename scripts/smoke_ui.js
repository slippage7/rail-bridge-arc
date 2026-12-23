// Offline browser smoke test (no wallet, no RPC, nothing is signed).
//
//   npm run build && npx vite preview --port 4173 &
//   node scripts/smoke_ui.js [url]
//
// Checks: the page loads without console or page errors, testnet is the default, the
// Testnet | Mainnet switch works (notice visible, 25 mainnet chains in the picker, address updates,
// ?network=mainnet deep link), the language toggle translates the page, the footer legal links
// point to files that exist, and nothing overflows horizontally on a phone.
import { existsSync, readFileSync } from "node:fs";
import puppeteer from "puppeteer";

const URL_ = process.argv[2] || "http://localhost:4173/";
const CHROME = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH || undefined;
const mainnet = JSON.parse(readFileSync(new URL("../src/chains.mainnet.json", import.meta.url), "utf8"));
const testnet = JSON.parse(readFileSync(new URL("../src/chains.json", import.meta.url), "utf8"));

let failures = 0;
const check = (ok, msg) => { console.log(`${ok ? "✓" : "✗"} ${msg}`); if (!ok) failures++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });
const errors = [];
const open = async (url, width = 1280) => {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900 });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.goto(url, { waitUntil: "networkidle0" });
  await sleep(300);
  return page;
};
const text = (page, sel) => page.$eval(sel, (e) => e.textContent.trim());
const visible = (page, sel) => page.$eval(sel, (e) => !e.hidden && e.offsetParent !== null);
const pickerCount = async (page) => {
  await page.click("#from-select");
  await sleep(300);
  const n = await page.$$eval("#picker button.chain-option", (els) => els.filter((e) => e.offsetParent !== null).length);
  await page.keyboard.press("Escape");
  await sleep(200);
  return n;
};

try {
  const page = await open(URL_);
  check((await page.evaluate(() => document.body.dataset.network)) === "testnet", "testnet is the default network");
  check(!(await visible(page, "#mainnet-notice")), "mainnet notice is hidden on testnet");
  check((await pickerCount(page)) === testnet.length, `picker lists ${testnet.length} testnet chains`);

  await page.click('#net-switch [data-network="mainnet"]');
  await sleep(400);
  check((await page.evaluate(() => document.body.dataset.network)) === "mainnet", "switch moves to mainnet");
  check(page.url().includes("network=mainnet"), "address carries ?network=mainnet");
  check(await visible(page, "#mainnet-notice"), "mainnet notice is visible");
  check((await pickerCount(page)) === mainnet.length, `picker lists ${mainnet.length} mainnet chains`);

  await page.click('#net-switch [data-network="testnet"]');
  await sleep(400);
  check((await page.evaluate(() => document.body.dataset.network)) === "testnet" && !page.url().includes("network=mainnet"), "switching back restores testnet and the address");

  const enTitle = await text(page, ".brand-name");
  await page.click('#lang-switch [data-lang="tr"]');
  await sleep(300);
  const trHero = await page.evaluate(() => document.documentElement.lang);
  check(trHero === "tr", "language toggle switches the page to Turkish");
  check(enTitle.replace(/\s/g, "") === "RailBridge", "wordmark reads Rail Bridge");

  const links = await page.$$eval(".footer-legal a", (as) => as.map((a) => a.getAttribute("href")));
  for (const href of links) {
    if (!href.startsWith("http") || !href.includes("github.com/slippage7/rail-bridge-arc/blob/main/")) continue;
    const file = href.split("/blob/main/")[1];
    check(existsSync(new URL(`../${file}`, import.meta.url)), `footer link target exists: ${file}`);
  }
  await page.close();

  const deep = await open(`${URL_}?network=mainnet`);
  check((await deep.evaluate(() => document.body.dataset.network)) === "mainnet" && (await visible(deep, "#mainnet-notice")), "deep link ?network=mainnet opens mainnet");
  await deep.close();

  for (const w of [390, 360]) {
    const phone = await open(URL_, w);
    const over = await phone.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(over <= 0, `no horizontal scroll at ${w}px`);
    await phone.close();
  }
  check(errors.length === 0, `no console or page errors (${errors.length})${errors.length ? ": " + errors[0] : ""}`);
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed.` : "\nSmoke test passed.");
process.exit(failures ? 1 : 0);
