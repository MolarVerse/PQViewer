# Trajectory analysis

Plot a measurement over the frames, or let PQAnalysis compute a pair
distribution on the server.

## Measurements over frames

Select two, three, or four atoms in order, then press **Plot** for a
distance, angle, or dihedral.

```{image} assets/screenshots/viewer-measurement-light.png
:class: only-light
:alt: O–H distance of a water molecule plotted over three frames, with CSV, SVG and PDF buttons
```

```{image} assets/screenshots/viewer-measurement-dark.png
:class: only-dark
:alt: O–H distance of a water molecule plotted over three frames, with CSV, SVG and PDF buttons, dark theme
```

The cursor follows the displayed frame; click a point to go to that frame.
**Pin** keeps a measurement so you can compare it with others. Finished
curves export as CSV, SVG, or vector PDF.

<details>
<summary>Periodic mode, pinned curves and the frame axis</summary>

Periodic measurements use minimum-image geometry by default. A curve keeps
the mode chosen when it was created. The curve loads incrementally.

Compatible pinned curves plot together: distances with distances, angular
measurements with angular measurements.

Frame index is not physical time unless the source supplies time and its
unit.

</details>

## Reference frames and trails

| Action | Result |
| --- | --- |
| Timeline menu or `M` | Bookmark the current source/frame identity |
| **Set as reference**, then **Show displacement** | Compare selected atoms with a saved frame |
| **Track** | Show selected atom paths over the previous 50 frames and current position |

<details>
<summary>Unwrapping and stale references</summary>

Tracking uses unwrapped motion when available and allows sixteen selected
atom images. A reference whose saved source identity no longer matches is
cleared. See
[vacuum and unwrapping limits](data-and-conventions.md#partial-cells-and-vacuum).

</details>

## Scalar properties

Energies and other per-frame numbers from the trajectory or its energy/info
companions appear under **Plot** in the timeline menu. The cursor follows
playback; click a point to go to its frame. Units come from the source.

## Pair distribution and coordination

Open **Pair distribution** or **Coordination** from **Tools → Analyze**, the
timeline menu, the selection bar, or command search. Choose the two atom
groups and press **Run**.

```{image} assets/screenshots/viewer-pair-analysis-light.png
:class: only-light
:alt: Pair analysis dialog with From set to all Ti atoms, To set to all O atoms, a calculation choice and a Run button
```

```{image} assets/screenshots/viewer-pair-analysis-dark.png
:class: only-dark
:alt: Pair analysis dialog with From set to all Ti atoms, To set to all O atoms, a calculation choice and a Run button, dark theme
```

| Setting | Meaning |
| --- | --- |
| **From** | Reference atoms, population A |
| **To** | Target atoms counted around A, population B |
| **Calculation** | **Quick preview** samples frames evenly to stay within the work limits; **Full calculation** uses every chosen frame |
| **Frames** | All, last 100, or last 1,000 when available |
| **Advanced → Bins** | Number of equal-width radial shells, 200 by default |
| **Advanced → r max · Å** | Upper radius in Å; blank uses the backend default |

The source must be a file, periodic along all three axes with a finite cell
volume in every sampled frame. One frame is enough. The result averages the sampled
frames, does not depend on the playback cursor, and exports as CSV, SVG, and
vector PDF.

<details>
<summary>Another frame interval or stride</summary>

Open a slice first:

```bash
pqviewer 'trajectory.xyz@100:1000:10'
```

</details>

### Quantities and normalization

Let `F` be the sampled frame count, `N_A` and `N_B` the population sizes, and
`H_k` the total ordered A-to-B pair count in radial shell `k` across those
frames. Self-pairs are excluded; intramolecular pairs are included.

For shell edges `r_k` and `r_(k+1)`, PQAnalysis uses:

```{math}
\Delta V_k = \frac{4\pi}{3}\left(r_{k+1}^3-r_k^3\right),\qquad
\rho_B = \frac{N_B}{\langle V\rangle},
```

```{math}
g_k = \frac{H_k}{F N_A\rho_B\Delta V_k},\qquad
N(r_{k+1}) = \frac{\sum_{j=0}^{k} H_j}{F N_A}.
```

| Curve | Radius | Unit |
| --- | --- | --- |
| `g(r)` | Shell centre | Dimensionless |
| Coordination `N(r)` | Shell's outer edge | Neighbors per reference atom |

`<V>` is the arithmetic mean of sampled cell volumes. For changing volumes,
this normalizes the accumulated histogram using one mean density; it is not an
average of separately normalized per-frame curves.

The target density uses `N_B` even when A and B overlap. For identical
populations in a fixed-volume ideal gas, the finite-population baseline is
`(N_B - 1) / N_B` because self-pairs are excluded. No uncertainty estimate is
supplied; correlated frames do not provide independent samples.

### Radius and work limits

The backend chooses at most half the shortest supplied lattice-vector length
across the sampled cells and clamps larger requested radii to that value. This
rule alone does not ensure complete spherical shells in a strongly skewed
cell; choose a radius within half of every perpendicular cell-face separation.
PQAnalysis images pair displacements by centering fractional components, so
this radius restriction matters even when interactive measurements find the
shortest Cartesian image.

| Bound | Maximum |
| --- | --- |
| Atoms in each population | 4,096 |
| Sampled frames, Quick preview | 10,000 |
| Bins in the interface | 2,000, with a minimum of 20 |
| Frame/reference/target pair evaluations, Quick preview | 50 million |
| Reconstructed atom-frames for sliced, ASE, or other non-native sources | 5 million |

With more frames than a limit allows, **All** in Quick preview takes every
n-th frame and shows the sampled count. Use a shorter frame preset or smaller
populations when a work limit is reached.
Three-dimensional shell normalization is unavailable for vacuum, slab, or wire
boundary conditions.
