import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  cellFromParameters,
  cellMatrix,
  cellParameters,
  suggestedCell,
  validateCell,
} from "../structureEditing";
import type { FrameData, Manifest } from "../types";
import {
  cellInputValue,
  cellParameterValues,
  cellParametersFromValues,
  numericCellInput,
  replaceStringValue,
} from "../app/cellInput";
import { message, periodicAxesLabel, structureFormula } from "../app/format";

export function StructurePanel({
  manifest,
  frame,
  frameIndex,
  pbc,
  editedFrame,
  topologyEdited,
  revealCellMode,
  onCellEdit,
  onDownload,
  onReset,
}: {
  manifest: Manifest;
  frame: FrameData | null;
  frameIndex: number;
  pbc: [boolean, boolean, boolean];
  editedFrame: boolean;
  topologyEdited: boolean;
  revealCellMode?: "parameters" | "vectors";
  onCellEdit: (
    values: readonly number[],
    pbc: readonly boolean[],
    scaleAtoms: boolean,
  ) => void;
  onDownload: () => void;
  onReset: () => void;
}) {
  const cell = cellMatrix(frame);
  const cellKey = [
    frameIndex,
    ...(cell ?? []),
    ...pbc.map(Number),
  ].join(":");
  const dirty = editedFrame || topologyEdited;
  return <div className="structure-panel">
    <section className="workbench-section structure-overview">
      <div className="structure-fact-grid">
        <div><span>Formula</span><strong>{structureFormula(manifest)}</strong></div>
        <div><span>Atoms</span><strong>{manifest.topology.atom_count.toLocaleString()}</strong></div>
        <div><span>Frames</span><strong>{manifest.frame_count.toLocaleString()}</strong></div>
        <div><span>Boundary</span><strong>{cell ? periodicAxesLabel(pbc) : "Nonperiodic"}</strong></div>
      </div>
      <p className="scientific-note">
        Coordinates are Cartesian in Å. The displayed PQ cell remains centered at −L/2 to +L/2.
      </p>
    </section>
    <CellEditor
      key={cellKey}
      frame={frame}
      pbc={pbc}
      requestedMode={revealCellMode}
      onApply={onCellEdit}
    />
    <section className="workbench-section structure-actions">
      <button type="button" className="primary-panel-action" onClick={onDownload}>
        Download current frame
        <small>EXTXYZ</small>
      </button>
      <button type="button" onClick={onReset} disabled={!dirty}>Reset local edits</button>
      <p>Edits stay local until downloaded. Figures and exports use the edited structure.</p>
    </section>
  </div>;
}

