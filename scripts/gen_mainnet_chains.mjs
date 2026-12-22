// Builds src/chains.mainnet.json from Circle App Kit.
//
// Chain ids, USDC addresses, CCTP domains, RPC endpoints, explorers and gas tokens come from the SDK
// (kit.getSupportedChains("bridge", { chainType: "evm", isTestnet: false })). Logo, badge and brand
// color are taken from the matching testnet entry in src/chains.json (testnets already use their
// parent network's logo), so no new image files are needed.
//
// Usage: npm run gen:chains:mainnet
import { readFileSync, writeFileSync } from "node:fs";
import { AppKit } from "@circle-fin/app-kit";

const testnets = JSON.parse(readFileSync(new URL("../src/chains.json", import.meta.url), "utf8"));
const testnetByKey = Object.fromEntries(testnets.map((c) => [c.key, c]));

// Mainnet App Kit key -> the testnet entry it shares branding with.
const BRAND_FROM = {
  Arc: "Arc_Testnet",
  Base: "Base_Sepolia",
  Ethereum: "Ethereum_Sepolia",
  Arbitrum: "Arbitrum_Sepolia",
  Optimism: "Optimism_Sepolia",
  Avalanche: "Avalanche_Fuji",
  Polygon: "Polygon_Amoy_Testnet",
  Unichain: "Unichain_Sepolia",
  Linea: "Linea_Sepolia",
  World_Chain: "World_Chain_Sepolia",
  Sonic: "Sonic_Testnet",
  Sei: "Sei_Testnet",
  Ink: "Ink_Testnet",
  HyperEVM: "HyperEVM_Testnet",
  Monad: "Monad_Testnet",
  Plume: "Plume_Testnet",
  Plasma: "Plasma_Testnet",
  Codex: "Codex_Testnet",
  Cronos: "Cronos_Testnet",
  Edge: "Edge_Testnet",
  Injective: "Injective_Testnet",
  Morph: "Morph_Testnet",
  Pharos: "Pharos_Testnet",
  XDC: "XDC_Apothem",
  X_Layer: "X_Layer_Testnet",
};

const sdk = new AppKit().getSupportedChains("bridge", { chainType: "evm", isTestnet: false });
const sdkByKey = Object.fromEntries(sdk.map((c) => [c.chain, c]));

const missing = sdk.filter((c) => !BRAND_FROM[c.chain]).map((c) => c.chain);
if (missing.length) {
  console.error(`No branding mapping for: ${missing.join(", ")}. Add them to BRAND_FROM.`);
  process.exit(1);
}

const out = [];
// Same order as the testnet list, so both networks feel the same.
// Extra public RPCs, listed first because the SDK endpoints were rate-limited or returned HTML.
const EXTRA_RPC = { XDC: ["https://rpc.xinfin.network"] };

for (const t of testnets) {
  const mainKey = Object.keys(BRAND_FROM).find((k) => BRAND_FROM[k] === t.key);
  const s = mainKey && sdkByKey[mainKey];
  if (!s) {
    console.warn(`skip ${t.key}: App Kit has no mainnet counterpart (${mainKey ?? "unmapped"})`);
    continue;
  }
  const explorerTx = s.explorerUrl; // e.g. https://basescan.org/tx/{hash}
  out.push({
    key: s.chain,
    name: s.name,
    badge: t.badge,
    color: t.color,
    logo: t.logo,
    chainId: s.chainId,
    nativeCurrency: { name: s.nativeCurrency.name, symbol: s.nativeCurrency.symbol, decimals: s.nativeCurrency.decimals },
    rpcUrls: [...new Set([...(EXTRA_RPC[s.chain] ?? []), ...s.rpcEndpoints])],
    explorer: new URL(explorerTx.replace("{hash}", "0x")).origin,
    explorerTx,
    usdc: s.usdcAddress,
    cctpDomain: s.cctp?.domain,
  });
}

for (const c of out) {
  const bad = [];
  if (!/^0x[0-9a-fA-F]{40}$/.test(c.usdc)) bad.push("usdc");
  if (!c.explorerTx?.includes("{hash}")) bad.push("explorerTx");
  if (!c.rpcUrls?.length) bad.push("rpcUrls");
  if (typeof c.cctpDomain !== "number") bad.push("cctpDomain");
  if (bad.length) {
    console.error(`${c.key}: invalid ${bad.join(", ")}`);
    process.exit(1);
  }
}

writeFileSync(new URL("../src/chains.mainnet.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote src/chains.mainnet.json (${out.length} chains).`);
