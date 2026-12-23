<p align="center">
  <a href="https://www.railbridge.online"><img src="./.github/assets/rail-banner.svg" alt="Rail Bridge: move USDC natively between chains" width="100%" /></a>
</p>

# Rail Bridge

<p align="center">
  <a href="https://www.railbridge.online"><img alt="Live app" src="https://img.shields.io/badge/app-railbridge.online-3D5AF1?style=flat-square" /></a>
  <img alt="Testnet and mainnet" src="https://img.shields.io/badge/network-testnet_%2B_mainnet-F59E0B?style=flat-square" />
  <img alt="25 chains" src="https://img.shields.io/badge/chains-25-22C55E?style=flat-square" />
  <a href="./CHANGELOG.md"><img alt="Version 1.1.0" src="https://img.shields.io/badge/version-1.1.0-3D5AF1?style=flat-square" /></a>
  <a href="https://github.com/slippage7/rail-bridge-arc/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/slippage7/rail-bridge-arc/ci.yml?branch=main&label=CI&style=flat-square" /></a>
  <a href="https://github.com/slippage7/rail-bridge-arc/actions/workflows/codeql.yml"><img alt="CodeQL" src="https://img.shields.io/github/actions/workflow/status/slippage7/rail-bridge-arc/codeql.yml?branch=main&label=CodeQL&style=flat-square" /></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-8A92B4?style=flat-square" /></a>
</p>

**Move USDC between chains, natively. Testnet by default, mainnet on request.**

Rail Bridge (Rail for short) is a small, open-source web app for moving **USDC between EVM chains** with Circle's
Cross-Chain Transfer Protocol (CCTP). USDC is burned on the chain you send from and Circle mints
the same amount on the chain you send to: no wrapped tokens and no liquidity pools.

