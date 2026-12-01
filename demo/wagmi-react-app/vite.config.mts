import { resolve } from "node:path";

import { reactLintPreset } from "@toruslabs/oxlint-config-react";
import { formatPreset } from "@toruslabs/torus-scripts/fmt";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ...formatPreset(),
    sortImports: false,
  },
  lint: reactLintPreset(),
  plugins: [react()],
  server: {
    // this ensures that the browser opens upon server start
    open: true,
    // this sets a default port to 3000
    port: 3000,
  },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      react: resolve("./node_modules/react"),
      "react-dom": resolve("./node_modules/react-dom"),
      "react/jsx-runtime": resolve("./node_modules/react/jsx-runtime"),
      "react/jsx-dev-runtime": resolve("./node_modules/react/jsx-dev-runtime"),
      wagmi: resolve("./node_modules/wagmi"),
      global: "globalThis",
    },
  },
});
