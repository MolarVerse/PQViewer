# PQViewer

`````{container} pq-hero
Look at a structure or trajectory in your browser, pick atoms, and follow a
distance or angle through the frames.

```{image} assets/screenshots/viewer-workspace-light.png
:class: only-light
:alt: SrTiO3 shown as coordination polyhedra, with the View panel open beside the canvas
```

```{image} assets/screenshots/viewer-workspace-dark.png
:class: only-dark
:alt: SrTiO3 shown as coordination polyhedra, with the View panel open beside the canvas, dark theme
```
`````

```bash
python -m pip install MolarVerse-PQViewer
pqviewer trajectory.xyz
```

Python 3.12 or newer and a browser with WebGL 2. No install:
[open the SrTiO3 demo](https://molarverse.github.io/PQViewer/viewer/).

```{container} pq-cards
- [**View and measure**](viewer-guide.md)
  Rotate, select atoms, change the display, edit a cell.
- [**Open your files**](getting-started.md)
  Trajectories, PQ inputs, run folders and companions.
- [**Plot a trajectory**](trajectory-analysis.md)
  Distances over frames, pair distribution, coordination.
- [**Save a figure**](figures-and-recipes.md)
  PNG or TIFF at print size, repeatable from a recipe.
```

Reference: [formats, units and cells](data-and-conventions.md) ·
[remote access](remote-access.md) · [Jupyter](jupyter.md) ·
[Python API](python-api.md) · [troubleshooting](troubleshooting.md)

PQViewer is in public beta; file and Python interfaces may change before 1.0.

```{toctree}
:hidden:
:maxdepth: 2
:caption: Contents

getting-started
data-and-conventions
viewer-guide
trajectory-analysis
figures-and-recipes
remote-access
jupyter
python-api
web-demo
troubleshooting
```
