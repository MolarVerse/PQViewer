import { useRef } from "react";
import type { FigureAnnotation, FigureOutput } from "../figureRecipe";
import { Icon } from "../Icon";
import { usePanelFocusRestore } from "../workspaceFocus";
import { formatNumber } from "../app/format";

export function FigureSheet({
  output,
  selectedCount,
  atomLabels,
  elementLegend,
  scaleBar,
  busy,
  onOutput,
  onAtomLabels,
  onElementLegend,
  onScaleBar,
  onScaleBarLength,
  onExport,
  onSaveRecipe,
  recipeSaveDisabled,
  onOpenRecipe,
  onClose,
  returnFocusRef,
}: {
  output: FigureOutput;
  selectedCount: number;
  atomLabels: boolean;
  elementLegend: boolean;
  scaleBar: Extract<FigureAnnotation, { kind: "scale-bar" }> | null;
  busy: boolean;
  onOutput: (change: Partial<FigureOutput>) => void;
  onAtomLabels: (enabled: boolean) => void;
  onElementLegend: (enabled: boolean) => void;
  onScaleBar: (enabled: boolean) => void;
  onScaleBarLength: (length: number) => void;
  onExport: () => void;
  onSaveRecipe: () => void;
  recipeSaveDisabled: boolean;
  onOpenRecipe: () => void;
  onClose: () => void;
  returnFocusRef: Readonly<{ current: HTMLElement | null }>;
}) {
  const panelRef = useRef<HTMLElement>(null);
  usePanelFocusRestore(panelRef, returnFocusRef);
  const presets = [
    { label: "Landscape", width: 2400, height: 1800 },
    { label: "Square", width: 2400, height: 2400 },
    { label: "Wide", width: 3200, height: 1800 },
  ];
  return (
    <aside
      ref={panelRef}
      className="figure-sheet export-sheet"
      id="figure-sheet"
      role="dialog"
      aria-label="Export figure"
      tabIndex={-1}
    >
      <header className="export-heading">
        <div>
          <strong>Export figure</strong>
          <span>{output.width.toLocaleString()} × {output.height.toLocaleString()} px · {formatNumber(output.dpi)} DPI</span>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close export"><Icon name="close" /></button>
      </header>
      <div className="export-body">
        <section className="figure-section">
          <span className="figure-section-label">Size</span>
          <div
            className="figure-presets"
            role="group"
            aria-label="Figure size preset"
          >
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className={output.width === preset.width && output.height === preset.height ? "is-active" : ""}
                aria-pressed={output.width === preset.width && output.height === preset.height}
                onClick={() => onOutput({ width: preset.width, height: preset.height })}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <div className="figure-number-grid">
            <label>
              <span>Width</span>
              <input
                type="number"
                min="1"
                max="8192"
                step="1"
                value={output.width}
                onChange={(event) => onOutput({ width: Number(event.currentTarget.value) })}
              />
            </label>
            <label>
              <span>Height</span>
              <input
                type="number"
                min="1"
                max="8192"
                step="1"
                value={output.height}
                onChange={(event) => onOutput({ height: Number(event.currentTarget.value) })}
              />
            </label>
            <label>
              <span>DPI</span>
              <input
                type="number"
                min="1"
                max="2400"
                step="1"
                value={output.dpi}
                onChange={(event) => onOutput({ dpi: Number(event.currentTarget.value) })}
              />
            </label>
          </div>
        </section>

        <section className="figure-section">
          <span className="figure-section-label">File</span>
          <div className="figure-choice-row" role="group" aria-label="Figure format">
            {(["png", "tiff"] as const).map((format) => (
              <button
                key={format}
                type="button"
                className={output.format === format ? "is-active" : ""}
                aria-pressed={output.format === format}
                onClick={() => onOutput({ format })}
              >
                {format === "png" ? "PNG" : "TIFF"}
              </button>
            ))}
          </div>
          <div className="figure-choice-row" data-setting-id="export-background" role="group" aria-label="Figure background">
            <button
              type="button"
              className={output.background.kind === "solid" ? "is-active" : ""}
              aria-pressed={output.background.kind === "solid"}
              onClick={() => onOutput({ background: { kind: "solid", color: "#ffffff" } })}
            >
              White
            </button>
            <button
              type="button"
              className={output.background.kind === "transparent" ? "is-active" : ""}
              aria-pressed={output.background.kind === "transparent"}
              onClick={() => onOutput({ background: { kind: "transparent" } })}
            >
              Transparent
            </button>
          </div>
        </section>

        <section className="figure-section">
          <span className="figure-section-label">Camera</span>
          <div className="figure-choice-row" role="group" aria-label="Figure projection">
            {(["orthographic", "perspective"] as const).map((projection) => (
              <button
                key={projection}
                type="button"
                className={output.projection === projection ? "is-active" : ""}
                aria-pressed={output.projection === projection}
                onClick={() => onOutput({ projection })}
              >
                {projection === "orthographic" ? "Orthographic" : "Perspective"}
              </button>
            ))}
          </div>
        </section>

        <section className="figure-section">
          <span className="figure-section-label">Annotations</span>
          <label className="figure-toggle">
            <span><strong>Selected atom labels</strong><small>{selectedCount > 0 ? `${selectedCount} selected` : "Select atoms first"}</small></span>
            <input
              type="checkbox"
              checked={atomLabels}
              disabled={selectedCount === 0}
              onChange={(event) => onAtomLabels(event.currentTarget.checked)}
            />
          </label>
          <label className="figure-toggle">
            <span><strong>Element legend</strong><small>Visible elements</small></span>
            <input
              type="checkbox"
              checked={elementLegend}
              onChange={(event) => onElementLegend(event.currentTarget.checked)}
            />
          </label>
          <label className="figure-toggle">
            <span><strong>Scale bar</strong><small>Orthographic figures</small></span>
            <input
              type="checkbox"
              checked={Boolean(scaleBar)}
              disabled={output.projection !== "orthographic"}
              onChange={(event) => onScaleBar(event.currentTarget.checked)}
            />
          </label>
          {scaleBar && (
            <label className="figure-scale-length">
              <span>Length</span>
              <input
                type="number"
                min="0.0001"
                step="any"
                value={scaleBar.length}
                onChange={(event) => onScaleBarLength(Number(event.currentTarget.value))}
              />
              <span>Å</span>
            </label>
          )}
        </section>

        <section className="figure-section figure-recipe-actions">
          <span className="figure-section-label">Recipe</span>
          <p>Save this source, frame, scene, and camera as one reproducible view.</p>
          <div>
            <button type="button" onClick={onOpenRecipe}>Open</button>
            <button
              type="button"
              disabled={recipeSaveDisabled}
              title={recipeSaveDisabled ? "Download and reopen the edited structure first" : undefined}
              onClick={onSaveRecipe}
            >Save</button>
          </div>
        </section>
      </div>
      <footer className="export-footer">
        <button type="button" onClick={onClose}>Cancel</button>
        <button className="primary" type="button" disabled={busy} onClick={onExport}>
          {busy ? "Exporting…" : `Export ${output.format === "tiff" ? "TIFF" : "PNG"}`}
        </button>
      </footer>
    </aside>
  );
}
