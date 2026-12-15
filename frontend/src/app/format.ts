import { ELEMENT_SYMBOLS, hillFormula } from "../scientificSelection";
import type { ScientificSelectionScope } from "../scientificSelection";
import type { PlotShelfData } from "../trajectoryStudy";
import type { AtomSelection, FrameData, Manifest, RepresentationMode } from "../types";

export function compactFrameNumber(value: number): string {
  const rounded = Math.max(0, Math.round(value));
  if (rounded < 10_000) return String(rounded);
  const [scale, suffix] = rounded >= 1_000_000_000
    ? [1_000_000_000, "B"] as const
    : rounded >= 1_000_000
      ? [1_000_000, "M"] as const
      : [1_000, "k"] as const;
  const scaled = rounded / scale;
  return `${Number(scaled.toFixed(scaled >= 10 ? 0 : 1))}${suffix}`;
}

export function frameCountLabel(value: number): string {
  const count = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  return `${count.toLocaleString()} ${count === 1 ? "frame" : "frames"}`;
}

export function atomCountLabel(value: number): string {
  return `${value.toLocaleString()} ${value === 1 ? "atom" : "atoms"}`;
}

export function noticeDurationMs(value: string): number {
  return Math.min(10_000, Math.max(4_200, value.length * 70));
}

export function meaningfulResidueId(
  residueIds: readonly (number | string)[] | undefined,
  atom: number | null,
): string | null {
  if (
    atom === null
    || !Number.isInteger(atom)
    || atom < 0
    || !residueIds
    || atom >= residueIds.length
  ) {
    return null;
  }
  const meaningful = residueIds.some((value) => {
    const normalized = String(value).trim();
    return normalized !== "" && normalized !== "0";
  });
  const current = String(residueIds[atom]).trim();
  return meaningful && current !== "" ? current : null;
}

export function scopeLabel(scope: ScientificSelectionScope): string {
  return {
    atom: "Atom",
    element: "Element",
    molecule: "Molecule",
    residue: "Residue",
    component: "Connected component",
  }[scope];
}

export function arrayUnit(frame: FrameData | null, manifest: Manifest, name: string): string | undefined {
  const normalized = normalizeName(name);
  const descriptor = frame?.header.arrays.find((entry) => normalizeName(entry.name) === normalized);
  const property = Object.entries(manifest.properties ?? {}).find(([key]) => normalizeName(key) === normalized)?.[1];
  return displayUnit(descriptor?.unit ?? property?.unit);
}

export function displayUnit(unit: string | null | undefined): string | undefined {
  if (!unit) return undefined;
  return unit.replace(/angstrom/gi, "Å").replace(/Angstrom/g, "Å");
}

export function withUnit(value: string, unit: string | undefined): string {
  return unit ? `${value} ${unit}` : value;
}

export function atomSymbol(manifest: Manifest, index: number): string {
  return manifest.topology.symbols?.[index] ?? ELEMENT_SYMBOLS[manifest.topology.atomic_numbers?.[index] ?? 0] ?? "X";
}

export function atomSelectionLabel(manifest: Manifest, selection: AtomSelection): string {
  const atom = `${atomSymbol(manifest, selection.atom)}${selection.atom + 1}`;
  const image = selection.image
    .map((value, axis) => {
      if (value === 0) return "";
      const sign = value > 0 ? "+" : "−";
      const magnitude = Math.abs(value) === 1 ? "" : Math.abs(value);
      return `${sign}${magnitude}${"abc"[axis]}`;
    })
    .join("");
  return image ? `${atom} (${image})` : atom;
}

export function normalizeName(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const absolute = Math.abs(value);
  if (absolute !== 0 && (absolute >= 10000 || absolute < 0.001)) return value.toExponential(3);
  return new Intl.NumberFormat("en", { maximumFractionDigits: 4 }).format(value);
}

export function message(error: unknown): string {
  return error instanceof Error ? error.message : "Unexpected error";
}

export function representationLabel(mode: RepresentationMode): string {
  return ({
    "ball-stick": "Ball + stick",
    spacefill: "Spacefill",
    licorice: "Licorice",
    lines: "Lines",
    ribbon: "Ribbon",
    "auto-motifs": "Auto motifs",
    polyhedra: "Polyhedra",
    surface: "Surface",
  } as const)[mode];
}

export function safeFileBase(name: string | undefined, fallback: string): string {
  return (name ?? fallback)
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9._-]+/gi, "-")
    .replace(/^-+|-+$/g, "") || fallback;
}

export function measurementUnitLabel(unit: "angstrom" | "degree"): string {
  return unit === "angstrom" ? "Å" : "°";
}

export function measurementFileName(
  name: string | undefined,
  kind: "distance" | "angle" | "dihedral",
  extension: "csv" | "svg" | "pdf",
): string {
  return `${safeFileBase(name, "trajectory")}-${kind}.${extension}`;
}

export function plotFileName(
  name: string | undefined,
  plot: PlotShelfData,
  extension: "csv" | "svg" | "pdf",
): string {
  const kind = plot.kind === "comparison"
    ? "measurements"
    : plot.kind === "rdf"
      ? "pair-analysis"
      : safeFileBase(plot.lines[0]?.label, plot.kind);
  return `${safeFileBase(name, "trajectory")}-${kind}.${extension}`;
}

export function frameDraftKey(
  coordinateMode: "source" | "unwrapped",
  frameIndex: number,
): string {
  return `${coordinateMode}:${frameIndex}`;
}

export function structureFormula(manifest: Manifest): string {
  const atomicNumbers = manifest.topology.atomic_numbers
    ?? manifest.topology.symbols?.map((symbol) => (
      ELEMENT_SYMBOLS.findIndex((candidate) => candidate.toLowerCase() === symbol.toLowerCase())
    ))
    ?? [];
  return hillFormula(atomicNumbers) || "—";
}

export function periodicAxesLabel(pbc: readonly boolean[]): string {
  const axes = pbc.slice(0, 3).map((value, index) => value ? "abc"[index] : "").join("");
  return `PBC ${axes || "off"}`;
}

export function structureFileName(name: string, frameIndex: number): string {
  const suffix = frameIndex > 0 ? `.frame-${frameIndex + 1}` : "";
  return `${safeFileBase(name, "structure")}${suffix}.extxyz`;
}
