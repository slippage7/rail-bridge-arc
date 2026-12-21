# Privacy Policy

Last updated: December 22, 2026

Rail is a static, open-source web app. It has no accounts, no database and no backend of its own. This page lists what the app does with data, and what it does not.

## What Rail does not do

- It does not ask for your name, e-mail, government ID, address or payment details.
- It never asks for, receives or stores a seed phrase or private key. Every transaction is signed inside your own wallet.
- It has no analytics, advertising scripts or trackers.
- It does not set cookies.
- It does not load third-party fonts or images. The font and the chain logos are served from Rail itself.

## What Rail uses

- **Wallet address and balances.** When you connect a wallet, Rail reads your address, the connected network and your USDC and gas balances from public blockchain RPC endpoints. This is public blockchain data and Rail does not store it on any server.
- **Bridge transfers.** Transfers are made with Circle's open-source App Kit and the Cross-Chain Transfer Protocol (CCTP). Your browser talks directly to the chains' RPC endpoints and to Circle's services (for example, to fetch the attestation). Your wallet address and the transaction details are visible to them and on the public blockchains. Circle's own terms and privacy policy apply to those services.
- **Browser storage.** Rail saves a few small values in your browser's `localStorage` so the app remembers your choices: the last route you picked on each network (`rail:route` for testnet, `rail:route:mainnet` for mainnet), whether you were connected (`rail:connected`), the theme (`rail:theme`) and the language (`rail:lang`). The network you are on (testnet or mainnet) is kept in the page address (`?network=mainnet`), not in storage. They never leave your device. You can remove them at any time by clearing the site data in your browser.
- **Transaction list.** The "Activity" list shows the transactions of the current session only. It is kept in the page and disappears when you close or reload it.

## Third parties

- **RPC providers and block explorers.** Rail connects to public RPC endpoints (for example Arc's own RPC, thirdweb and dRPC) and links out to block explorers. These providers can see your IP address and the requests your browser makes, as with any website.
- **Hosting.** The site is served by a hosting provider that may keep standard server logs (such as IP address and request time). Rail does not have a way to link those logs to your wallet.
- **Your wallet.** Your wallet software has its own privacy policy.

## Your choices

You can use Rail without connecting a wallet (you will only see the form). You can disconnect at any time with the button in the header, and clear stored values through your browser settings.

## Changes and contact

If this policy changes, the new version will be published in this repository with a new date. For questions, write to <railbridge.arc@gmail.com> or open an issue at <https://github.com/slippage7/rail-bridge-arc/issues>.