It is built with Vite, plain TypeScript, HTML and CSS (no framework) and the official
[Circle App Kit](https://developers.circle.com/app-kit). It has no trackers or analytics, and the font is self-hosted. Every change runs automated tests and CodeQL code scanning (this is automated checking, not an independent audit).

**App:** [railbridge.online](https://www.railbridge.online) · **CCTP docs:** [developers.circle.com/cctp](https://developers.circle.com/cctp) · **Arc docs:** [docs.arc.io](https://docs.arc.io) · **Changelog:** [CHANGELOG.md](./CHANGELOG.md)

> Rail is an independent project. It is not a Circle product and is not endorsed by Circle or by any chain named here. See the [Terms](./TERMS.md).

## Why Rail

- **Native USDC.** Circle burns USDC on the source chain and mints it on the destination chain. Nothing is wrapped, locked or pooled.
- **Self-custody.** Rail never asks for a private key. Your wallet signs every transaction, and Rail charges no fee.
- **One interface, 25 chains, two networks.** Testnet is the default; switch to mainnet in the bridge card. Includes Arc, where gas is paid in USDC.
- **Open and private.** MIT-licensed, no backend, no trackers, no cookies. See the [Privacy Policy](./PRIVACY.md).

## Features

- **25 testnets and 25 mainnet chains.** Every EVM chain that the installed App Kit can bridge with a browser wallet (list below). Send from any of them to any other one.
- **Chain picker** with search (by name, chain ID or gas token), real chain logos and a one-click swap button. Logos are self-hosted in `public/chains/` (testnets use their parent network's logo, see `public/chains/SOURCES.md`); if one ever fails to load, a monogram in the chain's color is shown instead.
- **English and Turkish:** an EN | TR toggle in the header. The choice is remembered; the first visit follows the browser language. Strings live in `src/locales/en.json` and `src/locales/tr.json` (same keys), handled by the small `src/i18n.ts`.
- **Wallet in the header.** Connect from the top-right button. Once connected, a short address chip lets you copy the address, open it in the explorer, or disconnect.
- **Automatic network switching.** Rail asks your wallet to switch to the source chain. If the wallet does not know the chain yet (error `4902`), Rail adds it with the right RPC, explorer and gas token.
- **Balances.** Rail shows your USDC balance on the source chain, plus the gas balance on both chains, and warns you when gas is missing.
- **Safe input.** The amount must be a positive number with at most 6 decimals that does not exceed your balance.
- **Step-by-step progress:** Approve USDC → Burn on source → Waiting for Circle attestation → Mint on destination, with plain-language explanations and an estimated time.
- **Activity log.** Every transaction links to the right block explorer.
- **No surprise retries.** A failed step is retried once, but never when you rejected the request in your wallet.
- **Handles wallet changes.** Account and network changes in the wallet are picked up live.
- **Dark and light themes**, a responsive mobile layout, toasts, and support for reduced motion.

## Before you bridge

1. Get testnet USDC from the [Circle faucet](https://faucet.circle.com).
2. Get a little gas on **both** chains. You pay gas on the source chain for approve and burn, and on the destination chain for the mint. On Arc Testnet, gas is paid in USDC.

A transfer usually takes about 1–3 minutes. From Ethereum Sepolia it can take up to about 20 minutes while Circle waits for block confirmations.

## Supported networks

Use the **Testnet | Mainnet** switch in the bridge card, or open [`?network=mainnet`](https://www.railbridge.online/?network=mainnet). On mainnet Rail shows a notice about real funds and keeps the bridge button disabled until you confirm it, for every transfer. Mainnet has not been audited: start with a small amount.

### Testnets

| Chain | Chain ID | Gas token | App Kit key |
|---|---|---|---|
| Arc Testnet | `5042002` | USDC | `Arc_Testnet` |
| Base Sepolia | `84532` | ETH | `Base_Sepolia` |
| Ethereum Sepolia | `11155111` | ETH | `Ethereum_Sepolia` |
| Arbitrum Sepolia | `421614` | ETH | `Arbitrum_Sepolia` |
| OP Sepolia | `11155420` | ETH | `Optimism_Sepolia` |
| Avalanche Fuji | `43113` | AVAX | `Avalanche_Fuji` |
| Polygon Amoy | `80002` | POL | `Polygon_Amoy_Testnet` |
| Unichain Sepolia | `1301` | UNI | `Unichain_Sepolia` |
| Linea Sepolia | `59141` | ETH | `Linea_Sepolia` |
| World Chain Sepolia | `4801` | ETH | `World_Chain_Sepolia` |
| Sonic Testnet | `14601` | S | `Sonic_Testnet` |
| Sei Testnet | `1328` | SEI | `Sei_Testnet` |
| Ink Sepolia | `763373` | ETH | `Ink_Testnet` |
| HyperEVM Testnet | `998` | HYPE | `HyperEVM_Testnet` |
| Monad Testnet | `10143` | MON | `Monad_Testnet` |
| Plume Testnet | `98867` | PLUME | `Plume_Testnet` |
| Plasma Testnet | `9746` | XPL | `Plasma_Testnet` |
| Codex Testnet | `812242` | ETH | `Codex_Testnet` |
| Cronos Testnet | `338` | tCRO | `Cronos_Testnet` |
| Edge Testnet | `33431` | ETH | `Edge_Testnet` |
| Injective Testnet | `1439` | INJ | `Injective_Testnet` |
| Morph Hoodi Testnet | `2910` | ETH | `Morph_Testnet` |
| Pharos Testnet | `688689` | PHAROS | `Pharos_Testnet` |
| XDC Apothem | `51` | TXDC | `XDC_Apothem` |
| X Layer Testnet | `1952` | OKB | `X_Layer_Testnet` |

The list comes from App Kit itself (`getSupportedChains("bridge", { chainType: "evm", isTestnet: true })`)
and is stored in [`src/chains.json`](src/chains.json) (mainnet: [`src/chains.mainnet.json`](src/chains.mainnet.json), rebuilt with `npm run gen:chains:mainnet`). Solana and Solana Devnet are out of scope because this UI uses an injected EVM wallet, while App Kit also lists them. Two overrides are used:

- **Arc Testnet** uses the RPC `https://rpc.testnet.arc.io` (fallbacks: thirdweb and dRPC) and the explorer `https://explorer.testnet.arc.io`.
- **Monad Testnet** uses the dRPC and thirdweb public RPCs, because the default RPC did not answer during testing.

`npm run check:chains` checks both files against the installed SDK. It confirms every RPC returns the right `eth_chainId` and every USDC contract reports 6 decimals.


### Mainnet

| Chain | Chain ID | Gas token | App Kit key |
|---|---|---|---|
| Arc | `5042` | USDC | `Arc` |
| Base | `8453` | ETH | `Base` |
| Ethereum | `1` | ETH | `Ethereum` |
| Arbitrum | `42161` | ETH | `Arbitrum` |
| Optimism | `10` | ETH | `Optimism` |
| Avalanche | `43114` | AVAX | `Avalanche` |
| Polygon | `137` | POL | `Polygon` |
| Unichain | `130` | UNI | `Unichain` |
| Linea | `59144` | ETH | `Linea` |
| World Chain | `480` | ETH | `World_Chain` |
| Sonic | `146` | S | `Sonic` |
| Sei | `1329` | SEI | `Sei` |
| Ink | `57073` | ETH | `Ink` |
| HyperEVM | `999` | HYPE | `HyperEVM` |
| Monad | `143` | MON | `Monad` |
| Plume | `98866` | PLUME | `Plume` |
| Plasma | `9745` | XPL | `Plasma` |
| Codex Mainnet | `81224` | ETH | `Codex` |
| Cronos | `25` | CRO | `Cronos` |
| Edge | `3343` | ETH | `Edge` |
| Injective | `1776` | INJ | `Injective` |
| Morph | `2818` | ETH | `Morph` |
| Pharos | `1672` | PHAROS | `Pharos` |
| XDC | `50` | XDC | `XDC` |
| X Layer | `196` | OKB | `X_Layer` |

## Getting started

You need [Node.js](https://nodejs.org/) v20.19+ or v22.12+ (required by Vite 8) and a browser wallet such as MetaMask.

```bash
npm ci
npm run dev
```

Then open the `localhost` link that is printed.

## Scripts

- `npm run dev`: start the development server.
- `npm run build`: build the site into `dist/`.
- `npm run preview`: serve the built site.
- `npm run typecheck`: check the TypeScript code.
- `npm run gen:chains:mainnet`: rebuild `src/chains.mainnet.json` from App Kit.
- `npm run check:data`: offline checks of both chain lists and the English/Turkish texts.
- `npm run smoke:ui`: browser smoke test against `vite preview` (no wallet, no network).
- `npm run check:chains`: compare `src/chains.json` and `src/chains.mainnet.json` with App Kit and test every RPC and USDC contract.
- `npm run proof`: ask App Kit for bridge fee estimates on several routes. It only reads data, so no funds are needed.
  - Pick routes yourself: `npm run proof -- Base_Sepolia:Arc_Testnet Arc_Testnet:Polygon_Amoy_Testnet`
  - Every route from one chain: `npm run proof -- --all-from Arc_Testnet`
  - By default a random throwaway key is used. To use your own test wallet, copy `.env.example` to `.env` and set `PROOF_PRIVATE_KEY`. Never use a key that holds real funds.
- `npm run verify:ui -- [url] [screenshot-dir]`: a headless Chrome test with a fake wallet (run `npm run build && npm run preview -- --port 4173` first). It checks the pickers, swap, amount validation, network switch/add requests, wallet-rejection handling, both languages (no missing keys or leftover English in Turkish, no overflow at 1280px and 390px) and that every chain logo loads, and saves desktop and mobile screenshots.

## Project structure

- `index.html`: page structure.
- `src/main.ts`: wallet connection, network switching, balances, validation and the App Kit bridge flow.
- `src/chains.json`: chain data (IDs, RPCs, explorers, gas tokens, USDC addresses).
- `src/style.css`: design system, themes and animations.
- `src/i18n.ts` and `src/locales/`: English and Turkish strings (both files must keep the same keys).
- `.github/`: CI (typecheck and build), a weekly chain check and Dependabot configuration.
- `PRIVACY.md`, `TERMS.md`, `RISK.md`, `SECURITY.md`, `CHANGELOG.md`: policies and release notes.
- `scripts/`: chain check, fee proof and UI test scripts.
  
## Development

```bash
npm install
npm run dev          # local dev server
npm run typecheck    # TypeScript check
npm run build        # production build into dist/
npm run check:chains # compare both chain lists with Circle App Kit and the live RPCs
```

Node 20.19+ or 22.12+ is required (`.nvmrc` pins 22). CI runs the typecheck and the build on every push and pull request.

## Disclaimer

Testnet is the default: its tokens have no real value, and you should never send mainnet funds to a testnet address. **Mainnet moves real USDC** and transfers cannot be undone. Rail is not audited and charges no fee, but Circle's fast transfer can take a small fee. Not financial advice. Not affiliated with Circle.

## Policies

- [Privacy Policy](./PRIVACY.md): what the app stores and which services it talks to.
- [Terms of Use](./TERMS.md): what Rail is, and what it is not.
- [Risks](./RISK.md): mainnet funds, delays, interrupted transfers, network changes and the experimental contract.
- [Security](./SECURITY.md): how Rail is built and how to report a vulnerability privately.

## Contact

E-mail: [railbridge.arc@gmail.com](mailto:railbridge.arc@gmail.com). Bug reports and questions: [GitHub issues](https://github.com/slippage7/rail-bridge-arc/issues). Security problems: use a [private security advisory](https://github.com/slippage7/rail-bridge-arc/security/advisories/new), not a public issue.

## License

MIT License, see [LICENSE](LICENSE).
