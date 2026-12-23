// Offline data checks (no network, no browser). Run: npm run check:data
//
//  1. Both chain lists are well formed: unique keys and chain IDs, valid addresses, https RPC and
//     explorer URLs with the {hash} placeholder, an existing logo file, an integer CCTP domain.
//  2. English and Turkish have exactly the same keys, no empty text, and the same {placeholders}.
//  3. Every translation key used in index.html and in src/main.ts exists.
import { existsSync, readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
let failures = 0;
const fail = (m) => { console.log(`✗ ${m}`); failures++; };
const ok = (m) => console.log(`✓ ${m}`);

// 1. chain lists
const ADDR = /^0x[0-9a-fA-F]{40}$/;
for (const [label, file] of [["testnet", "src/chains.json"], ["mainnet", "src/chains.mainnet.json"]]) {
  const list = JSON.parse(read(file));
  const before = failures;
  const keys = new Set(), ids = new Set();
  for (const c of list) {
    const w = `${label} ${c.key}`;
    if (keys.has(c.key)) fail(`${w}: duplicate key`);
    if (ids.has(c.chainId)) fail(`${w}: duplicate chain id ${c.chainId}`);
    keys.add(c.key); ids.add(c.chainId);
    if (!Number.isInteger(c.chainId) || c.chainId <= 0) fail(`${w}: bad chain id`);
    if (!ADDR.test(c.usdc)) fail(`${w}: bad USDC address`);
    if (!Number.isInteger(c.cctpDomain) || c.cctpDomain < 0) fail(`${w}: bad CCTP domain`);
    if (!Array.isArray(c.rpcUrls) || !c.rpcUrls.length || !c.rpcUrls.every((u) => u.startsWith("https://"))) fail(`${w}: rpcUrls must be https`);
    if (!c.explorerTx?.startsWith("https://") || !c.explorerTx.includes("{hash}")) fail(`${w}: explorerTx needs https and {hash}`);
    if (!c.explorer?.startsWith("https://")) fail(`${w}: explorer must be https`);
    if (c.logo && !existsSync(new URL(`../public${c.logo}`, import.meta.url))) fail(`${w}: logo file ${c.logo} missing`);
    if (!c.name || !c.nativeCurrency?.symbol) fail(`${w}: missing name or native currency`);
  }
  if (failures === before) ok(`${label}: ${list.length} chains well formed`);
}

// 2. translations
const en = JSON.parse(read("src/locales/en.json"));
const tr = JSON.parse(read("src/locales/tr.json"));
const before2 = failures;
for (const k of Object.keys(en)) if (!(k in tr)) fail(`tr.json is missing "${k}"`);
for (const k of Object.keys(tr)) if (!(k in en)) fail(`en.json is missing "${k}"`);
const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
for (const k of Object.keys(en)) {
  if (!String(en[k]).trim() || (k in tr && !String(tr[k]).trim())) fail(`empty text for "${k}"`);
  if (k in tr && vars(en[k]) !== vars(tr[k])) fail(`"${k}": placeholders differ (${vars(en[k])} vs ${vars(tr[k])})`);
}
if (failures === before2) ok(`en and tr match (${Object.keys(en).length} keys, same placeholders)`);

// 3. keys used by the page and the code
const before3 = failures;
const used = new Set();
for (const m of read("index.html").matchAll(/data-i18n(?:-[a-z]+)?="([\w.]+)"/g)) used.add(m[1]);
for (const m of read("src/main.ts").matchAll(/\b(?:t|setText)\([^"'`\n]*?["']([a-z]+\.[\w.]+)["']/g)) used.add(m[1]);
for (const k of used) if (!(k in en)) fail(`key "${k}" is used but not defined`);
if (failures === before3) ok(`${used.size} keys used in index.html and main.ts all exist`);

console.log(failures ? `\n${failures} problem(s).` : "\nAll data checks passed.");
process.exit(failures ? 1 : 0);
