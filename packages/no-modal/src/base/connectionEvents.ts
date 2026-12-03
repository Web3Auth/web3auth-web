import { post } from "@toruslabs/http-helpers";
import { type BUILD_ENV_TYPE } from "@web3auth/auth";

import { type WEB3AUTH_NETWORK_TYPE } from "./connector";
import { citadelServerUrl } from "./utils";

export type ConnectionEventChainNamespace = "evm" | "solana" | "other";

export type ConnectionEventRequest = {
  web3AuthClientId: string;
  connector: string;
  connectionMode: "connect_only";
  publicAddress: string;
  web3AuthNetwork: WEB3AUTH_NETWORK_TYPE;
  chainNamespace: ConnectionEventChainNamespace;
};

export async function recordConnectionEvent(authBuildEnv: BUILD_ENV_TYPE, payload: ConnectionEventRequest): Promise<void> {
  await post<void>(`${citadelServerUrl(authBuildEnv)}/v1/auth/connection_events`, payload);
}
