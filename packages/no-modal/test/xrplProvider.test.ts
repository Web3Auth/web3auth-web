import { JRPCEngineV2, providerFromEngineV2 } from "@web3auth/auth";
import { describe, expect, it, vi } from "vite-plus/test";

import { CHAIN_NAMESPACES, type CustomChainConfig } from "../src/base";
import { getProviderHandlers } from "../src/providers/xrpl-provider/providers/privateKeyProviders/xrplWalletUtils";
import { createXRPLMiddleware, type IXrplProviderHandlers, RPC_METHODS } from "../src/providers/xrpl-provider/rpc/xrplRpcMiddlewares";

vi.mock("xrpl", async (importOriginal) => {
  const actual = await importOriginal<typeof import("xrpl")>();
  class MockClient {
    connect = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
  }
  return { ...actual, Client: MockClient };
});

const chainConfig = { chainNamespace: CHAIN_NAMESPACES.XRPL, chainId: "0x1", wsTarget: "wss://example.invalid" } as CustomChainConfig;

// Expected values were generated with ripple-keypairs@2.0.0, which used the first 16 bytes of the entropy.
const KNOWN_KEYS = [
  {
    privKey: "a1".repeat(32),
    publicKey: "03453907314AE46A0F9E10F4B9A85F12A5BF8FA99EE61BDDE77771FE6198F116FE",
    privateKey: "0027D924106B5851A1C08F8C9BB7EDD25D21E93EF86E0B780486015BFC500BA641",
    address: "r4iFbpJLqDTS1apMFbxMNz3anqYP4g6ct",
  },
  {
    privKey: "7f".repeat(32),
    publicKey: "02301CD20EDDE7768D8EE3BBC402A68D39961BC2FA413F7A44CFBDB260F73FD376",
    privateKey: "0097B28DBB2E8D309211C88B1AF4AB814BF1E76899298BBAFA7A8A0DD4EFCE1156",
    address: "rPZMFStS23VctxSdKEKvoSKcnaKivWVC4i",
  },
  {
    // short key, left-padded to 32 bytes before slicing
    privKey: "abc",
    publicKey: "0390A196799EE412284A5D80BF78C3E84CBB80E1437A0AECD9ADF94D7FEAAFA284",
    privateKey: "002512BBDFDBB77510883B7DCCBEF270B86DEAC8B64AC762873D75A1BEE6298665",
    address: "rGCkuB7PBr5tNy68tPEABEtcdno4hE6Y7f",
  },
];

describe("xrplWalletUtils key derivation", () => {
  it.each(KNOWN_KEYS)("derives the same keypair and address as before for $privKey", async ({ privKey, publicKey, privateKey, address }) => {
    const handlers = await getProviderHandlers({ privKey, chainConfig, keyExportEnabled: true });
    const req = { jsonrpc: "2.0", id: 1, method: "x" } as const;

    expect(await handlers.getKeyPair(req)).toEqual({ publicKey, privateKey });
    expect(await handlers.getPublicKey(req)).toBe(publicKey);
    expect(await handlers.getAccounts(req)).toEqual([address]);
  });

  it("derives the same keypair when only the discarded last 16 bytes differ", async () => {
    const a = await getProviderHandlers({ privKey: `${"a1".repeat(16)}${"00".repeat(16)}`, chainConfig, keyExportEnabled: true });
    const b = await getProviderHandlers({ privKey: `${"a1".repeat(16)}${"ff".repeat(16)}`, chainConfig, keyExportEnabled: true });
    const req = { jsonrpc: "2.0", id: 1, method: "x" } as const;

    expect(await a.getAccounts(req)).toEqual(await b.getAccounts(req));
  });
});

describe("createXRPLMiddleware", () => {
  const handlers: IXrplProviderHandlers = {
    getAccounts: vi.fn<IXrplProviderHandlers["getAccounts"]>().mockResolvedValue(["rTest"]),
    getKeyPair: vi.fn<IXrplProviderHandlers["getKeyPair"]>(),
    getPublicKey: vi.fn<IXrplProviderHandlers["getPublicKey"]>(),
    signTransaction: vi.fn<IXrplProviderHandlers["signTransaction"]>(),
    submitTransaction: vi.fn<IXrplProviderHandlers["submitTransaction"]>(),
    signMessage: vi.fn<IXrplProviderHandlers["signMessage"]>(),
  };

  it("handles a request without mutating its read-only id", async () => {
    const engine = JRPCEngineV2.create({ middleware: [createXRPLMiddleware(handlers)] });
    const provider = providerFromEngineV2(engine);

    await expect(provider.request({ method: RPC_METHODS.GET_ACCOUNTS })).resolves.toEqual(["rTest"]);
  });

  it("passes the original request id to the handler", async () => {
    const engine = JRPCEngineV2.create({ middleware: [createXRPLMiddleware(handlers)] });
    const request = { jsonrpc: "2.0", id: 42, method: RPC_METHODS.GET_ACCOUNTS } as const;

    await engine.handle(request);

    expect(handlers.getAccounts).toHaveBeenLastCalledWith(expect.objectContaining({ id: 42 }));
  });
});
