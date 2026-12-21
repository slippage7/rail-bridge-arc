# Risks

Last updated: December 22, 2026

Rail works on testnets (default) and on mainnet. On testnets the funds at stake have no real value. **On mainnet they do**, so read this page first.

## Mainnet: real funds

- **Transfers cannot be undone.** Blockchain transactions are final. Rail cannot cancel, reverse or refund a transfer, and the author cannot recover lost funds.
- **No audit.** Rail's code has not been independently audited. It uses Circle's official App Kit and CCTP contracts and adds no bridge contracts of its own, but a bug in Rail's interface could still make you sign the wrong thing. Check every prompt in your wallet.
- **Start small.** Test a new route with a small amount first.
- **Fees.** Rail charges no fee. Circle's transfer service can take a fee from the amount you receive (for example for a fast transfer), and you pay network gas on both chains. The amount shown by Rail is an upper bound ("Up to ...").
- **Right chain, right address.** USDC arrives at the same address on the destination chain. Make sure you control that address on that chain, and that the chains and amount are the ones you meant.
- **Public RPC endpoints.** Rail reads balances through public RPC endpoints, which can be slow, rate-limited or wrong. Balances shown by Rail are a helper, not a guarantee.
- **Protocol and service risk.** CCTP, Circle's attestation service, the chains and your wallet can fail, be paused, be upgraded or be attacked. Circle's own terms and risks apply.
- **Scams.** Only use <https://www.railbridge.online>. Rail never asks for your seed phrase or private key.

## Transfers

- **Delays.** A CCTP transfer has four steps: approve, burn on the source chain, wait for Circle's attestation, and mint on the destination chain. It usually takes about 1–3 minutes. From some chains, such as Ethereum, it can take up to about 20 minutes while Circle waits for confirmations.
- **Keep the tab open.** Rail does not currently resume an interrupted transfer after you close or reload the page. If that happens after the burn step, the USDC has been burned on the source chain and not yet minted on the destination chain. Check the burn transaction in the block explorer and see Circle's CCTP documentation (<https://developers.circle.com/cctp>) for how to complete the mint.
- **Failed steps.** Rail retries a failed step once automatically, but never when you rejected the request in your wallet. Some failures need you to try again.
- **Gas on both chains.** You need gas on the source chain (approve and burn) and on the destination chain (mint). Without it the transfer stops half way. On Arc, gas is paid in USDC.

## Networks and services

- **Testnets can change.** Test networks can be reset, paused, renamed or shut down, and their USDC contracts and RPC endpoints can change.
- **Chain lists can be out of date.** Rail checks its chain lists against Circle's App Kit every week, but it can still be out of date.
- **Third-party services.** Rail depends on public RPC endpoints, block explorers, your wallet and Circle's services. If one of them is down or slow, a transfer can be slow or fail.
- **Faucets and limits.** Testnet USDC and gas come from faucets that can run out or limit how much you can request.

## Software

- **Experimental contract.** `contracts/RailReceipts.sol` is an experimental contract on Arc Testnet that can store a bridge receipt. It is not used by the app, it is not audited, and anyone can write any data to it. Do not treat its records as proof of anything.
- **Open source.** The code is public and licensed under the MIT License. You use it at your own risk.

## Not financial advice

Rail does not give financial, legal or tax advice. Never use it with funds you cannot afford to lose.

Questions: <railbridge.arc@gmail.com>.

See also: [Terms of Use](./TERMS.md), [Privacy Policy](./PRIVACY.md), [Security](./SECURITY.md).
