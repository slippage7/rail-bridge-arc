# Changelog

All notable changes to Rail are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and Rail uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- The "Bridge complete" notification now shows the source and destination chain logos, and clicking it opens the mint transaction in the block explorer in a new tab.
- Continue an unfinished transfer. If a bridge stops (wallet prompt closed, network error), Rail keeps the transfer in this browser and shows **Continue Transfer** (after the burn step) or **Try Again** (before it), plus **Dismiss**. It also survives a page reload. Uses App Kit's `retryBridge`; a new transfer is blocked until a burned one is finished or dismissed.
- `robots.txt`, `sitemap.xml` and basic security headers (`vercel.json`: nosniff, referrer policy, no framing, restricted browser features).
- A footer line saying that automated tests and CodeQL scanning run on every change, linking to SECURITY.md.
- Stronger automated checks. CI now also runs offline data checks (`npm run check:data`), a browser smoke test (`npm run smoke:ui`) and a dependency audit that fails on critical advisories. A CodeQL code-scanning workflow runs on every push, every pull request and weekly. All workflows use read-only permissions.

### Changed
- Activity list: time and View button now sit in fixed columns (also for entries without a transaction link, like the Circle attestation), compact View buttons, and a slim themed scrollbar instead of the default white one.
- Contact e-mail is now sezer@railbridge.online (matches the site domain).
- Base logo updated to the current brand mark; Arc mainnet links now use arc.etherscan.io.
- New, calmer emblem: white bridge shapes on a deep blue tile with a soft shadow. A gentle glow pulses around the shapes and a light travels along the cable and deck (turned off with `prefers-reduced-motion`). Applies to the header, favicon, Apple touch icon, README banner and social preview.

### Changed
- One type scale across the interface (13/14/16 px for text instead of eight near-identical sizes). Headings use Title Case; labels and body text use sentence case.

### Changed
- The mainnet notice is now compact and uses one consistent type size.
- Footer: consistent capitalization and text sizes, and the text now mentions testnet and mainnet.
- "Rail Bridge" wordmark: both words now share one baseline and similar weight.

### Removed
- The unused, unaudited `RailReceipts` experiment contract (`contracts/RailReceipts.sol`) and its documentation. The app never called it. The old testnet deployment stays on-chain but is no longer part of the project.

### Fixed
- The weekly chain check no longer fails when a single public RPC is slow or blocks `eth_call` (it was failing on World Chain Sepolia). It retries, tries every RPC, and fails only on definite mistakes (wrong chain id, wrong decimals, SDK mismatch); RPC outages are printed as warnings.

## [1.1.0]

### Added
- **Mainnet support.** A Testnet | Mainnet switch in the bridge card (the choice is kept in the page address, `?network=mainnet`). Testnet stays the default. Mainnet lists the 25 chains that Circle's App Kit can bridge (Arc, Base, Ethereum, Arbitrum, Optimism and more) and keeps a separate remembered route.
- Mainnet safeguards: a notice about real funds, and the bridge button stays disabled until you tick a confirmation, again for every transfer. The received amount is shown as "Up to ..." because Circle's fast transfer can take a small fee.
- `src/chains.mainnet.json` and `npm run gen:chains:mainnet` to rebuild it from App Kit; `npm run check:chains` now checks both networks.

### Added
- `PRIVACY.md`, `TERMS.md` and `RISK.md`, plus a more detailed `SECURITY.md`.
- Footer links to the privacy policy, terms, risks, security policy, changelog and contact (e-mail), in English and Turkish.
- README badges and links to the live site and to the policy documents.
- New Rail emblem: a suspension bridge between two towers, with a glow and a light pulse that travels along the cable. It is animated in the site header and in the README banner (`prefers-reduced-motion` turns the animation off). Also used for the favicon, Apple touch icon, README banner and social preview image (`og.png`) with Open Graph and Twitter card tags. Standalone files: `public/logo-mark.svg` and `public/logo-mark-animated.svg`.
- Contact e-mail address (railbridge.arc@gmail.com).

### Changed
- Clicking the logo no longer drops you back to testnet; the network only changes with the Testnet | Mainnet switch.
- `TERMS.md`, `RISK.md`, `PRIVACY.md`, `SECURITY.md`, the README and the page title now describe both testnet and mainnet.
- Bigger logo and a new "Rail Bridge" wordmark in the header, footer and README banner. The "Testnet" label is now a small tag under the name instead of a pill next to it.
- On narrow phones the language switch is a single button and the wallet button shows only its icon, so the larger header fits.
- The footer "Contact" link now opens an e-mail to the contact address.
- The "Source code" link and the package name now use the repository's current name, `rail-bridge-arc` (they still said `arc-base-bridge`).

## [1.0.0]

First public version.

### Added
- USDC bridge between 25 EVM testnets with Circle CCTP and the Circle App Kit: native USDC, no wrapped tokens, no liquidity pools.
- Chain picker with search (name, chain ID, gas token), self-hosted chain logos and a swap button.
- Wallet connection in the header with automatic network switching (and adding the chain when the wallet does not know it).
- USDC and gas balance display, with a warning when gas is missing.
- Amount validation (positive, at most 6 decimals, not above the balance).
- Step-by-step progress (approve, burn, attestation, mint) and an activity log linked to the block explorers.
- English and Turkish interface, dark and light themes, responsive layout.
- Scripts: `check:chains`, `proof` and `verify:ui`; CI (type check and build), a weekly chain check and Dependabot.
- Experimental `RailReceipts` contract on Arc Testnet (not used by the app).
