# Troubleshooting

## The browser did not open

Open `http://127.0.0.1:8765` manually. To suppress automatic opening:

```bash
pqviewer trajectory.xyz --no-open
```

Choose another port if 8765 is already in use:

```bash
pqviewer trajectory.xyz --port 8877
```

## A file needs ASE

Install the optional adapter:

```bash
python -m pip install 'MolarVerse-PQViewer[ase]'
```

PQViewer then uses the formats detected by the installed ASE version.

## A companion is missing

Automatic discovery requires one unambiguous same-stem candidate. Supply the
path explicitly:

```bash
pqviewer trajectory.xyz --forces other-name.force
```

Check that companion frame count and atom order match the trajectory.

## A run directory is ambiguous

Open the intended `.in` file or trajectory directly. PQViewer joins restart
segments only when their declared restart/start files form one chain.

## Molecules cannot be wrapped as whole units

Whole-molecule wrapping and residue selection need connectivity or semantic
residue data. Supply a restart, moldescriptor, or topology file. Atom wrapping
remains available without it.

## Pair analysis is unavailable

Pair distribution and coordination require:

- at least one frame
- a file-backed source
- a full periodic cell along `a`, `b`, and `c`

The analysis is bounded. Reduce selections or sampled frames when the setup
reports that it is too large.

## Headless rendering cannot find Chromium

```bash
python -m pip install 'MolarVerse-PQViewer[render]'
python -m playwright install chromium
```

Then rerun `pqviewer render`. Use `--timeout` for unusually slow graphics
initialization.

## A figure recipe no longer opens

Recipes validate the source path, slice, frame identity, and content. Restore
the original source, move the recipe with its relative data layout, or save a
new recipe from the changed trajectory.

Recipes saved from another machine may contain absolute paths that need the
same data location.

## Remote access

Use the [SSH forwarding guide](remote-access.md) and keep the default loopback
binding. From home, connect to your institutional VPN and confirm that
`ssh user@server` works first. If SSH works but the page does not, check the
server process, destination node, and remote port. After a VPN disconnect,
reconnect and restart the tunnel.

## Playback of a large system is slow

Try the GPU renderer preview. Add `?renderer=three` to the viewer address:

```text
http://127.0.0.1:8765/?renderer=three
```

It draws atoms and bonds on the graphics card, so the browser does far less work per frame.
On a phone-speed CPU, a 24,000-atom frame takes about 17 ms instead of about 270 ms.

This is a preview. Molecular surfaces, chain colors and the flat XY, XZ and YZ views are not available in it yet.
Remove `?renderer=three` from the address to go back to the default view.

## Reporting a problem

Include the operating system, Python version, browser, input type, exact
command, and the shortest reproducible fixture. Do not attach confidential
simulation data to a public issue.

## Framework bonds look disconnected

Turn on **Bonds** and choose **Ball + stick** under **View**. A bond can
cross a periodic face even when the rendered copy on the other side is not
visible. Use **View → Periodic display** to repeat the cell along that axis.
With XYZ, the viewer infers bonds from geometry; supply topology if you need
authoritative connectivity.
