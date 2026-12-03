---
"@web3auth/modal": minor
"@web3auth/no-modal": minor
---

Turn the config 5 type checks back on. `IWeb3AuthState.currentChainId` is now `string | null`. `switchAccount` can resolve to `undefined`. Solana `signMessage`, `signTransaction`, and `signAndSendTransaction` can resolve to `undefined` when signing fails.
