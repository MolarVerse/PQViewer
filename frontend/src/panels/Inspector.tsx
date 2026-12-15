import { useState } from "react";
import type { FormEvent } from "react";
import { frameArray } from "../api";
import { ELEMENT_NAMES, ELEMENT_SYMBOLS } from "../scientificSelection";
import type { FrameData, Manifest } from "../types";
import { cellInputValue, numericCellInput, replaceStringValue } from "../app/cellInput";
import {
  arrayUnit,
  atomSymbol,
  formatNumber,
  meaningfulResidueId,
  message,
  withUnit,
} from "../app/format";
import { Readout, VectorReadout } from "./primitives";

export function Inspector({
  manifest,
  frame,
  selectedAtom,
  selectedPosition,
  cellAvailable,
  editedFrame,
  topologyEdited,
  editable,
  onEdit,
  onRequestEdit,
}: {
  manifest: Manifest;
  frame: FrameData | null;
  selectedAtom: number | null;
  selectedPosition: Float64Array | null;
  cellAvailable: boolean;
  editedFrame: boolean;
  topologyEdited: boolean;
  editable: boolean;
  onEdit: (atom: number, element: string, position: readonly number[]) => void;
  onRequestEdit?: () => void;
}) {
  const positions = frameArray(frame, ["positions", "position", "coordinates", "coords"]);
  const forces = frameArray(frame, ["forces", "force"]);
  const velocities = frameArray(frame, ["velocities", "velocity", "vel"]);
  const charges = frameArray(frame, ["charges", "charge"]);
  const atom = selectedAtom !== null && selectedAtom < manifest.topology.atom_count ? selectedAtom : null;
  const symbol = atom !== null ? atomSymbol(manifest, atom) : null;
  const forceUnit = arrayUnit(frame, manifest, "forces");
  const velocityUnit = arrayUnit(frame, manifest, "velocities");
  const velocityInSeconds = velocityUnit === "Å/s";
  const chargeUnit = arrayUnit(frame, manifest, "charges");
  const residueIndex = atom === null ? -1 : manifest.topology.atom_residue_index?.[atom] ?? -1;
  const residue = manifest.topology.residues?.find((entry) => entry.index === residueIndex);
  const residueId = meaningfulResidueId(manifest.topology.residue_ids, atom);
  return <div className="inspector-content">
    {atom === null ? <p className="quiet-copy">Click an atom to inspect and edit it.</p> : <>
      {editable ? (
        <AtomEditor
          key={`${atom}:${editedFrame}:${topologyEdited}:${positions?.[atom * 3] ?? ""}:${positions?.[atom * 3 + 1] ?? ""}:${positions?.[atom * 3 + 2] ?? ""}`}
          atom={atom}
          symbol={symbol ?? "X"}
          positions={positions}
          onEdit={onEdit}
        />
      ) : (
        <section className="selected-atom-overview">
          <div>
            <span>Atom {atom + 1}</span>
            <strong>{symbol ?? "X"}</strong>
          </div>
          {onRequestEdit && <button type="button" onClick={onRequestEdit}>Edit atom</button>}
        </section>
      )}
      <section className="readout-section atom-section">
      {manifest.topology.atom_names?.[atom] && <Readout label="Name" value={manifest.topology.atom_names[atom]} />}
      {residue && <Readout label="Residue" value={`${residue.name ?? `Type ${residue.type_id ?? "—"}`} · ${residue.index + 1}`} />}
      {!residue && residueId !== null && <Readout label="Residue ID" value={residueId} />}
      {selectedPosition && (
        <VectorReadout
          label={cellAvailable ? "Displayed cell position" : "Displayed position"}
          values={selectedPosition}
          offset={0}
          unit="Å"
        />
      )}
      {forces && <VectorReadout label="Force" values={forces} offset={atom * 3} unit={forceUnit} />}
      {velocities && <VectorReadout label="Velocity" values={velocities} offset={atom * 3}
        unit={velocityInSeconds ? "Å/fs" : velocityUnit} scale={velocityInSeconds ? 1e-15 : 1} />}
      {charges && charges[atom] !== undefined && <Readout label="Charge" value={withUnit(formatNumber(charges[atom]), chargeUnit)} />}
      </section>
    </>}
  </div>;
}

function AtomEditor({
  atom,
  symbol,
  positions,
  onEdit,
}: {
  atom: number;
  symbol: string;
  positions: Float32Array | Int32Array | null;
  onEdit: (atom: number, element: string, position: readonly number[]) => void;
}) {
  const offset = atom * 3;
  const [element, setElement] = useState(symbol);
  const [coordinates, setCoordinates] = useState(() => [0, 1, 2].map(
    (axis) => cellInputValue(positions?.[offset + axis] ?? 0),
  ));
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    try {
      const next = coordinates.map(numericCellInput);
      onEdit(atom, element, next);
      setError("");
    } catch (reason) {
      setError(message(reason));
    }
  };
  return <form className="atom-editor" onSubmit={submit}>
    <div className="atom-editor-heading">
      <div>
        <span>Atom {atom + 1}</span>
        <strong>{symbol}</strong>
      </div>
      <small>Editable source data</small>
    </div>
    <label className="atom-element-field">
      <span>Element</span>
      <input
        value={element}
        list="pqviewer-elements"
        spellCheck={false}
        autoComplete="off"
        aria-label="Atom element"
        onChange={(event) => setElement(event.target.value)}
      />
    </label>
    <datalist id="pqviewer-elements">
      {ELEMENT_SYMBOLS.slice(1).map((value, index) => (
        <option key={value} value={value}>{ELEMENT_NAMES[index + 1]}</option>
      ))}
    </datalist>
    <fieldset className="atom-coordinate-fields">
      <legend>Cartesian coordinates</legend>
      {(["x", "y", "z"] as const).map((axis, index) => <label key={axis}>
        <span>{axis}</span>
        <input
          type="number"
          step="any"
          inputMode="decimal"
          aria-label={`Atom ${axis} coordinate`}
          value={coordinates[index]}
          onChange={(event) => setCoordinates((current) => replaceStringValue(
            current,
            index,
            event.target.value,
          ))}
        />
        <small>Å</small>
      </label>)}
    </fieldset>
    <p>Element identity applies to every frame. Coordinates apply to the current frame.</p>
    {error && <p className="editor-error" role="alert">{error}</p>}
    <button type="submit" className="primary-panel-action">Apply atom</button>
  </form>;
}
