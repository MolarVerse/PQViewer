# Viewer guide

The canvas shows the structure; everything else opens from the header.

```{image} assets/screenshots/viewer-workspace-light.png
:class: only-light
:alt: SrTiO3 coordination polyhedra with the View panel listing representations, atoms and layers
```

```{image} assets/screenshots/viewer-workspace-dark.png
:class: only-dark
:alt: SrTiO3 coordination polyhedra with the View panel listing representations, atoms and layers, dark theme
```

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

**Fit**, **3D**, **XY**, **XZ**, and **YZ** sit above the canvas. The camera
and the selection stay put while frames change.

## Measure in order

Click the first atom, then Shift-click the next ones in order. Press **Plot**
to follow the value through the trajectory, or **Pin** to keep it.

| Ordered atoms | Measurement |
| --- | --- |
| 2 | Distance (Å) |
| 3 | Angle (°) |
| 4 | Dihedral (°) |

```{image} assets/screenshots/viewer-measurement-light.png
:class: only-light
:alt: Water with an ordered O–H selection, the live distance, and a three-frame plot
```

```{image} assets/screenshots/viewer-measurement-dark.png
:class: only-dark
:alt: Water with an ordered O–H selection, the live distance, and a three-frame plot, dark theme
```

The plot cursor follows the displayed frame; click a plot point to jump to
that frame. A box selection makes a group, not an ordered measurement.

<details>
<summary>Measure with the keyboard</summary>

With **Tools → Analyze** open, press `Shift+Tab` until the canvas has focus.
Use `↑` / `↓` to browse atoms, then `Enter` to add each one. `Enter` on a
selected atom removes it.

</details>

<details>
<summary>Periodic images</summary>

Periodic measurements use the exact minimum image by default; switch to
displayed images to measure a chosen replica. An atom in a periodic image is
labelled with its shift, for example `Zn2 (−c)`. The water example above has
its cell hidden.

</details>

<details>
<summary>What a selection shows</summary>

One selected atom shows its position and available charge, force, and
velocity. Groups show formula, centroid, extent, and unique-atom count.

The selection bar offers **Select** for element, molecule, residue,
connected-component, or distance-based groups, and **Track** for recent atom
paths. See [trajectory analysis](trajectory-analysis.md) for pair
distributions, coordination, and normalization.

</details>

## Change the display

**Tools → View** lists the representations and layers your file supports. A
greyed-out one says what it needs on hover, focus, or selection.

**Auto motifs** picks polyhedra for you: it checks the current frame for
isolated oxygen-centered metal tetrahedra first, then tetrahedral or
octahedral coordination. Structures without a match stay in ball-and-stick.

**Periodic cell** holds wrapping, centering, and repeats; **Rendering** sets
the interactive quality.

<details>
<summary>How Auto motifs decides</summary>

The count is per source cell; manual representations are unchanged. Auto uses
the supplied bond topology when available. It does not assign chemical bonds
or oxidation states.

</details>

<details>
<summary>How polyhedra are drawn</summary>

Coordination polyhedra depict visible bonding topology, using the nearest
distance shell when bonds are inferred. Planar shells become polygons;
transition-metal sites are preferred when several metal types are present.

With the cell visible, a shell crossing a periodic face continues on the
opposite face. This works for ZnN₄ tetrahedra in ZIF-8 as well as other
coordination geometries. Dense structures show up to 64 sampled centers per
cell.

Faces are evenly lit and translucent, with sharp front edges and faint back
edges, in both themes. This display is not a coordination-number analysis.

</details>

<details>
<summary>Wrapping, repeats and source coordinates</summary>

A single wrapped cell clips minimum-image bonds at its boundary. Repeats
retain bonds between neighboring displayed cells. Display operations preserve
source coordinates; **Search → Source coordinates** shows stored positions.
See [cell and wrapping conventions](data-and-conventions.md#centered-periodic-cells)
for centred, low-rank, and vacuum cells.

</details>

<details>
<summary>The two renderers</summary>

The interactive view uses bundled 3Dmol. During playback it moves the atoms
in place and does not rebuild the scene. If 3Dmol fails to start, the view
falls back to the publication renderer.
[Figure export](figures-and-recipes.md) uses a separate renderer.

</details>

## Edit the structure

Open **Tools → Edit** or press `E`. Edits stay in your browser until you
download them.

| Edit | Scope |
| --- | --- |
| Element identity | Whole structure |
| Cartesian coordinates | Displayed frame |
| Cell lengths/angles or 3 × 3 vectors | Cartesian positions stay fixed by default |
| **Keep fractional positions** | Scale atoms with the edited lattice |
| Periodic axes | Enable each axis separately |

**Download current frame** writes EXTXYZ with lattice and periodic-axis
information. Changes are local and reversible.

<details>
<summary>Add a cell to a molecule</summary>

For a molecule without a source cell, the editor suggests a centred
orthorhombic cell from its coordinate extent. Apply it explicitly to create a
cell.

</details>

<details>
<summary>Remove an atom from a copy</summary>

For a single structure, select an atom and choose **Edit atom → Remove from
copy**. **Save copy** downloads geometry without that atom.

In the Edit panel, **Delete** or **Backspace** removes the selected atom from
the copy. **Ctrl+Z** (Mac: **⌘Z**) or **Undo** restores it to the export. The
original view and file are unchanged. A periodic image is the same atom, not
a separate site.

Import the copy into a **new setup** in PQSetup; do not reuse the original
topology.

</details>

## Follow a trajectory

The timeline steps, plays and scrubs through the frames. Its menu holds
playback settings, bookmarks, a reference frame, supplied scalar plots,
displacement vectors, and supported pair-distribution analysis.

**Track** shows the current atom positions and up to 50 previous frames.

<details>
<summary>What is kept, and limits</summary>

Selections, pins, bookmarks, and references belong to the current workspace.
Opening another dataset resets them; reloading the browser also clears them.
Up to eight measurements, twelve bookmarks, and sixteen atom-image selections
can be tracked at once.

Measurement and scalar plots follow the current frame. Pair-distribution and
coordination plots aggregate frames; see
[trajectory analysis](trajectory-analysis.md).

</details>

## Switch between light and dark

PQViewer follows your system setting. Press the theme button at the right
end of the header actions (monitor, sun, or moon icon) to move to the next
of **System**, **Light**, **Dark**.

The choice is saved in this browser and shared with other PQ apps on the same
address. Exported figures (PNG, TIFF, and `pqviewer render`) and plot
downloads always use the light colors.

## Phones and narrow windows

The header shrinks to icons, and the logo stands without the name. Tap the
logo to list the open files.

```{image} assets/screenshots/phone-workspace-light.png
:class: only-light
:width: 280px
:alt: SrTiO3 on a phone, with the header reduced to icons and the camera buttons in one row
```

```{image} assets/screenshots/phone-workspace-dark.png
:class: only-dark
:width: 280px
:alt: SrTiO3 on a phone, with the header reduced to icons and the camera buttons in one row, dark theme
```

On narrow screens the inspector opens as a sheet; its arrow expands it. In
short landscape windows, the inspector sits beside the canvas.

## Search and shortcuts

Press `Cmd/Ctrl+K` or `/` to search. Type, use `↑` / `↓`, then `Enter`. A
settings result shows where it lives, opens the inspector and highlights
the control. Try
`atom color`, `edit lattice vectors`, or `transparent image`.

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
