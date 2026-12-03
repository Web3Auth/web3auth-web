---
"@web3auth/modal": patch
"@web3auth/no-modal": patch
---

Remove the `unpkg` and `jsdelivr` fields. The ESM build keeps its dependencies external, so it is not a CDN script.
