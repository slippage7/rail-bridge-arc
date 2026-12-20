# Risks

Last updated: December 20, 2026

Rail is a testnet tool, so the funds at stake have no real value. Still, it helps to know what can go wrong.

## Transfers

- **Delays.** A CCTP transfer has four steps: approve, burn on the source chain, wait for Circle's attestation, and mint on the destination chain. It usually takes about 1–3 minutes. From some chains, such as Ethereum Sepolia, it can take up to about 20 minutes while Circle waits for confirmations.
- **Keep the tab open.** Rail does not currently resume an interrupted transfer after you close or reload the page. If that happens after the burn step, the USDC has been burned on the source chain and not yet minted on the destination chain. Check the burn transaction in the block explorer and see Circle's CCTP documentation (<https://developers.circle.com/cctp>) for how to complete the mint.
- **Failed steps.** Rail retries a failed step once automatically, but never when you rejected the request in your wallet. Some failures need you to try again.
- **Gas on both chains.** You need gas on the source chain (approve and burn) and on the destination chain (mint). Without it the transfer stops half way. On Arc Testnet, gas is paid in USDC.
- **Wrong address or chain.** USDC arrives at the same address on the destination chain. Check that you picked the right chains before you confirm.

## Networks and services

- **Testnets can change.** Test networks can be reset, paused, renamed or shut down, and their USDC contracts and RPC endpoints can change. Rail checks its chain list against Circle's App Kit every week, but it can still be out of date.
- **Third-party services.** Rail depends on public RPC endpoints, block explorers, your wallet and Circle's services. If one of them is down or slow, a transfer can be slow or fail.
- **Faucets and limits.** Testnet USDC and gas come from faucets that can run out or limit how much you can request.

## Software

- **No audit.** Rail's code has not been independently audited. It uses Circle's official App Kit for bridging, and it does not add its own bridge contracts.
- **Experimental contract.** `contracts/RailReceipts.sol` is an experimental contract on Arc Testnet that can store a bridge receipt. It is not used by the app, it is not audited, and anyone can write any data to it. Do not treat its records as proof of anything.
- **Open source.** The code is public and licensed under the MIT License. You use it at your own risk.

## Not financial advice

Rail does not give financial, legal or tax advice. Never use it with funds you cannot afford to lose, and never send mainnet funds to a testnet address.

Questions: <railbridge.arc@gmail.com>.

See also: [Terms of Use](./TERMS.md), [Privacy Policy](./PRIVACY.md), [Security](./SECURITY.md).
