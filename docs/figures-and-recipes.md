# Figures and recipes

Save the view as a figure at print size, and keep a recipe to render it
again later.

```{image} assets/screenshots/viewer-export-light.png
:class: only-light
:alt: Export panel with size presets, width, height and DPI, PNG or TIFF, background, camera and annotation choices
```

```{image} assets/screenshots/viewer-export-dark.png
:class: only-dark
:alt: Export panel with size presets, width, height and DPI, PNG or TIFF, background, camera and annotation choices, dark theme
```

## Quick figure

Press `Cmd/Ctrl+Shift+S`. You get the current view as a 2400 × 1800 px,
300 DPI PNG on a white background.

<details>
<summary>What the export uses</summary>

The current orientation, a fitted camera, sRGB output, and cell-clipped
periodic geometry. Repeated-cell views retain continuity between displayed
neighbors. Detail and supersampling adapt to output size and graphics
support.

</details>

## Export panel

Press **Export** to set the figure up first.

| Setting | Choices |
| --- | --- |
| Size | Landscape, square, and wide presets, or exact width and height |
| DPI | Metadata only; it does not add pixels |
| File | PNG or TIFF; white or transparent background |
| Camera | Orthographic or perspective |
| Annotations | Labels for selected atoms, an element legend, an orthographic scale bar |

Set the pixel size for the final journal or slide layout, then the matching
DPI.

<details>
<summary>Size limits and plot formats</summary>

Width and height take 1–8,192 px each, up to 12 megapixels in total and
within the device's WebGL limits.

PNG and TIFF are the molecular figure formats. CSV, SVG, and vector PDF are
available for plots.

</details>

## Figure recipes

A recipe stores the view so you can open or render it again. Save it from
the Export panel with a `.pqfigure.json` or `.pqv.json` suffix, then:

```bash
pqviewer view.pqfigure.json
```

<details>
<summary>What a recipe holds</summary>

The source, frame identity and fingerprint, camera, selection, periodic
display, representation, vectors, annotations, and output settings.

Recipes contain source paths, not molecular coordinates, and are not
self-contained. Saved recipes normally record local paths. A relative path is
resolved from the recipe directory. Reopening checks that the source, frame
identity, and rendered frame content still match.

Recipes cannot be saved from a temporary browser upload or an in-memory ASE
object, because those sources have no reusable local path.

</details>

## Headless rendering

Install the rendering extra and Chromium once:

```bash
python -m pip install 'MolarVerse-PQViewer[render]'
python -m playwright install chromium
```

Render the saved view:

```bash
pqviewer render view.pqfigure.json -o figure.tiff
```

Override output settings without changing the recipe:

```bash
pqviewer render view.pqfigure.json \
  -o figure.png \
  --width 3000 \
  --height 2000 \
  --dpi 300 \
  --transparent
```

The output suffix must be `.png`, `.tif`, or `.tiff`. If `--format` is
supplied, it must agree with the suffix.

<details>
<summary>Reproducibility and surfaces</summary>

Figure and headless export use a separate renderer at the requested output
size. A validated recipe restores view settings and matching source data;
graphics drivers, Chromium versions, and operating systems can still produce
pixel differences.

Interactive molecular surfaces are unavailable in figure export; choose
another representation before exporting.

</details>

## Examples

```{figure} assets/renders/acof-framework.png
:alt: ACOF framework viewed in a triclinic cell
:width: 85%

ACOF exported from PQViewer. Figures are always light, whatever the theme.
See
[periodic conventions](data-and-conventions.md#centered-periodic-cells) for
the difference between centred wrapping and shortest-image geometry.
```

ACOF comes from PQAnalysis; SrTiO3 and water are synthetic fixtures. See
[example provenance](https://github.com/MolarVerse/PQViewer/blob/main/examples/README.md).
Recipes and their coordinate files are in
[docs/assets](https://github.com/MolarVerse/PQViewer/tree/main/docs/assets).
