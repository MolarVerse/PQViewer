import { Icon } from "../Icon";
import type { ViewPreset } from "../RendererScene";
import { formatNumber } from "../app/format";

export function CanvasControls({
  busy,
  viewPreset,
  onFit,
  onView,
}: {
  busy: boolean;
  viewPreset: ViewPreset;
  onFit: () => void;
  onView: (view: ViewPreset) => void;
}) {
  return <div className="canvas-controls" role="toolbar" aria-label="Camera controls">
    <button type="button" disabled={busy} onClick={onFit}>Fit</button>
    {([
      ["perspective", "3D"],
      ["xy", "XY"],
      ["xz", "XZ"],
      ["yz", "YZ"],
    ] as const).map(([view, label]) => <button
      key={view}
      type="button"
      disabled={busy}
      className={viewPreset === view ? "is-active" : ""}
      aria-pressed={viewPreset === view}
      onClick={() => onView(view)}
    >{label}</button>)}
  </div>;
}

export function DropOverlay({ replacing }: { replacing: boolean }) {
  return <div className="drop-overlay" role="status"><div><Icon name="folder" /><strong>{replacing ? "Replace data" : "Open files"}</strong><span>Structures, trajectories, and PQ run bundles</span></div></div>;
}

export function Readout({ label, value }: { label: string; value: string }) {
  return <div className="readout"><span>{label}</span><strong>{value}</strong></div>;
}

export function VectorReadout({ label, values, offset, unit, scale = 1 }: { label: string; values: ArrayLike<number>; offset: number; unit?: string; scale?: number }) {
  return (
    <div className="vector-readout">
      <span>{label}</span>
      <code>
        <i>x</i>{formatNumber(values[offset] * scale)}
        <i>y</i>{formatNumber(values[offset + 1] * scale)}
        <i>z</i>{formatNumber(values[offset + 2] * scale)}
        {unit && <b>{unit}</b>}
      </code>
    </div>
  );
}

export function CenteredState({
  title,
  detail,
  busy = false,
  alert = false,
  action,
  onAction,
}: {
  title: string;
  detail?: string;
  busy?: boolean;
  alert?: boolean;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="centered-state" role={alert ? "alert" : "status"}>
      <div className={busy ? "state-orbit is-busy" : "state-orbit"} aria-hidden="true"><i /><i /><b /></div>
      <h1>{title}</h1>
      {detail && <p>{detail}</p>}
      {action && onAction && <button type="button" onClick={onAction}><Icon name={action === "Open" ? "folder" : "retry"} />{action}</button>}
    </div>
  );
}
