# @web3auth/modal

## 11.5.1

### Patch Changes

- 5f3cd66: Update React `useSolanaWallet` accounts when the Solana wallet emits a change event. The address stays empty until that event when the wallet loads accounts after the first render.
- Updated dependencies [5f3cd66]
  - @web3auth/no-modal@11.5.1

## 11.5.0

### Minor Changes

- f100c97: Publish the Vite+ build from dist/lib.esm and dist/lib.cjs. Type declarations now live at dist/lib.cjs/index.d.ts. The packages no longer declare an `@babel/runtime` peer. The packages now depend on `@web3auth/auth` 12 and `@toruslabs/base-controllers` 11, and `@web3auth/no-modal` depends on `@toruslabs/ethereum-controllers` 11. Published package engines accept Node 22 and npm 10. The `react` and `react-dom` peers accept React 18. `@solana/kit` 6.10, 7, and 8.6 are accepted.
- b217323: Turn the config 5 type checks back on. `IWeb3AuthState.currentChainId` is now `string | null`. `switchAccount` can resolve to `undefined`. Solana `signMessage`, `signTransaction`, and `signAndSendTransaction` can resolve to `undefined` when signing fails.

### Patch Changes

- 05a89c7: Update `@web3auth/auth`, `@web3auth/ws-embed`, and the Torus controller packages to the latest versions.
- b0016df: Remove the `unpkg` and `jsdelivr` fields. The ESM build keeps its dependencies external, so it is not a CDN script.
- 964e6e0: Accept Node 22 and npm 10 in the published package engines. Accept React 18 as a peer again. Accept `@solana/kit` 6.10, 7, and 8.6.
- 407ffd1: Replace the `deepmerge` dependency with `@fastify/deepmerge`. Config merge results do not change.
- Updated dependencies [05a89c7]
- Updated dependencies [a8631f6]
- Updated dependencies [b0016df]
- Updated dependencies [f100c97]
- Updated dependencies [b217323]
- Updated dependencies [f3d9233]
- Updated dependencies [964e6e0]
- Updated dependencies [407ffd1]
- Updated dependencies [0dd8fa9]
  - @web3auth/no-modal@11.5.0
