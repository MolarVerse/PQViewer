import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { applyStoredTheme } from "@molarverse/pq-design";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter/latin-ext-400.css";
import "@fontsource/inter/latin-ext-500.css";
import "@fontsource/inter/latin-ext-600.css";
import "@fontsource/inter/latin-ext-700.css";
import "@fontsource/inter/greek-400.css";
import "@fontsource/inter/greek-500.css";
import "@fontsource/inter/greek-600.css";
import "@fontsource/inter/greek-700.css";
import App from "./App";
import { loadDmol } from "./renderers/ThreeDmolScene";
import "@molarverse/pq-design/tokens.css";
import "./styles.css";
import "./flat-mono.css";
import "@molarverse/pq-design/search-trigger.css";

applyStoredTheme();

// Fetch the 3D engine in parallel with the first data requests.
void loadDmol().catch(() => undefined);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import "@molarverse/pq-design/app-header.css";
