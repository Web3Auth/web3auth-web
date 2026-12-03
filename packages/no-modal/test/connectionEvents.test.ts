import { post } from "@toruslabs/http-helpers";
import { BUILD_ENV } from "@web3auth/auth";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { recordConnectionEvent } from "../src/base/connectionEvents";

vi.mock("@toruslabs/http-helpers", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@toruslabs/http-helpers")>();
  return {
    ...actual,
    post: vi.fn<typeof post>(),
  };
});

describe("connection event helper", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("posts the connection event to Citadel", async () => {
    const payload = {
      web3AuthClientId: "test-client-id",
      connector: "metamask",
      connectionMode: "connect_only" as const,
      publicAddress: "0x1234567890abcdef1234567890abcdef12345678",
      web3AuthNetwork: "sapphire_devnet" as const,
      chainNamespace: "evm" as const,
    };

    await recordConnectionEvent(BUILD_ENV.DEVELOPMENT, payload);

    expect(post).toHaveBeenCalledWith("https://api-develop.web3auth.io/citadel-service/v1/auth/connection_events", payload);
  });
});
