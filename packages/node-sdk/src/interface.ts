import type { TransactionSigner } from "@solana/signers";
import type { BUILD_ENV_TYPE } from "@web3auth/auth";
import type { CHAIN_NAMESPACES, ChainNamespaceType, CustomChainConfig, IBaseProvider, WEB3AUTH_NETWORK_TYPE } from "@web3auth/no-modal";
import type { WalletClient } from "viem";

export type PrivateKeyProvider = IBaseProvider<string>;

// Discriminated union for wallet results
export type WalletResult =
  | { chainNamespace: typeof CHAIN_NAMESPACES.SOLANA; provider: PrivateKeyProvider; signer: TransactionSigner }
  | { chainNamespace: typeof CHAIN_NAMESPACES.EIP155; provider: PrivateKeyProvider; signer: WalletClient }
  | { chainNamespace: typeof CHAIN_NAMESPACES.OTHER; provider: PrivateKeyProvider; signer: null };

export type LoginParams = {
  idToken: string;
  authConnectionId: string;
  userId?: string;
  userIdField?: string;
  isUserIdCaseSensitive?: boolean;
  groupedAuthConnectionId?: string;
};

export interface IWeb3Auth {
  currentChainId: string;
  currentChainNamespace: ChainNamespaceType;
  currentChain: CustomChainConfig;
  init(): Promise<void>;
  connect(loginParams: LoginParams): Promise<WalletResult>;
}

export interface Web3AuthOptions {
  /**
   * Client id for web3auth.
   * You can obtain your client id from the web3auth developer dashboard.
   * You can set any random string for this on localhost.
   */
  clientId: string;

  /**
   * Web3Auth Network to use for login
   * @defaultValue sapphire_mainnet
   */
  web3AuthNetwork?: WEB3AUTH_NETWORK_TYPE;

  /**
   * Build environment for fetching project configuration
   * @defaultValue production
   */
  authBuildEnv?: BUILD_ENV_TYPE;

  /**
   * multiple chain configurations,
   * only provided chains will be used
   */
  chains?: CustomChainConfig[];

  /**
   * default chain Id to use
   */
  defaultChainId?: string;

  /**
   * setting to true will enable logs
   *
   * @defaultValue false
   */
  enableLogging?: boolean;

  /**
   * setting this to true returns the same key as web sdk (i.e., plug n play key)
   * By default, this sdk returns SFAKey
   */
  usePnPKey?: boolean;

  /**
   * setting this to true will check the commitment of the shares
   *
   * @defaultValue true
   */
  checkCommitment?: boolean;

  /**
   * setting this to true will turn off all analytics
   *
   * @defaultValue false
   */
  disableAnalytics?: boolean;
}
