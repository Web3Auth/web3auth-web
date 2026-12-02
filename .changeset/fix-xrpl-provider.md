---
"@web3auth/no-modal": patch
---

Fix the XRPL provider. The RPC middleware no longer sets `request.id`, which `JRPCEngineV2` treats as read-only. The key derivation now passes exactly 16 bytes of entropy to `ripple-keypairs`, as version 3 requires. The derived XRPL keys and addresses do not change.
