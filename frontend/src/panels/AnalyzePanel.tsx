import type { SelectionSummary } from "../scientificSelection";
import { SelectionSummaryPanel } from "./SelectionBar";

export function AnalyzePanel({
  selectedCount,
  summary,
  uniqueAtoms,
  canPlot,
  plotOpen,
  canPin,
  analysisAvailable,
  staticDemo,
  onPlot,
  onPin,
  onRdf,
  onCoordination,
  onClear,
}: {
  selectedCount: number;
  summary: SelectionSummary | null;
  uniqueAtoms: number;
  canPlot: boolean;
  plotOpen: boolean;
  canPin: boolean;
  analysisAvailable: boolean;
  staticDemo: boolean;
  onPlot: () => void;
  onPin: () => void;
  onRdf: () => void;
  onCoordination: () => void;
  onClear: () => void;
}) {
  const measurementName = selectedCount === 2
    ? "Distance"
    : selectedCount === 3
      ? "Angle"
      : selectedCount === 4
        ? "Dihedral"
        : null;
  return <div className="analysis-panel">
    <section className="workbench-section analysis-selection" data-setting-id="analyze-measurement">
      <div className="workbench-section-heading">
        <h3>{selectedCount === 0 ? "Selection" : measurementName ?? "Selection summary"}</h3>
        <span>{selectedCount > 0 ? `${selectedCount.toLocaleString()} atoms` : null}</span>
      </div>
      {selectedCount === 0 ? (
        <div className="analysis-empty">
          <p>Click or tap an atom to inspect it. Add atoms with Shift-click or another tap to measure.</p>
        </div>
      ) : selectedCount > 4 ? (
        <SelectionSummaryPanel summary={summary} uniqueAtoms={uniqueAtoms} />
      ) : (
        <>
          <div className="analysis-actions">
            <button type="button" onClick={onPlot} disabled={!canPlot}>
              {plotOpen ? "Hide trajectory plot" : "Plot over trajectory"}
            </button>
            <button type="button" onClick={onPin} disabled={!canPin}>Pin measurement</button>
            <button type="button" onClick={onClear}>Clear selection</button>
          </div>
        </>
      )}
    </section>
    <section className="workbench-section analysis-methods">
      <div className="workbench-section-heading">
        <h3>Periodic analysis</h3>
        {!analysisAvailable && <span>{staticDemo ? "Local viewer only" : "Needs a 3D periodic cell"}</span>}
      </div>
      <div className="analysis-method-grid">
        <button
          type="button"
          disabled={!analysisAvailable}
          title={analysisAvailable ? undefined : staticDemo ? "Available in the installed Python viewer" : "Requires a full 3D periodic cell"}
          onClick={onRdf}
        >Pair distribution</button>
        <button
          type="button"
          disabled={!analysisAvailable}
          title={analysisAvailable ? undefined : staticDemo ? "Available in the installed Python viewer" : "Requires a full 3D periodic cell"}
          onClick={onCoordination}
        >Coordination</button>
      </div>
    </section>
  </div>;
}
