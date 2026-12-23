# Security

Rail works on testnets (the default) and on mainnet, where it moves real funds. This page explains how it is built and how to report a security problem.

## How Rail is built

- **Self-custody.** Rail never asks for a private key or seed phrase. Every transaction is signed in your own wallet, and Rail has no signing authority over it.
- **No backend.** Rail is a static site. It has no server, database or user accounts, and it stores no user data except a few small preference values in your browser (see [PRIVACY.md](./PRIVACY.md)).
- **No custom bridge contracts.** Bridging is done with Circle's official, open-source App Kit and CCTP contracts. Rail does not hold funds in any contract of its own.
- **No trackers.** There is no analytics and no third-party script. The font and chain logos are self-hosted.
- **Mainnet safeguards.** Testnet is the default; mainnet is an explicit choice. On mainnet Rail shows a notice about real funds, and the bridge button stays disabled until you confirm it, again for every transfer. The amount is shown as an upper bound because Circle's fast transfer can take a small fee.
- **Input checks.** Amounts are validated (positive, at most 6 decimals, not above your balance) and the source and destination chains are checked before a transfer starts.
- **Wallet requests.** Rail asks your wallet to switch to the source chain, or to add it with the right RPC, explorer and gas token if the wallet does not know it.
- **Chain data checks.** A weekly workflow (`npm run check:chains`) compares both chain lists (testnet and mainnet) with Circle's App Kit, confirms that every chain's RPC returns the right chain ID and that every USDC contract reports 6 decimals.
- **Dependencies.** Versions are pinned in `package-lock.json`, CI installs with `npm ci`, and Dependabot proposes updates weekly. CI runs the type check, offline data checks, a browser smoke test and the build on every push and pull request, plus a dependency audit that fails on critical advisories. CodeQL code scanning runs on every push, every pull request and weekly.
  - Known advisory: `npm audit` reports GHSA-848j-6mx2-7j84 for `elliptic`, which comes in through Circle App Kit's Ethereum helper packages. No patched version of `elliptic` exists yet, and no App Kit release avoids it. It is only present in the install tree: the built website does not contain it, and Rail never creates signatures (your wallet signs every transaction). We will upgrade as soon as a fix is published.
- **Scripts.** `npm run proof` only asks App Kit for fee estimates. Never put a key that holds real funds in `.env` (see `.env.example`).

## What Rail is not

- Rail's code has **not been independently audited**.
- Rail deploys no smart contracts of its own. It only calls Circle's official contracts through App Kit.

## Reporting a vulnerability

Please report problems privately, not in a public issue:

1. Open a private security advisory at <https://github.com/slippage7/rail-bridge-arc/security/advisories/new> (preferred), or e-mail <railbridge.arc@gmail.com> if you cannot use GitHub.
2. Include a description, the steps to reproduce it and the affected chain, browser or wallet if relevant.

Please allow reasonable time for a fix before any public disclosure. Reports about the testnets, Circle's services or wallets themselves should go to their own maintainers.

## Scope

In scope: the code in this repository and the site at <https://www.railbridge.online> (for example, XSS, wrong chain or contract data, unsafe wallet requests, leaking of secrets).

Out of scope: faucet limits, testnet outages, fees charged by Circle's services, issues in third-party services and social-engineering attacks.

See also: [Terms of Use](./TERMS.md), [Risks](./RISK.md), [Privacy Policy](./PRIVACY.md).
