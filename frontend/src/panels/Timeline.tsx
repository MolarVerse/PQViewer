import { useState } from "react";
import type { ReactNode } from "react";
import { Icon } from "../Icon";
import type { PlaybackMode } from "../trajectory";
import { frameMarkLabel } from "../trajectoryStudy";
import type { FrameMark, TrackingMode } from "../trajectoryStudy";
import type { DisplaySeries, FrameData } from "../types";
import { compactFrameNumber, displayUnit, formatNumber, withUnit } from "../app/format";

const timeDisplayUnits = ["source", "fs", "ps", "ns"] as const;

type TimeDisplayUnit = typeof timeDisplayUnits[number];

const secondsPerUnit = new Map([
  ["s", 1], ["ms", 1e-3], ["µs", 1e-6], ["us", 1e-6],
  ["ns", 1e-9], ["ps", 1e-12], ["fs", 1e-15],
]);

function frameTimeUnit(frame: FrameData | null): string | undefined {
  return displayUnit(frame?.header.frame_key?.time_unit ?? frame?.header.scalar_units?.time)?.trim();
}

export function Timeline({
  refreshControl,
  busy,
  frameCount,
  frameIndex,
  displayedFrameIndex,
  playing,
  canPlay,
  frameError,
  frame,
  fps,
  stride,
  mode,
  optionsOpen,
  bookmarks,
  reference,
  currentBookmarked,
  propertySeries,
  analysisAvailable,
  trackingAvailable,
  trackingMode,
  onFrame,
  onPlay,
  onFps,
  onStride,
  onOptionsOpen,
  onToggleBookmark,
  onSetReference,
  onClearReference,
  onGoToReference,
  onProperty,
  onAnalyze,
  onTracking,
  onMode,
}: {
  refreshControl?: ReactNode;
  busy: boolean;
  frameCount: number;
  frameIndex: number;
  displayedFrameIndex: number;
  playing: boolean;
  canPlay: boolean;
  frameError: string;
  frame: FrameData | null;
  fps: number;
  stride: number;
  mode: PlaybackMode;
  optionsOpen: boolean;
  bookmarks: readonly FrameMark[];
  reference: FrameMark | null;
  currentBookmarked: boolean;
  propertySeries: readonly DisplaySeries[];
  analysisAvailable: boolean;
  trackingAvailable: boolean;
  trackingMode: TrackingMode;
  onFrame: (index: number) => void;
  onPlay: () => void;
  onFps: (fps: number) => void;
  onStride: (stride: number) => void;
  onOptionsOpen: (open: boolean) => void;
  onToggleBookmark: () => void;
  onSetReference: () => void;
  onClearReference: () => void;
  onGoToReference: () => void;
  onProperty: (series: DisplaySeries) => void;
  onAnalyze: (view: "rdf" | "coordination") => void;
  onTracking: (mode: TrackingMode) => void;
  onMode: (mode: PlaybackMode) => void;
}) {
  const displayedFrame = String(displayedFrameIndex + 1).padStart(String(frameCount).length, "0");
  const requestedFrame = String(frameIndex + 1).padStart(String(frameCount).length, "0");
  const showRequestedFrame = !playing && displayedFrameIndex !== frameIndex;
  const frameLabel = !showRequestedFrame
    ? `${displayedFrame} / ${frameCount}`
    : `${displayedFrame} → ${requestedFrame}`;
  const compactFrameLabel = !showRequestedFrame
    ? `${compactFrameNumber(displayedFrameIndex + 1)} / ${compactFrameNumber(frameCount)}`
    : `${compactFrameNumber(displayedFrameIndex + 1)} → ${compactFrameNumber(frameIndex + 1)}`;
  const [timeDisplayUnit, setTimeDisplayUnit] = useState<TimeDisplayUnit>("source");
  const timeUnit = frameTimeUnit(frame);
  const canConvertTime = timeUnit !== undefined && secondsPerUnit.has(timeUnit)
    && numericFrameMetadata(frame, "time") !== null;
  const metadata = frameMetadata(frame, timeDisplayUnit);

  return (
    <section className={`timeline is-compact${busy ? " is-busy" : ""}`} aria-label="Trajectory controls">
      <div className="transport-row">
        <div className="transport-buttons">
          <button type="button" className="transport-button" onClick={() => onFrame(0)} disabled={busy || frameIndex === 0} aria-label="First frame">
            <Icon name="first" />
          </button>
          <button type="button" className="transport-button" onClick={() => onFrame(frameIndex - 1)} disabled={busy || frameIndex === 0} aria-label="Previous frame">
            <Icon name="back" />
          </button>
          <button type="button" className="play-button" onClick={onPlay} disabled={busy || !canPlay} aria-label={playing ? "Pause" : "Play"}>
            <Icon name={playing ? "pause" : "play"} />
          </button>
          <button type="button" className="transport-button" onClick={() => onFrame(frameIndex + 1)} disabled={busy || frameIndex === frameCount - 1} aria-label="Next frame">
            <Icon name="next" />
          </button>
          <button type="button" className="transport-button" onClick={() => onFrame(frameCount - 1)} disabled={busy || frameIndex === frameCount - 1} aria-label="Last frame">
            <Icon name="last" />
          </button>
        </div>
        <div className="scrubber-shell">
          <label className="scrubber">
            <span className="sr-only">Frame</span>
            <input
              type="range"
              min={0}
              max={Math.max(frameCount - 1, 0)}
              value={playing ? displayedFrameIndex : frameIndex}
              disabled={busy}
              onChange={(event) => onFrame(Number(event.target.value))}
            />
          </label>
          {(bookmarks.length > 0 || reference) && (
            <div className="trajectory-marker-rail">
              {bookmarks.map((mark) => <button
                key={`${mark.key.source_id}:${mark.key.segment_index}:${mark.key.source_index}`}
                type="button"
                className="trajectory-marker is-bookmark"
                style={{ left: `${frameMarkPercent(mark.index, frameCount)}%` }}
                aria-label={`Go to ${frameMarkLabel(mark)}`}
                title={frameMarkLabel(mark)}
                onClick={() => onFrame(mark.index)}
              />)}
              {reference && <button
                type="button"
                className="trajectory-marker is-reference"
                style={{ left: `${frameMarkPercent(reference.index, frameCount)}%` }}
                aria-label={`Go to reference · ${frameMarkLabel(reference)}`}
                title={`Reference · ${frameMarkLabel(reference)}`}
                onClick={onGoToReference}
              />}
            </div>
          )}
        </div>
        {!frameError && <output
            className="frame-counter"
            aria-label={!showRequestedFrame
              ? `Frame ${displayedFrameIndex + 1} of ${frameCount}`
              : `Showing frame ${displayedFrameIndex + 1}; loading frame ${frameIndex + 1}`}
          >
            <span className="frame-counter-full">{frameLabel}</span>
            <span className="frame-counter-compact" aria-hidden="true">{compactFrameLabel}</span>
          </output>}
        {metadata && <span className="frame-metadata" title={metadata}>{metadata}</span>}
        {frameError && <span className="frame-error" title={frameError} aria-label="Frame unavailable">
          <span className="frame-error-full">Frame error</span>
          <span className="frame-error-compact" aria-hidden="true">Error</span>
        </span>}
        {refreshControl}
        <details
          className="timeline-options"
          open={optionsOpen}
          onToggle={(event) => onOptionsOpen(event.currentTarget.open)}
        >
          <summary aria-label="Playback options"><Icon name="more" /></summary>
          <div>
            <span className="section-label">Frame</span>
            <div className="timeline-action-list">
              <button type="button" onClick={onToggleBookmark}>
                {currentBookmarked ? "Remove bookmark" : "Bookmark frame"}
              </button>
              <button type="button" onClick={onSetReference}>Set as reference</button>
              {reference && <>
                <button type="button" onClick={onGoToReference}>Go to reference</button>
                <button type="button" onClick={onClearReference}>Clear reference</button>
                <button
                  type="button"
                  disabled={!trackingAvailable}
                  onClick={() => onTracking("displacement")}
                >
                  {trackingMode === "displacement" ? "Hide displacement" : "Show displacement"}
                </button>
              </>}
            </div>
            {bookmarks.length > 0 && <>
              <span className="section-label">Bookmarks</span>
              <div className="timeline-action-list">
                {bookmarks.map((mark) => <button
                  key={`bookmark-action:${mark.key.source_id}:${mark.key.segment_index}:${mark.key.source_index}`}
                  type="button"
                  onClick={() => onFrame(mark.index)}
                >{frameMarkLabel(mark)}</button>)}
              </div>
            </>}
            {propertySeries.length > 0 && <>
              <span className="section-label">Plot</span>
              <div className="timeline-action-list">
                {propertySeries.map((series) => <button
                  key={series.name}
                  type="button"
                  onClick={() => onProperty(series)}
                >{series.label}</button>)}
              </div>
            </>}
            {analysisAvailable && <>
              <span className="section-label">Pair analysis</span>
              <div className="timeline-action-list">
                <button type="button" onClick={() => onAnalyze("rdf")}>Pair distribution</button>
                <button type="button" onClick={() => onAnalyze("coordination")}>Coordination</button>
              </div>
            </>}
            <span className="section-label">Playback</span>
            <label><span>Speed</span><select value={fps} onChange={(event) => onFps(Number(event.target.value))}>
              {[1, 5, 10, 12, 15, 24, 30, 60].map((value) => <option key={value} value={value}>{value} fps</option>)}
            </select></label>
            <label><span>Stride</span><select value={stride} onChange={(event) => onStride(Number(event.target.value))}>
              {[1, 2, 5, 10].map((value) => <option key={value} value={value}>{value} frame{value === 1 ? "" : "s"}</option>)}
            </select></label>
            {canConvertTime && <label><span>Time unit</span>
              <select aria-label="Time unit" value={timeDisplayUnit} onChange={(event) => {
                const unit = timeDisplayUnits.find((value) => value === event.target.value);
                if (unit) setTimeDisplayUnit(unit);
              }}>
                {timeDisplayUnits.map((unit) => <option key={unit} value={unit}>
                  {unit === "source" ? `Source (${timeUnit})` : unit}
                </option>)}
              </select>
            </label>}
            <div className="segmented-options">
              {([
                ["once", "Once"],
                ["loop", "Loop"],
                ["rock", "Rock"],
              ] as const).map(([value, label]) => <button
                key={value}
                type="button"
                className={mode === value ? "is-active" : ""}
                aria-pressed={mode === value}
                onClick={() => onMode(value)}
              >{label}</button>)}
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export function frameMetadata(frame: FrameData | null, displayTimeUnit: TimeDisplayUnit = "source"): string {
  const stepValue = numericFrameMetadata(frame, "step");
  const timeValue = numericFrameMetadata(frame, "time");
  const step = stepValue === null ? "" : `step ${formatNumber(stepValue)}`;
  let timeUnit = frameTimeUnit(frame);
  let displayedTime = timeValue;
  if (timeValue !== null && timeUnit && displayTimeUnit !== "source" && displayTimeUnit !== timeUnit) {
    const sourceScale = secondsPerUnit.get(timeUnit);
    const targetScale = secondsPerUnit.get(displayTimeUnit);
    if (sourceScale && targetScale) {
      const converted = timeValue * (sourceScale / targetScale);
      if (Number.isFinite(converted)) {
        displayedTime = converted;
        timeUnit = displayTimeUnit;
      }
    }
  }
  const time = displayedTime === null ? "" : `t ${withUnit(formatNumber(displayedTime), timeUnit)}`;
  return [step, time].filter(Boolean).join(" · ");
}

function numericFrameMetadata(frame: FrameData | null, key: "step" | "time"): number | null {
  const primary = frame?.header[key];
  if (typeof primary === "number" && Number.isFinite(primary)) return primary;
  const scalar = frame?.header.scalars?.[key] ?? frame?.header.frame_key?.[key];
  return typeof scalar === "number" && Number.isFinite(scalar) ? scalar : null;
}

export function frameMarkPercent(index: number, frameCount: number): number {
  if (frameCount <= 1) return 0;
  return Math.max(0, Math.min(100, index / (frameCount - 1) * 100));
}
