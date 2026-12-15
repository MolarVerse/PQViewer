import type { RenderedSceneInfo } from "../RendererScene";
import { MAX_ATOM_INSTANCES, MAX_PERIODIC_IMAGES } from "../scene/model";
import { ELEMENT_NAMES, ELEMENT_SYMBOLS } from "../scientificSelection";
import type { CellOffset, SceneCapabilities, ScenePresentation } from "../types";
import {
  canUseRepeatCounts,
  repeatCountsFromImages,
  repeatImages,
  sameCellOrigin,
} from "../app/presentationProfiles";

export function ScenePanel({
  presentation,
  capabilities,
  hasMetalLinkerBonds,
  cellAvailable,
  forceAvailable,
  velocityAvailable,
  pbc,
  atomCount,
  elementColors,
  showElementColors,
  onShowElementColors,
  hasHydrogens,
  hasResidueColor,
  hasChainColor,
  structureCellOrigin,
  selectionCellOrigin,
  forceScale,
  velocityScale,
  onPresentation,
  onForceScale,
  onVelocityScale,
}: {
  presentation: ScenePresentation;
  capabilities: SceneCapabilities;
  hasMetalLinkerBonds: boolean;
  cellAvailable: boolean;
  forceAvailable: boolean;
  velocityAvailable: boolean;
  pbc: [boolean, boolean, boolean];
  atomCount: number;
  elementColors?: RenderedSceneInfo["elementColors"];
  showElementColors: boolean;
  onShowElementColors: (show: boolean) => void;
  hasHydrogens: boolean;
  hasResidueColor: boolean;
  hasChainColor: boolean;
  structureCellOrigin: CellOffset | null;
  selectionCellOrigin: CellOffset | null;
  forceScale: number;
  velocityScale: number;
  onPresentation: (change: Partial<ScenePresentation>) => void;
  onForceScale: (scale: number) => void;
  onVelocityScale: (scale: number) => void;
}) {
  const repeatCounts = repeatCountsFromImages(presentation.images, pbc);
  const imageBudget = Math.min(
    MAX_PERIODIC_IMAGES,
    Math.max(1, Math.floor(MAX_ATOM_INSTANCES / Math.max(1, atomCount))),
  );
  const pqCentered = sameCellOrigin(presentation.cellOrigin, [0, 0, 0]);
  const selectionCentered = !pqCentered
    && Boolean(selectionCellOrigin && sameCellOrigin(presentation.cellOrigin, selectionCellOrigin));
  const structureCentered = !pqCentered
    && !selectionCentered
    && Boolean(structureCellOrigin && sameCellOrigin(presentation.cellOrigin, structureCellOrigin));
  const bondCapable = !(
    presentation.mode === "spacefill"
    || presentation.mode === "ribbon"
    || presentation.mode === "polyhedra"
  );
  const periodicSummary = [
    presentation.wrap === "atom"
      ? "Atoms"
      : presentation.wrap === "molecule"
        ? "Molecules"
        : "Unwrapped",
    pqCentered
      ? "PQ-centered"
      : selectionCentered
        ? "Selection-centered"
        : structureCentered
          ? "Structure-centered"
          : "Custom center",
    repeatCounts.reduce((total, value) => total * value, 1) > 1
      ? `${repeatCounts.reduce((total, value) => total * value, 1)} cells`
      : "",
  ].filter(Boolean).join(" · ");
  const setRepeatCount = (axis: number, count: number) => {
    const next = [...repeatCounts] as CellOffset;
    next[axis] = Math.max(1, Math.min(5, Math.round(count)));
    if (!canUseRepeatCounts(next, pbc, atomCount)) return;
    onPresentation({ images: repeatImages(next, pbc) });
  };
  const colorOptions: Array<[ScenePresentation["color"], string]> = [
    ["element", "Element"],
  ];
  if (capabilities.ribbon || presentation.color === "structure") {
    colorOptions.push(["structure", "Secondary structure"]);
  }
  if (hasResidueColor || presentation.color === "residue") {
    colorOptions.push(["residue", "Residue"]);
  }
  if (hasChainColor || presentation.color === "chain") {
    colorOptions.push(["chain", "Chain"]);
  }

  return (
    <div className="scene-panel">
      <section className="workbench-section representation-settings" data-setting-id="view-representation">
        <div className="workbench-section-heading">
          <h3>Representation</h3>
        </div>
        <div className="representation-grid">
          {([
            ["auto-motifs", "Auto motifs", true, ""],
            ["ball-stick", "Ball + stick", true, ""],
            ["spacefill", "Spacefill", true, ""],
            ["licorice", "Licorice", true, ""],
            ["lines", "Lines", true, ""],
            ["ribbon", "Ribbon", capabilities.ribbon, capabilities.ribbonReason],
            ["polyhedra", "Polyhedra", capabilities.polyhedra, capabilities.polyhedraReason],
            ["surface", "Surface", true, ""],
          ] as const).map(([mode, label, available, reason]) => <button
            key={mode}
            type="button"
            className={presentation.mode === mode ? "is-active" : ""}
            aria-pressed={presentation.mode === mode}
            aria-disabled={!available || undefined}
            aria-description={!available ? reason : undefined}
            title={!available ? reason : undefined}
            onClick={() => onPresentation({ mode })}
          >{label}</button>)}
        </div>
      </section>

      <section className="workbench-section atom-display-settings" data-setting-id="view-atoms">
        <div className="workbench-section-heading">
          <h3>Atoms</h3>
        </div>
        {hasHydrogens && (
          <Toggle
            label="Hydrogens"
            checked={presentation.hydrogens}
            onChange={(hydrogens) => onPresentation({ hydrogens })}
          />
        )}
        {colorOptions.length > 1 && (
          <label className="panel-select-row">
            <span>Color</span>
            <select
              value={presentation.color}
              onChange={(event) => onPresentation({
                color: event.target.value as ScenePresentation["color"],
              })}
            >
              {colorOptions.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        )}
        {elementColors && elementColors.length > 0 && (
          <>
            <div className="panel-select-row element-color-row">
              <span>Element colors</span>
              <ElementColors colors={elementColors} />
            </div>
            <Toggle
              label="Show element colors in viewer"
              checked={showElementColors}
              onChange={onShowElementColors}
            />
          </>
        )}
        <VectorScale label="Atom size" value={presentation.atomScale} min={0.4} max={1.8} onChange={(atomScale) => onPresentation({ atomScale })} />
        {bondCapable && (
          <VectorScale label="Bond size" value={presentation.bondScale} min={0.25} max={1.8} onChange={(bondScale) => onPresentation({ bondScale })} />
        )}
      </section>

      <section className="workbench-section display-toggles" data-setting-id="view-layers">
        <div className="workbench-section-heading">
          <h3>Layers</h3>
        </div>
        <Toggle
          label="Bonds"
          checked={bondCapable && presentation.bonds}
          disabled={!bondCapable}
          settingId="view-bonds"
          title={bondCapable ? undefined : "Not used by the current representation"}
          onChange={(bonds) => onPresentation({ bonds })}
        />
        {hasMetalLinkerBonds && bondCapable && presentation.bonds && <Toggle
          label="Metal–linker bonds"
          checked={Boolean(presentation.metalLinkerBonds)}
          onChange={(metalLinkerBonds) => onPresentation({ metalLinkerBonds })}
        />}
        {capabilities.water && <Toggle label="Water" checked={presentation.water !== "hide"} onChange={(shown) => onPresentation({ water: shown ? "show" : "hide" })} />}
        {cellAvailable && <Toggle label="Cell" checked={presentation.cell} onChange={(cell) => onPresentation({ cell })} />}
        {forceAvailable && <Toggle label="Forces" checked={presentation.forces} onChange={(forces) => onPresentation({ forces })} />}
        {forceAvailable && presentation.forces && <VectorScale label="Force scale" value={forceScale} onChange={onForceScale} />}
        {velocityAvailable && <Toggle label="Velocities" checked={presentation.velocities} onChange={(velocities) => onPresentation({ velocities })} />}
        {velocityAvailable && presentation.velocities && <VectorScale label="Velocity scale" value={velocityScale} onChange={onVelocityScale} />}
      </section>

      {cellAvailable && <details className="workbench-section periodic-settings" data-setting-id="view-periodic">
        <summary>
          <span>Periodic cell</span>
          <small>{periodicSummary}</small>
        </summary>
        <div className="periodic-settings-body">
          <span className="periodic-control-label">Coordinates</span>
          <div className="segmented-options periodic-coordinate-options">
          {([
            ["atom", "Atoms"],
            ["molecule", "Molecules"],
            ["unwrapped", "Unwrapped"],
          ] as const).map(([wrap, label]) => <button
            key={wrap}
            type="button"
            className={presentation.wrap === wrap ? "is-active" : ""}
            aria-pressed={presentation.wrap === wrap}
            onClick={() => onPresentation({ wrap })}
          >{label}</button>)}
          </div>

          <span className="periodic-control-label">Center cell</span>
          <div className="segmented-options periodic-center-options">
          <button
            type="button"
            className={pqCentered ? "is-active" : ""}
            aria-pressed={pqCentered}
            onClick={() => onPresentation({ cellOrigin: [0, 0, 0] })}
          >PQ</button>
          <button
            type="button"
            className={structureCentered ? "is-active" : ""}
            aria-pressed={structureCentered}
            disabled={!structureCellOrigin}
            onClick={() => {
              if (structureCellOrigin) onPresentation({ cellOrigin: structureCellOrigin });
            }}
          >Structure</button>
          <button
            type="button"
            className={selectionCentered ? "is-active" : ""}
            aria-pressed={selectionCentered}
            disabled={!selectionCellOrigin}
            title={selectionCellOrigin ? "Center on the selected atoms" : "Select atoms first"}
            onClick={() => {
              if (selectionCellOrigin) onPresentation({ cellOrigin: selectionCellOrigin });
            }}
          >Selection</button>
          </div>

          <div className="periodic-inline-control">
          <span className="periodic-control-label">Mirror</span>
          <div className="periodic-axis-options" aria-label="Mirror cell axes">
            {(["a", "b", "c"] as const).map((axis, index) => <button
              key={axis}
              type="button"
              className={presentation.mirror[index] ? "is-active" : ""}
              aria-label={`Mirror ${axis}`}
              aria-pressed={presentation.mirror[index]}
              onClick={() => onPresentation({
                mirror: presentation.mirror.map((value, current) => (
                  current === index ? !value : value
                )) as [boolean, boolean, boolean],
              })}
            >{axis}</button>)}
          </div>
          </div>

          <div className="periodic-repeat-heading">
          <span className="periodic-control-label">Repeat</span>
          <span>{repeatCounts.reduce((total, value) => total * value, 1)} / {imageBudget} cells</span>
          </div>
          <div className="periodic-repeat-grid">
          {(["a", "b", "c"] as const).map((axis, index) => {
            const count = repeatCounts[index];
            const next = [...repeatCounts] as CellOffset;
            next[index] = count + 1;
            const axisAvailable = pbc[index];
            const nextAllowed = canUseRepeatCounts(next, pbc, atomCount);
            const nextImageCount = next.reduce((total, value) => total * value, 1);
            const increaseTitle = !axisAvailable
              ? `${axis} is not periodic`
              : count >= 5
                ? "Maximum 5 repeats"
                : nextAllowed
                  ? `Repeat ${axis}`
                  : atomCount * nextImageCount > MAX_ATOM_INSTANCES
                    ? `${MAX_ATOM_INSTANCES.toLocaleString()} atom display limit`
                    : `${MAX_PERIODIC_IMAGES} cell display limit`;
            return <div className={!axisAvailable ? "periodic-repeat-row is-disabled" : "periodic-repeat-row"} key={axis}>
              <span>{axis}</span>
              <button
                type="button"
                aria-label={`Decrease ${axis} repeats`}
                disabled={!axisAvailable || count <= 1}
                onClick={() => setRepeatCount(index, count - 1)}
              >−</button>
              <output aria-label={`${axis} repeats`}>{count}×</output>
              <button
                type="button"
                aria-label={`Increase ${axis} repeats`}
                disabled={!axisAvailable || count >= 5 || !nextAllowed}
                title={increaseTitle}
                onClick={() => setRepeatCount(index, count + 1)}
              >+</button>
            </div>;
          })}
          </div>
        </div>
      </details>}

      <section className="workbench-section rendering-settings" data-setting-id="view-rendering">
        <div className="workbench-section-heading">
          <h3>Rendering</h3>
        </div>
        <label className="panel-select-row">
          <span>Quality</span>
          <select
            value={presentation.quality}
            onChange={(event) => onPresentation({
              quality: event.target.value as ScenePresentation["quality"],
            })}
          >
            <option value="auto">Interactive</option>
            <option value="high">High</option>
          </select>
        </label>
      </section>
    </div>
  );
}

function VectorScale({
  label,
  value,
  min = 0.1,
  max = 3,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}) {
  return <label className="vector-scale-row">
    <span>{label}</span>
    <input type="range" min={min} max={max} step={0.05} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    <output>{value.toFixed(1)}×</output>
  </label>;
}

function Toggle({
  label,
  checked,
  disabled = false,
  settingId,
  title,
  onChange,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  settingId?: string;
  title?: string;
  onChange: (checked: boolean) => void;
}) {
  return <div
    className={disabled ? "toggle-row is-disabled" : "toggle-row"}
    data-setting-id={settingId}
    title={title}
  >
    <span>{label}</span>
    <button type="button" role="switch" aria-label={label} aria-checked={checked} disabled={disabled} onClick={() => onChange(!checked)}><i /></button>
  </div>;
}

export function ElementColors({ colors }: { colors: NonNullable<RenderedSceneInfo["elementColors"]> }) {
  return <ul className="element-colors" aria-label="Visible element colors">
    {colors.map(({ number, color }) => (
      <li key={number} title={ELEMENT_NAMES[number]}>
        <i aria-hidden="true" style={{ backgroundColor: color }} />
        {ELEMENT_SYMBOLS[number] || "Unknown"}
      </li>
    ))}
  </ul>;
}
