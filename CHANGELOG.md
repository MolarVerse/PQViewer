# Changelog

PQViewer follows [Semantic Versioning](https://semver.org/). This file records
user-visible changes.

## [Unreleased]

- Large trajectories need less CPU per frame: visible atoms, image layout, radii and backbone are computed once per structure (24,000 atoms: 42 → 30 ms per frame on a phone-speed CPU).
- Dark mode: PQViewer follows your system setting, and the sun/moon button in the header picks System, Light or Dark. Exported figures always stay light. The accent color now matches the other PQ apps.
- Large trajectories play more smoothly: per-atom scene data is built once and reused across frames (24,000 atoms: 104 → 42 ms per frame on a phone-speed CPU).
- Trajectory playback is 2–3× smoother: frames move the atoms in place instead of rebuilding the 3D scene (24,000 atoms: 280 → 110 ms per frame on a phone-speed CPU).
- `App.tsx` is about 2,700 lines shorter: its panels moved to `src/panels/` and its helpers to `src/app/`, with no behavior change.
- Playback of large periodic systems with whole-molecule wrapping needs much less CPU per frame: the molecule traversal is built once per structure instead of on every frame.
- Removed about 3,200 lines of unused code: helpers, test-only shims, 422 unmatched CSS rules and 13 stale screenshot baselines.
- Playback is smoother for larger systems: each frame now runs the scene update once instead of twice (1500 water atoms: 19 → 34 frames in 5 s, 3000 atoms: 46 → 60 on a phone-speed CPU).
- Playback of periodic systems with up to 2000 atoms is about 2× smoother on phones: close contacts are found with a grid instead of checking every atom pair, and atoms crossing the cell edge no longer rebuild the 3D model (1500 water atoms: 16 → 36 frames in 5 s on a phone-speed CPU).
- Playback of large periodic systems uses less CPU per frame: the cell factors are computed once per frame, orthogonal cells skip the lattice search, and unused bond geometry is no longer built (3000 atoms: 26 → 29 frames in 5 s on a phone-speed CPU).
- Playback draws each frame once instead of twice when no atom is selected (software graphics: 276 atoms 32 → 39 frames, 3000 atoms 22 → 27 frames in 5 s).
- PQViewer's first view appears sooner on phones: the page starts loading the trajectory and the 3D engine while the app code downloads (4G: 1.7 → 1.5 s; the data is ready one round trip earlier).
- Trajectory playback is about 3× smoother on phones: the view no longer redraws twice and re-detects water on every frame, and the camera no longer re-fits itself while the movie plays (276 atoms: 11 → 31 frames in 5 s; 3000 atoms: 6 → 22 frames, longest freeze 2.4 s → 0.16 s on a phone-speed CPU).
- PQViewer opens faster on phones: it downloads 432 KB instead of 549 KB at startup, and fetches the 3D engine while it loads the data (first view 6.6 s → 5.2 s at 1 Mbit/s). The second renderer, used only for figure export and as a fallback, loads when it is needed.
- Requests after a pause of more than 5 seconds no longer wait one extra round trip: the server keeps idle connections open for 75 seconds.
- Phones stay cool when PQViewer is idle: the 3D view no longer redraws itself about 10 times a second. Playback over slow links no longer cancels and fetches the same frames again.
- The PQViewer web app loads much faster over slow links (mobile, Tailscale): responses are compressed (about 3× less data) and the browser keeps the app's files instead of asking again on every visit.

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
