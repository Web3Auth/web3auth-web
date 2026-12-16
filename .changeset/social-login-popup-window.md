---
"@web3auth/modal": patch
"@web3auth/no-modal": patch
---

Social login in popup mode now opens the auth service `/popup-window` page first, which hands the login over to the provider. Needs an auth service version with the `/popup-window` page. The app page must keep `window.opener` for popups (no `Cross-Origin-Opener-Policy: same-origin`).
