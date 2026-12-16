# Viewer guide

![SrTiO3 coordination polyhedra with View controls beside the molecular canvas](assets/screenshots/viewer-workspace.png)

## Find a control

| Control | Use |
| --- | --- |
| **Search** | Find atoms, settings, and commands |
| **Open** | Browse the launch folder, or upload a file from this device |
| **Tools** | Open the inspector with the **View**, **Edit**, and **Analyze** tabs |
| **Tools → View** | Representation, layers, atom size, and periodic display |
| **Tools → Edit** | Atom coordinates, elements, and cell |
| **Tools → Analyze** | Atom properties, measurements, and trajectory analysis |
| **Export** | Figure dimensions, format, and recipes |
| **Help** | Documentation link and keyboard shortcuts |
| Theme button | [Light or dark](#switch-between-light-and-dark) |

On narrow screens the inspector opens as a sheet; its arrow expands it.
In short landscape windows, the inspector sits beside the canvas. On phones
the header shows only the logo. Tap it to list the open files.

## Navigate and select

| Gesture | Action |
| --- | --- |
| Drag | Rotate |
| Secondary-drag or middle-drag | Pan |
| Scroll or pinch | Zoom |
| Click an atom | Select it and open its details |
| Shift-click an atom, or tap on a touch screen | Add it to the selection, or remove it |
| Shift-drag a box | Add a group of atoms |
| Click empty space | Clear selection |

**Fit**, **3D**, **XY**, **XZ**, and **YZ** sit above the canvas. Camera orientation
and selection stay stable while frames change. Box selection creates a group;
use an ordered selection for geometric measurements.

## Measure in order

1. Click the first atom.
2. Shift-click the next atoms in order. By keyboard: with **Tools → Analyze**
   open, press `Shift+Tab` to focus the molecular canvas, use `↑` / `↓` to
   browse atoms, then `Enter` to add each one. `Enter` on a selected atom
   removes it.
3. Choose **Plot** to follow the measurement through the trajectory, or **Pin**
   to keep it for recall.

| Ordered atoms | Measurement |
| --- | --- |
| 2 | Distance (Å) |
| 3 | Angle (°) |
| 4 | Dihedral (°) |

![Water with an ordered O–H selection, a live distance, and a three-frame measurement plot](assets/screenshots/viewer-measurement.png)

This synthetic water trajectory has the cell hidden. Periodic measurements use
the exact minimum image by default; switch to displayed images to measure a
chosen replica. An atom in a periodic image is labelled with its shift, for
example `Zn2 (−c)`. Plot cursors follow the displayed frame; clicking a plot point
returns to that frame. See [trajectory analysis](trajectory-analysis.md) for
pair distributions, coordination, and normalization.

One selected atom shows its position and available charge, force, and velocity.
Groups show formula, centroid, extent, and unique-atom count. The selection bar
offers **Select** for element, molecule, residue, connected-component, or
distance-based groups, and **Track** for recent atom paths.

## Change the display

**Tools → View → Auto motifs** checks the current frame for isolated oxygen-centered metal tetrahedra first, then tetrahedral or octahedral coordination. Unmatched structures stay in ball-and-stick. The count is per source cell; manual representations are unchanged. Auto uses the supplied bond topology when available. It does not assign chemical bonds or oxidation states.

**View** offers the representations and layers supported by the source.
Unavailable representations explain their requirements on hover, focus, or
selection. **Periodic cell** contains wrapping, centering, and repeats;
**Rendering** controls interactive quality.

Coordination polyhedra depict visible bonding topology, using the nearest
distance shell when bonds are inferred. Planar shells become polygons;
transition-metal sites are preferred when several metal types are present.
With the cell visible, a shell crossing a periodic face continues on the opposite
face. This works for ZnN₄ tetrahedra in ZIF-8 as well as other coordination
geometries. Dense structures show up to 64 sampled centers per cell. Faces are
evenly lit and translucent, with sharp front edges and faint back edges, in
both themes. This display is not a coordination-number analysis.

A single wrapped cell clips minimum-image bonds at its boundary.
Repeats retain bonds between neighboring displayed cells. Display operations
preserve source coordinates; **Search → Source coordinates** shows stored
positions. See [cell and wrapping conventions](data-and-conventions.md#centered-periodic-cells)
for centred, low-rank, and vacuum cells.

The interactive view uses bundled 3Dmol. During playback it moves the atoms in
place and does not rebuild the scene. If 3Dmol fails to start, the view falls
back to the publication renderer. [Figure export](figures-and-recipes.md) uses a
separate renderer.

## Edit the structure

Open **Tools → Edit** or press `E`.

| Edit | Scope |
| --- | --- |
| Element identity | Whole structure |
| Cartesian coordinates | Displayed frame |
| Cell lengths/angles or 3 × 3 vectors | Cartesian positions stay fixed by default |
| **Keep fractional positions** | Scale atoms with the edited lattice |
| Periodic axes | Enable each axis separately |

For a molecule without a source cell, the editor suggests a centred
orthorhombic cell from its coordinate extent. Apply it explicitly to create a
cell. Changes are local and reversible. **Download current frame** writes
EXTXYZ with lattice and periodic-axis information.

For a single structure, select an atom and choose **Edit atom → Remove from copy**. **Save copy** downloads geometry without that atom.
In the Edit panel, **Delete** or **Backspace** removes the selected atom from the copy.
**Ctrl+Z** (Mac: **⌘Z**) or **Undo** restores it to the export. The original view and file are
unchanged. A periodic image is the same atom, not a separate site. Import
the copy into a **new setup** in PQSetup; do not reuse the original topology.

## Follow a trajectory

The timeline provides stepping, playback, scrubbing, and the current frame.
Its menu holds playback settings, bookmarks, a reference frame, supplied scalar
plots, displacement vectors, and supported pair-distribution analysis.
**Track** displays the current atom positions and up to 50 previous frames.

Selections, pins, bookmarks, and references belong to the current workspace.
Opening another dataset resets them; reloading the browser also clears them.
Up to eight measurements, twelve bookmarks, and sixteen atom-image selections
can be tracked at once.

Measurement and scalar plots follow the current frame. Pair-distribution and
coordination plots aggregate frames; see [trajectory analysis](trajectory-analysis.md).

## Switch between light and dark

PQViewer follows your system setting. To choose a theme yourself, press the
theme button at the right end of the header actions (monitor, sun, or moon
icon). Each press moves to the next choice: **System**, **Light**, **Dark**.

The choice is saved in this browser and shared with other PQ apps on the same
address. Exported figures (PNG, TIFF, and `pqviewer render`) and plot
downloads always use the light colors.

## Search and shortcuts

Press `Cmd/Ctrl+K` or `/` to search. Type, use `↑` / `↓`, then `Enter`.
Settings results show their location, open the inspector, and highlight the
control. Try `atom color`, `edit lattice vectors`, or `transparent image`.

| Keys | Action |
| --- | --- |
| `←` / `→` | Previous / next frame |
| `Shift+←` / `Shift+→` | Back / forward ten frames |
| `Space` | Play / pause |
| `R` | Fit structure |
| `1` / `2` / `3` / `4` | 3D / XY / XZ / YZ |
| `E` / `V` | Edit / View |
| `C` | Toggle cell |
| `?` | Full shortcut sheet and optional Vim navigation |

For exports, see [Figures and recipes](figures-and-recipes.md).