function CellEditor({
  frame,
  pbc,
  requestedMode,
  onApply,
}: {
  frame: FrameData | null;
  pbc: [boolean, boolean, boolean];
  requestedMode?: "parameters" | "vectors";
  onApply: (
    values: readonly number[],
    pbc: readonly boolean[],
    scaleAtoms: boolean,
  ) => void;
}) {
  const sourceCell = cellMatrix(frame);
  const baseline = sourceCell ?? suggestedCell(frame);
  const baselineParameters = cellParameters(baseline);
  const [mode, setMode] = useState<"parameters" | "vectors">(requestedMode ?? "parameters");
  const [parameterDraft, setParameterDraft] = useState(
    () => cellParameterValues(baselineParameters),
  );
  const [vectorDraft, setVectorDraft] = useState(
    () => baseline.map(cellInputValue),
  );
  const [axes, setAxes] = useState<[boolean, boolean, boolean]>([...pbc]);
  const [scaleAtoms, setScaleAtoms] = useState(false);
  const [error, setError] = useState("");

  const currentCell = () => mode === "parameters"
    ? cellFromParameters(cellParametersFromValues(parameterDraft))
    : validateCell(vectorDraft.map(numericCellInput));
  const changeMode = (nextMode: "parameters" | "vectors") => {
    if (nextMode === mode) return;
    try {
      const cell = currentCell();
      setVectorDraft(cell.map(cellInputValue));
      setParameterDraft(cellParameterValues(cellParameters(cell)));
      setError("");
      setMode(nextMode);
    } catch (reason) {
      setError(message(reason));
    }
  };
  useEffect(() => {
    if (requestedMode) changeMode(requestedMode);
  }, [requestedMode]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    try {
      onApply(currentCell(), axes, scaleAtoms);
      setError("");
    } catch (reason) {
      setError(message(reason));
    }
  };

  return <form className="workbench-section cell-editor" data-setting-id="edit-cell" onSubmit={submit}>
    <div className="workbench-section-heading">
      <h3>Cell</h3>
      <span>{sourceCell ? "3 × 3 lattice" : "Not in source · creates cell"}</span>
    </div>
    <div className="segmented-options cell-editor-mode" role="group" aria-label="Cell editing mode">
      <button
        type="button"
        className={mode === "parameters" ? "is-active" : ""}
        aria-pressed={mode === "parameters"}
        onClick={() => changeMode("parameters")}
      >Lengths + angles</button>
      <button
        type="button"
        data-setting-id="edit-cell-vectors"
        className={mode === "vectors" ? "is-active" : ""}
        aria-pressed={mode === "vectors"}
        onClick={() => changeMode("vectors")}
      >Vectors</button>
    </div>
    {mode === "parameters" ? (
      <div className="cell-parameter-grid">
        {([
          ["a", "Å"],
          ["b", "Å"],
          ["c", "Å"],
          ["α", "°"],
          ["β", "°"],
          ["γ", "°"],
        ] as const).map(([label, unit], index) => <label key={label}>
          <span>{label}</span>
          <input
            type="number"
            step="any"
            inputMode="decimal"
            aria-label={index < 3 ? `Cell length ${label}` : `Cell angle ${["alpha", "beta", "gamma"][index - 3]}`}
            value={parameterDraft[index]}
            onChange={(event) => setParameterDraft((current) => replaceStringValue(
              current,
              index,
              event.target.value,
            ))}
          />
          <small>{unit}</small>
        </label>)}
      </div>
    ) : (
      <div className="cell-vector-grid" aria-label="Lattice vectors">
        <span />
        {(["x", "y", "z"] as const).map((axis) => <span key={axis}>{axis}</span>)}
        {(["a", "b", "c"] as const).flatMap((vector, row) => [
          <strong key={`${vector}-label`}>{vector}</strong>,
          ...([0, 1, 2] as const).map((column) => {
            const index = row * 3 + column;
            return <input
              key={`${vector}-${column}`}
              type="number"
              step="any"
              inputMode="decimal"
              aria-label={`Cell vector ${vector} ${["x", "y", "z"][column]}`}
              value={vectorDraft[index]}
              onChange={(event) => setVectorDraft((current) => replaceStringValue(
                current,
                index,
                event.target.value,
              ))}
            />;
          }),
        ])}
      </div>
    )}
    <div className="cell-axis-row">
      <span>Periodic axes</span>
      <div role="group" aria-label="Periodic axes">
        {(["a", "b", "c"] as const).map((axis, index) => <button
          key={axis}
          type="button"
          className={axes[index] ? "is-active" : ""}
          aria-label={`Periodic ${axis}`}
          aria-pressed={axes[index]}
          onClick={() => setAxes((current) => current.map(
            (value, currentIndex) => currentIndex === index ? !value : value,
          ) as [boolean, boolean, boolean])}
        >{axis}</button>)}
      </div>
    </div>
    <label className="cell-scale-choice">
      <input
        type="checkbox"
        checked={scaleAtoms}
        disabled={!sourceCell}
        onChange={(event) => setScaleAtoms(event.target.checked)}
      />
      <span>
        Keep fractional positions
        <small>{scaleAtoms ? "Atoms scale with the cell" : "Cartesian atom positions stay fixed"}</small>
      </span>
    </label>
    {error && <p className="editor-error" role="alert">{error}</p>}
    <button type="submit" className="primary-panel-action">Apply cell</button>
  </form>;
}
