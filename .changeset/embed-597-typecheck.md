---
"@web3auth/modal": major
"@web3auth/no-modal": major
---

Turn the config 5 type checks back on. `IWeb3AuthState.currentChainId` is now `string | null`. `switchAccount` can resolve to `undefined`.
