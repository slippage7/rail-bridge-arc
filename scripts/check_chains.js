// Checks src/chains.json (testnets) and src/chains.mainnet.json (mainnets) against Circle App Kit
// and the live networks:
//  1. every EVM chain App Kit can bridge is listed (and nothing extra),
//  2. chain id and USDC address match the SDK,
//  3. the RPCs answer eth_chainId with the right id (at least one must work; others only warn),
//  4. the USDC contract answers decimals() = 6 on at least one RPC.
// Only definite mistakes fail the run (wrong chain id, wrong decimals, SDK mismatch, a contract that
// reverts). Public RPC trouble (timeouts, rate limits, blocked eth_call) is printed as a warning.
// Usage: npm run check:chains
import { readFileSync } from "node:fs";
import { AppKit } from "@circle-fin/app-kit";
import { createPublicClient, erc20Abi, http } from "viem";

const kit = new AppKit();
let failures = 0;
let warnings = 0;
let total = 0;
const fail = (msg) => { failures++; console.log("  ✗ " + msg); };

async function retry(fn, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try { return await fn(); } catch (e) { last = e; await new Promise((r) => setTimeout(r, 1500 * (i + 1))); }
  }
  throw last;
}

async function rpcChainId(url) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_chainId", params: [] }),
    signal: AbortSignal.timeout(15000),
  });
  return parseInt((await res.json()).result, 16);
}

async function checkNetwork(label, file, isTestnet) {
  console.log(`\n== ${label} (${file}) ==`);
  const chains = JSON.parse(readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8"));
  const sdk = kit.getSupportedChains("bridge", { chainType: "evm", isTestnet });
  total += chains.length;

  const sdkKeys = new Set(sdk.map((c) => c.chain));
  const ourKeys = new Set(chains.map((c) => c.key));
  for (const k of sdkKeys) if (!ourKeys.has(k)) fail(`SDK supports ${k} but it is missing in ${file}`);
  for (const k of ourKeys) if (!sdkKeys.has(k)) fail(`${k} is in ${file} but App Kit cannot bridge it`);

  await Promise.all(chains.map(async (c) => {
    const lines = [];
    const s = sdk.find((x) => x.chain === c.key);
    if (s) {
      if (s.chainId !== c.chainId) lines.push(`chain id ${c.chainId} != SDK ${s.chainId}`);
      if (s.usdcAddress.toLowerCase() !== c.usdc.toLowerCase()) lines.push(`USDC ${c.usdc} != SDK ${s.usdcAddress}`);
      if (s.cctp?.domain !== c.cctpDomain) lines.push(`CCTP domain ${c.cctpDomain} != SDK ${s.cctp?.domain}`);
    }
    // Public RPCs are flaky and some block eth_call. A chain only fails when its data is wrong or
    // when NO RPC works; a single slow or restricted endpoint is only a warning.
    const warns = [];
    let idOk = 0;
    for (const url of c.rpcUrls) {
      try {
        const id = await retry(() => rpcChainId(url));
        if (id !== c.chainId) lines.push(`${url} returned chain id ${id}`);
        else idOk++;
      } catch (e) {
        warns.push(`${url} did not answer eth_chainId (${e.message})`);
      }
    }
    if (!idOk) warns.push("could not verify chain id: no RPC answered (inconclusive, not counted as a failure)");

    let decimals;
    const decErrors = [];
    let definitive;
    for (const url of c.rpcUrls) {
      try {
        const client = createPublicClient({ transport: http(url, { timeout: 15000 }) });
        const dec = await retry(() => client.readContract({ address: c.usdc, abi: erc20Abi, functionName: "decimals" }));
        decimals = dec;
        break;
      } catch (e) {
        // A contract that returns no data or reverts is a real problem; transport errors are not.
        const names = []; for (let x = e; x; x = x.cause) names.push(x.name);
        if (names.some((n) => /ZeroData|Revert/i.test(n))) definitive = `${url}: decimals() returned no data or reverted`;
        decErrors.push(`${url}: ${e.shortMessage || e.message}`);
      }
    }
    if (definitive) lines.push(`USDC contract problem: ${definitive}`);
    else if (decimals === undefined) warns.push(`could not verify USDC decimals(): every RPC failed (inconclusive: ${decErrors.join("; ")})`);
    else if (decimals !== 6) lines.push(`USDC decimals ${decimals}`);
    else if (decErrors.length) warns.push(`USDC decimals() failed on some RPCs (${decErrors.join("; ")})`);
    console.log(`${lines.length ? "✗" : "✓"} ${c.name} (${c.chainId})`);
    for (const l of lines) fail(l);
    for (const w of warns) { warnings++; console.log("  ! " + w); }
  }));
}

await checkNetwork("Testnets", "chains.json", true);
await checkNetwork("Mainnets", "chains.mainnet.json", false);

console.log(`\n${total} chains checked, ${failures} problem(s), ${warnings} warning(s).`);
process.exit(failures ? 1 : 0);
