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
    port: 3000,
  },
});
