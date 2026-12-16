PQViewer screenshots

Browser captures, 2026-12-16, PQViewer 0.7.0 from PyPI with the ase extra.
Captured with Chromium 155 on Linux with GPU rendering (WebGL 2). Each view
exists as -light.png and -dark.png (theme set with the browser color scheme
and the 'pq-theme' key). Files are 256-color PNGs to keep them small.

viewer-workspace-*: pqviewer examples/strontium-titanate.extxyz, Tools open
  on the View tab, 1280 x 800.
viewer-export-*: same structure, Export open, 1280 x 800.
viewer-pair-analysis-*: same structure, Tools > Analyze > Pair distribution,
  From "All Ti atoms", To "All O atoms", 1280 x 800.
viewer-measurement-*: pqviewer examples/water.xyz, cell hidden (C), fitted
  (R), O1 then H2 selected, Plot open, 1280 x 800.
phone-workspace-*: strontium-titanate.extxyz, 390 x 844.

In the manual, give the light image the class only-light and the dark image
only-dark; the page then shows the one that matches its theme.

The figures in docs/assets/renders are exports, not screenshots. They stay
light.
