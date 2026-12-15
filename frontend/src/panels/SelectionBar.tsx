import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import type {
  NamedSelection,
  ScientificSelectionScope,
  SelectionIndex,
  SelectionSummary,
} from "../scientificSelection";
import type { TrackingMode } from "../trajectoryStudy";
import type { AtomSelection, Manifest } from "../types";
import { atomSelectionLabel } from "../app/format";
import { measureDisplayedPositions, measurementReadout } from "../app/selectionHelpers";
import type { PinnedMeasurement } from "../app/types";
import { Readout, VectorReadout } from "./primitives";

export function SelectionBar({
  manifest,
  selectedAtoms,
  displayedPositions,
  cell,
  pbc,
  selectionFormula,
  namedSelections,
  selectionAnchor,
  connectivityAvailable,
  minimumImage,
  measurementEnabled,
  canPlot,
  plotOpen,
  trackingAvailable,
  trackingMode,
  analysisAvailable,
  onMinimumImage,
  onPlot,
  onClear,
  onScope,
  onWithin,
  onSave,
  onRecall,
  onRemoveSaved,
  onPin,
  onTracking,
  onAnalyze,
  onDetails,
  onSummary,
}: {
  manifest: Manifest;
  selectedAtoms: AtomSelection[];
  displayedPositions: Float64Array | null;
  cell: ArrayLike<number> | null;
  pbc: readonly [boolean, boolean, boolean];
  selectionFormula: string;
  namedSelections: NamedSelection[];
  selectionAnchor: AtomSelection | null;
  connectivityAvailable: boolean;
  minimumImage: boolean;
  measurementEnabled: boolean;
  canPlot: boolean;
  plotOpen: boolean;
  trackingAvailable: boolean;
  trackingMode: TrackingMode;
  analysisAvailable: boolean;
  onMinimumImage: () => void;
  onPlot: () => void;
  onClear: () => void;
  onScope: (scope: ScientificSelectionScope) => void;
  onWithin: (distance: number) => void;
  onSave: (name: string) => boolean;
  onRecall: (selection: NamedSelection) => void;
  onRemoveSaved: (name: string) => void;
  onPin: () => void;
  onTracking: (mode: TrackingMode) => void;
  onAnalyze: () => void;
  onDetails: () => void;
  onSummary: () => void;
}) {
  const [name, setName] = useState("");
  const [distance, setDistance] = useState("3.0");
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const tools = toolsRef.current;
      if (tools && !tools.contains(event.target as Node)) setToolsOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, []);
  const validSelections = selectedAtoms.filter(
    ({ atom }) => atom >= 0 && atom < manifest.topology.atom_count,
  );
  const validAtoms = validSelections.map(({ atom }) => atom);
  const periodicMeasurement = Boolean(
    measurementEnabled
    &&
    cell
    && pbc.some(Boolean)
    && validSelections.length >= 2
    && validSelections.length <= 4,
  );
  const measurementPositions = displayedPositions
    && displayedPositions.length === validSelections.length * 3
    && validSelections.length === selectedAtoms.length
    ? displayedPositions
    : null;
  const measurement = measurementPositions
    && measurementEnabled
    && validSelections.length >= 2
    && validSelections.length <= 4
      ? measureDisplayedPositions(
        measurementPositions,
        periodicMeasurement && minimumImage,
        cell,
        pbc,
      )
    : null;
  const atomLabels = validSelections.map((selection) => atomSelectionLabel(manifest, selection));
  let title = validAtoms.length === 1
    ? atomLabels[0]
    : selectionFormula
      ? `${selectionFormula} · ${validAtoms.length.toLocaleString()} atoms`
      : `${validAtoms.length.toLocaleString()} atoms`;
  let value = "";

  if (measurement?.ok) {
    title = `${measurement.kind[0].toUpperCase()}${measurement.kind.slice(1)} · ${atomLabels.join("–")}`;
    const digits = measurement.unit === "angstrom" ? 3 : 2;
    const rounded = Math.abs(measurement.value) < 10 ** -digits && measurement.value !== 0
      ? measurement.value.toExponential(digits)
      : measurement.value.toFixed(digits);
    value = `${rounded} ${measurement.unit === "angstrom" ? "Å" : "°"}`;
  } else if (
    measurementEnabled
    && validAtoms.length > 1
    && validAtoms.length <= 4
  ) {
    value = atomLabels.slice(0, 4).join(" · ");
  }
  const anchorResidue = selectionAnchor
    ? manifest.topology.atom_residue_index?.[selectionAnchor.atom] ?? -1
    : -1;
  const closeTools = () => {
    setToolsOpen(false);
    toolsButton.current?.focus();
  };
  const applyDistance = () => {
    const parsed = Number(distance);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    onWithin(parsed);
    closeTools();
  };
  const save = () => {
    if (!onSave(name)) return;
    setName("");
    closeTools();
  };

  return <section className="selection-bar" aria-label="Atom selection">
    <div className={measurement?.ok ? "selection-readout is-measurement" : "selection-readout"}>
      {measurement?.ok && <output aria-label={title}>{value}</output>}
      <strong title={title}>{title}</strong>
      {!measurement?.ok && value && <output>{value}</output>}
    </div>
    {periodicMeasurement ? (
      <button
        className="measurement-mode"
        type="button"
        aria-pressed={minimumImage}
        aria-label={minimumImage ? "Minimum image" : "Displayed images"}
        title="Choose minimum-image or displayed-image geometry"
        onClick={onMinimumImage}
      >
        <span className="measurement-mode-full">{minimumImage ? "Minimum image" : "Displayed images"}</span>
        <span className="measurement-mode-compact" aria-hidden="true">{minimumImage ? "Min. image" : "Images"}</span>
      </button>
    ) : null}
    <div
      ref={toolsRef}
      className="selection-tools"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !toolsOpen) return;
        event.preventDefault();
        event.stopPropagation();
        closeTools();
      }}
    >
      <button ref={toolsButton} type="button" aria-expanded={toolsOpen} onClick={() => setToolsOpen(!toolsOpen)}>Select</button>
      {toolsOpen && <div className="selection-tools-popover">
        <section>
          <span>From anchor</span>
          <div className="selection-scope-grid">
            {([
              ["atom", "Atom"],
              ["element", "Element"],
              ["molecule", "Molecule"],
              ["residue", "Residue"],
              ["component", "Component"],
            ] as const).map(([scope, label]) => {
              const disabled = (
                (scope === "residue" && anchorResidue < 0)
                || (scope === "component" && !connectivityAvailable)
                || (scope === "molecule" && anchorResidue < 0 && !connectivityAvailable)
              );
              return <button
                key={scope}
                type="button"
                disabled={disabled}
                onClick={() => {
                  onScope(scope);
                  closeTools();
                }}
              >{label}</button>;
            })}
          </div>
        </section>
        <section>
          <label htmlFor="selection-distance">Within selection</label>
          <div className="selection-input-row">
            <input
              id="selection-distance"
              inputMode="decimal"
              value={distance}
              aria-label="Distance in angstrom"
              onChange={(event) => setDistance(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && applyDistance()}
            />
            <span>Å</span>
            <button type="button" onClick={applyDistance}>Apply</button>
          </div>
        </section>
        <section>
          <label htmlFor="selection-name">Save selection</label>
          <div className="selection-input-row is-name">
            <input
              id="selection-name"
              value={name}
              maxLength={80}
              placeholder="e.g. active site"
              onChange={(event) => setName(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && save()}
            />
            <button type="button" disabled={!name.trim()} onClick={save}>Save</button>
          </div>
        </section>
        {namedSelections.length > 0 && <section className="saved-selections">
          <span>Saved</span>
          {namedSelections.map((named) => <div key={named.name}>
            <button type="button" onClick={() => {
              onRecall(named);
              closeTools();
            }}>
              <span>{named.name}</span>
              <small>{named.selections.length.toLocaleString()}</small>
            </button>
            <button type="button" aria-label={`Delete ${named.name}`} onClick={() => onRemoveSaved(named.name)}><Icon name="close" /></button>
          </div>)}
        </section>}
      </div>}
    </div>
    {canPlot && (
      <button
        className="selection-plot-button"
        type="button"
        aria-pressed={plotOpen}
        onClick={onPlot}
      >
        {plotOpen ? "Hide plot" : "Plot"}
      </button>
    )}
    {measurementEnabled
      && validSelections.length >= 2
      && validSelections.length <= 4 && (
      <button className="selection-pin-button" type="button" onClick={onPin}>Pin</button>
    )}
    {trackingAvailable && (
      <button
        className="selection-track-button"
        type="button"
        aria-pressed={trackingMode !== "off"}
        title={trackingMode === "displacement"
          ? "Showing displacement from the reference frame"
          : "Show the previous 50 frames"}
        onClick={() => onTracking(trackingMode === "off" ? "trail" : "off")}
      >
        {trackingMode === "off" ? "Track" : "Stop"}
      </button>
    )}
    {analysisAvailable
      && (!measurementEnabled || validSelections.length > 4)
      && (
      <button className="selection-analyze-button" type="button" onClick={onAnalyze}>
        Analyze
      </button>
    )}
    {validSelections.length === 1 && (
      <button type="button" onClick={onDetails}>Details</button>
    )}
    {validSelections.length > 4 && (
      <button className="selection-summary-button" type="button" onClick={onSummary}>Summary</button>
    )}
    <button className="icon-button" type="button" onClick={onClear} aria-label="Clear selection"><Icon name="close" /></button>
  </section>;
}

export function PinnedMeasurements({
  manifest,
  pins,
  index,
  cell,
  pbc,
  activeId,
  onRestore,
  onRemove,
  canCompare,
  onCompare,
}: {
  manifest: Manifest;
  pins: PinnedMeasurement[];
  index: SelectionIndex;
  cell: ArrayLike<number> | null;
  pbc: readonly [boolean, boolean, boolean];
  activeId: number | null;
  onRestore: (pin: PinnedMeasurement) => void;
  onRemove: (id: number) => void;
  canCompare: boolean;
  onCompare: () => void;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (detailsRef.current?.open && !detailsRef.current.contains(event.target as Node)) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  return <details ref={detailsRef} className="pinned-measurements">
    <summary>Measurements · {pins.length}</summary>
    <section aria-label="Pinned measurements">
      <header>
        <strong>Measurements</strong>
        {canCompare && <button type="button" onClick={() => {
          if (detailsRef.current) detailsRef.current.open = false;
          onCompare();
        }}>Compare</button>}
      </header>
      <div className="pinned-measurements__list">
        {pins.map((pin) => {
          const readout = measurementReadout(manifest, index, pin, cell, pbc);
          return <div key={pin.id}>
            <button
              className="selection-chip"
              type="button"
              aria-pressed={activeId === pin.id}
              onClick={() => {
                onRestore(pin);
                if (detailsRef.current) detailsRef.current.open = false;
              }}
            >
              <span>{readout.title}</span>
              <strong>{readout.value}</strong>
            </button>
            <button
              className="pinned-measurement-remove"
              type="button"
              aria-label={`Remove pinned ${readout.title.toLowerCase()} · ${
                pin.minimumImage ? "minimum image" : "displayed images"
              } · ${readout.value}`}
              onClick={() => onRemove(pin.id)}
            ><Icon name="close" /></button>
          </div>;
        })}
      </div>
    </section>
  </details>;
}

export function SelectionSummaryPanel({
  summary,
  uniqueAtoms,
}: {
  summary: SelectionSummary | null;
  uniqueAtoms: number;
}) {
  if (!summary) return <p className="quiet-copy">Selection geometry is unavailable.</p>;
  return <div className="inspector-content selection-summary-panel">
    <section className="readout-section">
      <div className="readout formula-readout"><span>Formula</span><strong>
        {(summary.formula.match(/[A-Z][a-z]*[0-9]*/g) ?? ["—"]).map((part, index) => (
          <span key={index}>{part}</span>
        ))}
      </strong></div>
      <Readout label="Occurrences" value={summary.count.toLocaleString()} />
      {uniqueAtoms !== summary.count && (
        <Readout label="Unique atoms" value={uniqueAtoms.toLocaleString()} />
      )}
      <VectorReadout label="Cartesian centroid" values={summary.centroid} offset={0} unit="Å" />
      <VectorReadout label="Extent" values={summary.extent} offset={0} unit="Å" />
    </section>
  </div>;
}
