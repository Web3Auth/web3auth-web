---
"@web3auth/modal": minor
"@web3auth/no-modal": minor
---

Publish the Vite+ build from dist/lib.esm and dist/lib.cjs. Type declarations now live at dist/lib.cjs/index.d.ts. The packages no longer declare an `@babel/runtime` peer. The packages now depend on `@web3auth/auth` 12 and `@toruslabs/base-controllers` 11, and `@web3auth/no-modal` depends on `@toruslabs/ethereum-controllers` 11. Published package engines accept Node 22 and npm 10. The `react` and `react-dom` peers accept React 18. `@solana/kit` 6.10, 7, and 8.6 are accepted.
