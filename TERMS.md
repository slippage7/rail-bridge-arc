# Terms of Use

Last updated: December 22, 2026

By using Rail Bridge ("Rail": the website at <https://www.railbridge.online> and the open-source code in this repository) you agree to these terms.

## 1. What Rail is

Rail is an independent, open-source interface for moving USDC between EVM chains using Circle's Cross-Chain Transfer Protocol (CCTP) and Circle's App Kit. It works on **testnets** and on **mainnet**. It is released under the [MIT License](./LICENSE).

## 2. Testnet and mainnet

- **Testnet** is the default. Tokens on test networks have no real value and cannot be sold. Never send mainnet funds to a testnet address.
- **Mainnet** moves **real USDC with real value**. You choose it yourself with the "Mainnet" switch (or the `?network=mainnet` link), and Rail asks you to confirm a notice before each mainnet transfer. Blockchain transactions cannot be undone, and Rail cannot reverse, refund or recover a transfer.

## 3. No custody, no fee

Rail never holds your funds or your keys. Every transaction is signed in your own wallet and executed by smart contracts you interact with directly. Rail does not charge a fee. You pay network gas on the chains you use, and Circle's transfer service may take a fee from the amount you receive (for example for a fast transfer). Any such fee is set by Circle, not by Rail.

## 4. Not affiliated with Circle

Rail is built by an independent developer. It is not a Circle product and is not endorsed, sponsored or operated by Circle Internet Financial, LLC, Circle Technology Services, LLC or any chain or wallet named on the site. Circle, USDC, CCTP, Arc and other names and logos belong to their respective owners and are used only to identify the networks and products Rail works with.

## 5. Your responsibilities

You are responsible for your wallet, your keys and the transactions you sign. Check the amounts, the source chain and the destination chain before you confirm, especially on mainnet. You must follow the laws that apply to you (including sanctions, tax and financial rules) and the terms of the networks and services you use. Do not use Rail if it is not lawful for you to do so.

## 6. No warranty and limit of liability

Rail is provided "as is" and "as available", without any warranty, as stated in the [MIT License](./LICENSE). Rail's code has **not been independently audited**. Transfers can be delayed, fail or be lost because of the chains, RPC providers, Circle's services, your wallet or software bugs. See [RISK.md](./RISK.md). To the fullest extent permitted by law, the author is not liable for any loss or damage arising from the use of Rail, including loss of funds.

## 7. Not advice

Rail does not give financial, legal or tax advice.

## 8. Changes and contact

These terms can change. The latest version is always in this repository, with its date. For questions, write to <railbridge.arc@gmail.com> or open an issue at <https://github.com/slippage7/rail-bridge-arc/issues>. To report a security problem, see [SECURITY.md](./SECURITY.md).
