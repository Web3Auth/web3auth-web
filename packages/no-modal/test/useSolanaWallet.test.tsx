import type { Wallet, WalletAccount } from "@wallet-standard/base";
import { StandardEvents, type StandardEventsChangeProperties, type StandardEventsListeners } from "@wallet-standard/features";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vite-plus/test";

import { CHAIN_NAMESPACES, type Connection } from "../src/base";
import { Web3AuthInnerContext } from "../src/react/context/Web3AuthInnerContext";
import type { IWeb3AuthInnerContext } from "../src/react/interfaces";
import { useSolanaWallet } from "../src/react/solana/hooks/useSolanaWallet";

type ChangeListener = StandardEventsListeners["change"];

const createWallet = (initialAddresses: string[] = []) => {
  let accounts: WalletAccount[] = initialAddresses.map((address) => ({
    address,
    publicKey: new Uint8Array(),
    chains: [],
    features: [],
  }));
  const listeners = new Set<ChangeListener>();
  const wallet = {
    get accounts() {
      return accounts;
    },
    features: {
      [StandardEvents]: {
        version: "1.0.0" as const,
        on: (event: "change", listener: ChangeListener) => {
          if (event === "change") listeners.add(listener);
          return () => listeners.delete(listener);
        },
      },
    },
  };

  const setAccounts = (addresses: string[]) => {
    accounts = addresses.map((address) => ({
      address,
      publicKey: new Uint8Array(),
      chains: [],
      features: [],
    }));
    const properties: StandardEventsChangeProperties = { accounts };
    listeners.forEach((listener) => listener(properties));
  };

  return {
    wallet: wallet as unknown as Wallet,
    setAccounts,
  };
};

const renderWallet = async (chainNamespace: (typeof CHAIN_NAMESPACES)[keyof typeof CHAIN_NAMESPACES] | null, wallet: Wallet | null) => {
  const seen: { current: string[] | null } = { current: null };
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);

  function Probe() {
    const { accounts } = useSolanaWallet();
    seen.current = accounts;
    return null;
  }

  const context = {
    chainId: chainNamespace === CHAIN_NAMESPACES.SOLANA ? "0x65" : "0x1",
    chainNamespace,
    isInitialized: true,
    isInitializing: false,
    initError: null,
    isConnected: Boolean(wallet),
    isAuthorized: Boolean(wallet),
    isMFAEnabled: false,
    connection: wallet ? ({ solanaWallet: wallet, connectorName: "auth" } as Connection) : null,
    status: null,
    web3Auth: null,
    getPlugin: () => null,
    setIsMFAEnabled: () => {},
  } as IWeb3AuthInnerContext;

  await act(async () => {
    root.render(createElement(Web3AuthInnerContext.Provider, { value: context }, createElement(Probe)));
  });

  return {
    seen,
    root,
    container,
    rerender(nextNamespace: typeof chainNamespace) {
      context.chainNamespace = nextNamespace;
      return act(async () => {
        root.render(createElement(Web3AuthInnerContext.Provider, { value: { ...context } }, createElement(Probe)));
      });
    },
  };
};

describe("useSolanaWallet", () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
  });

  it("reads accounts that are already on the wallet", async () => {
    const { wallet } = createWallet(["already-there"]);
    const rendered = await renderWallet(CHAIN_NAMESPACES.SOLANA, wallet);
    root = rendered.root;
    container = rendered.container;

    expect(rendered.seen.current).toEqual(["already-there"]);
  });

  it("updates accounts when the wallet emits change", async () => {
    const { wallet, setAccounts } = createWallet();
    const rendered = await renderWallet(CHAIN_NAMESPACES.SOLANA, wallet);
    root = rendered.root;
    container = rendered.container;

    expect(rendered.seen.current).toBeNull();

    await act(async () => {
      setAccounts(["HJBGzeAccount"]);
    });

    expect(rendered.seen.current).toEqual(["HJBGzeAccount"]);
  });

  it("clears accounts when the chain is not Solana", async () => {
    const { wallet } = createWallet(["already-there"]);
    const rendered = await renderWallet(CHAIN_NAMESPACES.SOLANA, wallet);
    root = rendered.root;
    container = rendered.container;

    await rendered.rerender(CHAIN_NAMESPACES.EIP155);

    expect(rendered.seen.current).toBeNull();
  });
});
