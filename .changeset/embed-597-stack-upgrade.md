---
"@web3auth/modal": major
"@web3auth/no-modal": major
---

Require Node 24.22 and publish the Vite+ build from dist/lib.esm and dist/lib.cjs. Type declarations now live at dist/lib.cjs/index.d.ts. The packages no longer declare an `@babel/runtime` peer. The packages now depend on `@web3auth/auth` 12 and `@toruslabs/base-controllers` 11, and `@web3auth/no-modal` depends on `@toruslabs/ethereum-controllers` 11. The `react` and `react-dom` peers now need React 19 or later.
