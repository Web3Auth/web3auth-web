---
"@web3auth/no-modal": minor
---

Add a `gaslessTransfers` option to `accountAbstractionConfig` for automatic gasless ERC-20 transfers with MetaMask EIP-7702 smart accounts. The dashboard `smartAccounts.gaslessTransfers` value is used by default, and the constructor value overrides it. `init` throws an invalid-params error if `gaslessTransfers` is `true` and the smart account is not a MetaMask EIP-7702 account.
