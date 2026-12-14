import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv, type Plugin } from "vite";

// Real path, so a symlinked node_modules cannot load a second copy of three.js.
const THREE_CORE = realpathSync(
  fileURLToPath(new URL("./node_modules/three/build/three.core.js", import.meta.url)),
);

// Startup code only needs three.js math and geometry, which live in three.core.js.
// Only the fallback renderer needs the WebGL renderer, so it loads on demand.
// 3Dmol draws the first view, so let the browser fetch it with the page, not after the app runs.
function preloadDmol(base: string): Plugin {
  return {
    name: "pqviewer-preload-3dmol",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, context) {
        const chunk = Object.values(context.bundle ?? {}).find(
          (item) => item.type === "chunk" && item.name === "3dmol",
        );
        if (!chunk) return [];
        return [{
          tag: "link",
          attrs: { rel: "modulepreload", crossorigin: true, href: `${base}${chunk.fileName}` },
          injectTo: "head",
        }];
      },
    },
  };
}

// Start the first data requests from the page, while the app code is still downloading.
// The app takes each response once (src/startupData.ts) and fetches normally otherwise.
const STARTUP_DATA_SCRIPT = `(() => {
  const base = location.pathname.match(/^\\/run-app\\/viewer\\/\\d+\\//)?.[0].slice(0, -1) ?? "";
  const get = (path, accept) => fetch(base + path, { headers: { Accept: accept } });
  window.__pqviewerStartup = {
    manifest: get("/api/manifest", "application/json"),
    recipe: get("/api/initial-recipe", "application/json"),
    frame0: get("/api/frames/0", "application/octet-stream"),
  };
  for (const request of Object.values(window.__pqviewerStartup)) request.catch(() => undefined);
})();`;

function startupData(staticDemo: boolean): Plugin {
  return {
    name: "pqviewer-startup-data",
    apply: "build",
    transformIndexHtml() {
      if (staticDemo) return [];
      return [{ tag: "script", children: STARTUP_DATA_SCRIPT, injectTo: "head" }];
    },
  };
}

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
    plugins: [
      threeCoreForStartup(),
      preloadDmol(env.VITE_BASE_PATH || "/"),
      startupData(env.VITE_STATIC_DEMO === "true"),
    ],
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
