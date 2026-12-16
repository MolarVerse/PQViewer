# Web demo

The [hosted viewer](https://molarverse.github.io/PQViewer/viewer/) opens one
fixed SrTiO3 structure in your browser. Nothing to install, no Python server.

| Try | How |
| --- | --- |
| Inspect geometry | Rotate, zoom, select atoms, and inspect cell parameters |
| Show coordination polyhedra | Open **Search** (`Cmd/Ctrl+K` or `/`) and search for `Polyhedra` |
| Edit lattice vectors | Search for `edit lattice vectors` |
| Save the result | Download edited EXTXYZ or export a PNG/TIFF figure |

Edits stay in the browser and reset on reload.

<details>
<summary>What the demo cannot do</summary>

It does not upload a structure, open arbitrary local files, follow growing
trajectories, or join restart runs.

Polyhedra depict visible coordination geometry. Pair-distribution and
coordination curves require a local PQAnalysis process and are unavailable in
the static demo.

</details>

To use your own data, follow [Get started](getting-started.md). For cluster
data, use [Remote access](remote-access.md).
