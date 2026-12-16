# Get started

Install PQViewer, open a file, and measure a bond.

## Install

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install MolarVerse-PQViewer
```

You need Python 3.12 or newer and a browser with WebGL 2. The package
includes the interface; Node.js is only for frontend development.

## Open a trajectory

```bash
pqviewer trajectory.xyz
```

Your browser opens <http://127.0.0.1:8765>. Keep the terminal running;
`Ctrl+C` stops the server.

No file at hand? Try the three-frame water example:

```bash
curl -fsSLo water.xyz https://raw.githubusercontent.com/MolarVerse/PQViewer/main/examples/water.xyz
pqviewer water.xyz
```

<details>
<summary>Start options and terminal output</summary>

- With no path, `pqviewer` opens an empty workspace. Use **Open** or drag a
  file onto it.
- `--no-open` skips opening a browser; open the address yourself.
- `--log-level` defaults to `info` for data and analysis events. Use `debug`
  for request logs, or `warning` / `error` for less output.
- `pqviewer --help` lists the options; `pqviewer --version` prints the
  installed version.

After startup the terminal shows the browser address and the dataset size.
On a server or compute node, follow [Remote access](remote-access.md).

</details>

## Measure a bond

1. Drag to rotate; scroll or pinch to zoom. `R` fits the structure, `C`
   toggles the cell.
2. Click the first atom, then Shift-click the second.
3. Press **Plot** to follow the distance through the frames.

```{image} assets/screenshots/viewer-measurement-light.png
:class: only-light
:alt: Water with an oxygen and a hydrogen selected, the O–H distance, and its plot over three frames
```

```{image} assets/screenshots/viewer-measurement-dark.png
:class: only-dark
:alt: Water with an oxygen and a hydrogen selected, the O–H distance, and its plot over three frames, dark theme
```

The water example, with its cell hidden. The plot shows the minimum-image
O–H distance in ångströms. Three atoms give an angle, four a dihedral.

The [viewer guide](viewer-guide.md) covers selection, display, editing and
keys.

## Other sources

| Source | Command |
| --- | --- |
| PQ input | `pqviewer simulation.in` |
| One run or declared restart chain | `pqviewer path/to/run-directory` |
| Frames 100–999, every tenth frame | `pqviewer 'trajectory.xyz@100:1000:10'` |

Slices follow Python `start:stop:step`: zero-based, stop excluded. Quote
them in the shell.

Atom count and element order must stay the same in every frame; see
[source identity and periodic conventions](data-and-conventions.md).

## Companion data

Forces, velocities, charges and energies with the same file stem are found
automatically. Name other paths yourself:

```bash
pqviewer trajectory.xyz \
  --forces trajectory.force \
  --velocities trajectory.vel \
  --charges trajectory.chrg
```

<details>
<summary>Molecule, bond and energy files</summary>

| Companion | Flags |
| --- | --- |
| Molecule, residue, and bond information | `--moldescriptor moldescriptor.dat --topology topology` |
| Scalar trajectory properties | `--energy trajectory.en --info trajectory.info` |

`--info` requires `--energy`. A same-stem companion is used only when exactly
one candidate exists. Companion arrays must share the trajectory's frame
order and atom order; see [alignment and units](data-and-conventions.md).

</details>

## Extras

| For | Install | Guide |
| --- | --- | --- |
| ASE formats or Python `Atoms` | `python -m pip install 'MolarVerse-PQViewer[ase]'` | [Data sources](data-and-conventions.md) |
| Jupyter output cell | `python -m pip install 'MolarVerse-PQViewer[jupyter]'` | [Jupyter](jupyter.md) |
| Headless figures | `python -m pip install 'MolarVerse-PQViewer[render]'`, then `python -m playwright install chromium` | [Figures and recipes](figures-and-recipes.md) |

Browser and rendering checks use Chromium. Other WebGL 2 browsers are not
covered by them.
