import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv, type Plugin } from "vite";

// Real path, so a symlinked node_modules cannot load a second copy of three.js.
const THREE_CORE = realpathSync(
  fileURLToPath(new URL("./node_modules/three/build/three.core.js", import.meta.url)),
);

// Startup code only needs three.js math and geometry, which live in three.core.js.
// Only the fallback renderer needs the WebGL renderer, so it loads on demand.
function threeCoreForStartup(): Plugin {
  return {
    name: "pqviewer-three-core",
    enforce: "pre",
    resolveId(source, importer) {
      if (source !== "three" || !importer) return null;
      if (importer.includes("/MoleculeScene.") || importer.includes("node_modules/three/")) return null;
      return THREE_CORE;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [threeCoreForStartup()],
    base: env.VITE_BASE_PATH || "/",
    build: {
      outDir: env.PQVIEWER_OUT_DIR || "../pqviewer/static",
      emptyOutDir: true,
      chunkSizeWarningLimit: 520,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/3dmol")) return "3dmol";
            if (id.includes("node_modules/three/build/three.core")) return "three-core";
            if (id.includes("node_modules/three/")) return "three";
            if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "react";
          },
        },
      },
    },
    server: {
      host: "127.0.0.1",
      port: 5173,
      proxy: {
        "/api": "http://127.0.0.1:8765",
      },
    },
  };
});
