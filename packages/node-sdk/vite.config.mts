import { readFileSync } from "node:fs";

import { nodeLintPreset } from "@toruslabs/oxlint-config-node";
import { formatPreset } from "@toruslabs/torus-scripts/fmt";
import { nodePreset } from "@toruslabs/torus-scripts/node";
import { defineConfig } from "vite-plus";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version: string };
const preset = nodePreset({
  entry: "src/index.ts",
});

export default defineConfig({
  fmt: formatPreset(),
  lint: nodeLintPreset(),
  pack: {
    ...preset.pack,
    define: {
      __WEB3AUTH_SDK_VERSION__: JSON.stringify(pkg.version),
    },
    format: {
      esm: { outDir: "dist/lib.esm" },
      cjs: { outDir: "dist/lib.cjs" },
    },
    hash: false,
    exports: false,
    outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
    sourcemap: true,
  },
});
