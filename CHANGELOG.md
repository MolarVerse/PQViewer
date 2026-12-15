# Changelog

PQViewer follows [Semantic Versioning](https://semver.org/). This file records
user-visible changes.

## [Unreleased]

- Screen readers name the periodic image while you browse atoms with the arrow keys, for example "Zn2 (−c)", matching the selection label.
- Minimum-image distances, angles and dihedrals show values again when atoms are close to half a cell apart, for example Zn1 to Zn2 (−c) in the ZIF-8 example; the plot showed "No valid data" before (#151).
- The 3D view no longer skips a redraw after the scene changes (the browser console showed "no buffer is bound to enabled attribute").

- New blue-gray dark theme, shared by all PQ apps. Selected buttons are soft gray in light mode.

- Polyhedra have evenly lit faces and sharp edges in both themes; back edges show faintly through the glass.

- Phones: the header shows only the logo (it still opens the file list), and the canvas hint names touch gestures.

- Dark mode: selected buttons use near-white text on the highlight, and polyhedra faces no longer turn nearly black.

- Dark mode is easier to read: measurement plots use brighter lines and show their grid again (it was missing in light mode too), the cell box and polyhedra are clearer, and selected buttons use a calmer color.

## [0.6.0] - 2026-12-15

### Dark mode

- PQViewer follows your system setting. The sun/moon button in the header picks System, Light or Dark. Exported figures always stay light.
- The accent color now matches the other PQ apps.

### Much smoother playback

Measured on a phone-speed CPU.

- Frames move the atoms in place with 3Dmol 3.0 instead of rebuilding the scene, and per-atom data is reused (24,000 atoms: 281 → 30 ms per frame; 3,000 atoms: 37 → 8 ms).
- Each frame updates the scene once, and close contacts are found with a grid (1,500 water atoms: 19 → 59 frames in 5 s).
- The view no longer redraws twice, re-detects water or re-fits the camera on every frame (276 atoms: 11 → 31 frames in 5 s).
- Phones stay cool when PQViewer is idle.

### Faster loading on slow links

- Responses are compressed (about 3× less data) and the browser keeps the app's files between visits.
- The first view appears sooner: less code at startup, and the data and 3D engine load in parallel (1 Mbit/s: 6.6 → 5.2 s; 4G: 1.7 → 1.5 s).
- Requests after a pause no longer wait an extra round trip: idle connections stay open for 75 s.

### Code

- About 3,200 lines of unused code removed, and `App.tsx` is 2,700 lines shorter.

## [0.5.0] - 2026-12-04

- Use `--remote` at web startup for a private link or SSH instructions.

- Open View, Edit and Analyze from one Tools button on desktop and phone.

- Keep Search and Open separate on desktop, including at 1440 px.

- Add an opt-in Auto motifs view for isolated metal clusters and coordination shells.

- Show coordination shells across periodic cell faces, including all 12 zinc sites in ZIF-8. Shade each face so its tilt is visible.

- Remove one atom from a saved structure copy without changing the source.
- Clip periodic bonds at the two faces of a single wrapped cell.

## [0.4.0] - 2026-12-01

- Show compact status check symbols with optional details.

- Open live run output from PQSetup in the same browser.

## [0.3.0] - 2026-11-23

### Added

- Use the shared app header, Help and health checks.
- Watch a growing trajectory without leaving the frame being inspected.

### Added

- Browse run subfolders from Open without uploading server files, and see progress when uploading from your device

- Add first steps and a guide link to Help, with a separate keyboard shortcuts popup
- Choose a sampled RDF preview or a cancellable full calculation over every selected frame

- Choose source units, fs, ps, or ns for the timeline when the trajectory declares physical time
- Open PQ restart files as a single frame from the CLI or browser
- Inspect sampled distance and values in RDF and coordination plots using the pointer or keyboard
- Select annotated protein and monatomic ion groups from command search and explain which files support ribbons
- Show visible element colors in the View inspector, with an option to show them in the viewer

### Changed

- Hide metal–linker bonds by default; turn them on in View → Layers
- Show PQ atom velocities in Å/fs and include declared time units next to trajectory frames
- Start alkali halides and frameworks in an atom-based view and favor protein ribbons over solvent presets

### Fixed

- Make phone toolbar and inspector controls easier to tap.

- Fit the visible structure instead of the whole cell when water is hidden or isolated

- Explain how to recover when the 3D view cannot start instead of leaving a blank viewport

- Keep camera controls clear of the inspector and wrap formulas between elements
- Make small atoms easier to pick and show the measured value first
- Keep playback frames in order and show the displayed frame while the next frame loads

## [0.2.2] - 2026-11-17

### Changed

- Require PQAnalysis 1.9.0, so simulation time without timestep metadata is shown in steps instead of mislabelled as ps

### Fixed

- Reject energy and info files that report more QM atoms than the trajectory has, keeping the current dataset open

## [0.2.1] - 2026-10-06

### Changed

- Share terminal wordmarks, help, colors, and startup presentation through PQDesign
- Show source and dataset size after successful startup, with configurable lifecycle, upload, refresh, and RDF events
- Keep polling quiet at the default log level and preserve settings in reload workers
- Put real GUI figures and selection steps first in the manual, with scientific conventions and remote VPN access linked

### Fixed

- Stop normal startup with Ctrl+C without a KeyboardInterrupt traceback
- Keep browser opening and startup presentation after application startup succeeds
- Respect `--log-level error` for server warnings as well as application events
- Update the build-time source-map-js dependency to 1.2.2 for GHSA-68fv-2mgg-jv7q

## [0.2.0] - 2026-10-02

### Fixed

- Report occupied server ports as a clean CLI error in normal and reload modes
- Preserve continuous trajectory viewing across vacuum and periodic cell boundaries
- Encode completed cells for low-rank ASE periodic structures
- Recompute periodic image shifts from the float32 positions sent to the browser
- Preserve cell-editor keyboard focus when opening it through command search
- Reset the display when a new file is opened so crystal and MOF settings do not leak
- Choose the MOF preset for larger periodic frameworks that do not have coordination polyhedra
- Allow pair distribution and coordination on a single fully periodic frame
- Turn bonds on when switching to ball-and-stick, licorice, or lines
- Hide hydrogen, residue, and chain controls when they do not apply
- Color protein ribbons by secondary structure by default
- Jump to an atom from search by 1-based index or atom label
- Keep empty search suggestions on the current structure instead of trajectory bookmarks
- Hide duplicate View/Edit/Analyze tabs in the inspector on wide layouts
- Treat Export as a quiet header action until the figure sheet is open
- Show the Bonds switch as off when the current representation does not use bonds
- Ignore `?renderer=three` so interactive viewing stays on 3Dmol

### Changed

- Use the shared PQ flat mono design, with full-page desktop and portrait layouts
- Install the shared design package from its versioned release archive
- Refresh compatible frontend build and test dependencies
- Capitalize the Python distribution name as `MolarVerse-PQViewer`
- Put representation, atoms, and layers first in View, with the periodic cell and appearance last
- Move interactive quality next to light and dark appearance
- Enlarge inspector labels and controls from 9–10 px to 11–12 px and load Inter at regular weights
- Ship only Latin, Latin-extended, and Greek Inter files

## [0.1.0] - 2026-08-06

Initial public beta.

### Added

- Renderer abstraction with locally bundled 3Dmol.js
- Local viewer for PQ trajectories, inputs, run directories, and restart chains
- Optional ASE file and object adapter
- Jupyter notebook integration and a static web demo
- Indexed trajectory playback and stable frame identity
- PQ-centered orthorhombic and triclinic periodic display
- Atom, molecule, source, and continuous unwrapped coordinates
- Cell centering, mirroring, and bounded repeats
- Scientific selection, periodic measurements, pinned comparisons, and plots
- Frame bookmarks, reference displacement, and atom trails
- Pair-distribution and coordination analysis through PQAnalysis
- Forces, velocities, charges, water controls, and protein ribbons
- Command search, keyboard shortcuts, and optional Vim navigation
- Publication PNG and TIFF figures, vector plot exports, and figure recipes
- Source-validated headless rendering
