import { frameArray } from "../api";
import { fractionalStructureCenter } from "../RendererScene";
import { MAX_ATOM_INSTANCES, MAX_PERIODIC_IMAGES } from "../scene/model";
import type {
  AtomSelection,
  CellOffset,
  FrameData,
  Manifest,
  RepresentationMode,
  SceneCapabilities,
  ScenePresentation,
  Topology,
} from "../types";

export type SceneProfile =
  | "auto"
  | "molecule"
  | "protein"
  | "liquid"
  | "crystal"
  | "mof"
  | "trajectory"
  | "custom";

export const defaultPresentation: ScenePresentation = {
  metalLinkerBonds: false,
  mode: "ball-stick",
  water: "show",
  hydrogens: true,
  wrap: "atom",
  images: { min: [0, 0, 0], max: [0, 0, 0] },
  cellOrigin: [0, 0, 0],
  mirror: [false, false, false],
  cell: true,
  bonds: true,
  forces: true,
  velocities: false,
  atomScale: 1,
  bondScale: 1,
  color: "element",
  quality: "auto",
};

export function shouldNormalizePolyhedra(
  mode: RepresentationMode,
  available: boolean | null,
  recipeApplying: boolean,
): boolean {
  return mode === "polyhedra" && available === false && !recipeApplying;
}

export function structureHasHydrogens(topology: Topology | undefined): boolean {
  if (!topology) return false;
  if (topology.atomic_numbers?.some((value) => value === 1)) return true;
  return Boolean(topology.symbols?.some((symbol) => {
    const normalized = symbol.trim().toUpperCase();
    return normalized === "H" || normalized === "D" || normalized === "T";
  }));
}

export function structureHasResidueColor(topology: Topology | undefined): boolean {
  return Boolean(topology?.residues?.some((residue) => (
    residue.category === "amino-acid" || residue.category === "nucleotide"
  )));
}

export function structureHasChainColor(topology: Topology | undefined): boolean {
  const chains = new Set(
    (topology?.residues ?? [])
      .map((residue) => residue.chain_id?.trim())
      .filter((value): value is string => Boolean(value)),
  );
  return chains.size > 1;
}

export function cellOriginForFrame(
  frame: FrameData | null,
  selections?: readonly AtomSelection[],
): CellOffset | null {
  const positions = frameArray(frame, ["positions", "position", "coordinates", "coords"]);
  if (!positions) return null;
  return fractionalStructureCenter(
    frame,
    Math.floor(positions.length / 3),
    selections ?? null,
  );
}

export function sameCellOrigin(
  left: readonly number[],
  right: readonly number[],
): boolean {
  return left.length >= 3
    && right.length >= 3
    && [0, 1, 2].every((axis) => Math.abs(left[axis] - right[axis]) <= 1e-6);
}

export function repeatCountsFromImages(
  images: ScenePresentation["images"],
  pbc: readonly [boolean, boolean, boolean],
): CellOffset {
  return images.min.map((minimum, axis) => (
    pbc[axis]
      ? Math.max(1, Math.min(5, Math.round(Math.abs(images.max[axis] - minimum) + 1)))
      : 1
  )) as CellOffset;
}

export function repeatImages(
  counts: readonly [number, number, number],
  pbc: readonly [boolean, boolean, boolean],
): ScenePresentation["images"] {
  const normalized = counts.map((count, axis) => (
    pbc[axis] ? Math.max(1, Math.min(5, Math.round(count))) : 1
  )) as CellOffset;
  return {
    min: normalized.map((count) => {
      const half = Math.floor((count - 1) / 2);
      return half === 0 ? 0 : -half;
    }) as CellOffset,
    max: normalized.map((count) => Math.ceil((count - 1) / 2)) as CellOffset,
  };
}

export function canUseRepeatCounts(
  counts: readonly [number, number, number],
  pbc: readonly [boolean, boolean, boolean],
  atomCount: number,
): boolean {
  if (counts.some((count) => !Number.isInteger(count) || count < 1 || count > 5)) return false;
  if (counts.some((count, axis) => !pbc[axis] && count !== 1)) return false;
  const imageCount = counts.reduce((total, count) => total * count, 1);
  const imageBudget = Math.min(
    MAX_PERIODIC_IMAGES,
    Math.max(1, Math.floor(MAX_ATOM_INSTANCES / Math.max(1, atomCount))),
  );
  return imageCount <= imageBudget;
}

export function usesPeriodicFigureContext(
  presentation: ScenePresentation,
  pbc: readonly boolean[],
): boolean {
  return pbc.some(Boolean)
    && (presentation.wrap === "atom" || presentation.wrap === "unwrapped")
    && presentation.mode !== "spacefill"
    && presentation.mode !== "ribbon";
}

export function defaultPeriodicPresentation(): Pick<
  ScenePresentation,
  "wrap" | "images" | "cellOrigin" | "mirror"
> {
  return {
    wrap: "atom",
    images: { min: [0, 0, 0], max: [0, 0, 0] },
    cellOrigin: [0, 0, 0],
    mirror: [false, false, false],
  };
}

export function autoProfile(
  capabilities: SceneCapabilities,
  _forceAvailable: boolean,
  _hasSeries: boolean,
): Exclude<SceneProfile, "auto" | "custom"> {
  if (capabilities.ribbon) return "protein";
  if (capabilities.suggestedProfile === "crystal") return "crystal";
  if (capabilities.suggestedProfile === "mof") return "mof";
  return "molecule";
}

export function selectedProfilePresentation(
  selectedProfile: Exclude<SceneProfile, "custom">,
  current: ScenePresentation,
  cellAvailable: boolean,
  forceAvailable: boolean,
  hasSeries: boolean,
  capabilities: SceneCapabilities,
): ScenePresentation {
  const resolved = selectedProfile === "auto"
    ? cellAvailable && capabilities.water && !capabilities.ribbon
      ? "liquid"
      : autoProfile(capabilities, forceAvailable, hasSeries)
    : selectedProfile;
  const view = profilePresentation(resolved, current, cellAvailable, forceAvailable, capabilities);
  return selectedProfile === "auto" && resolved === "mof"
    ? { ...view, mode: "ball-stick", atomScale: 1, bondScale: 1 }
    : view;
}

export function profilePresentation(
  profile: Exclude<SceneProfile, "auto" | "custom">,
  current: ScenePresentation,
  cellAvailable: boolean,
  forceAvailable: boolean,
  capabilities: SceneCapabilities,
): ScenePresentation {
  const unit = { min: [0, 0, 0] as CellOffset, max: [0, 0, 0] as CellOffset };
  if (profile === "protein") return {
    ...current,
    mode: capabilities.ribbon ? "ribbon" : "licorice",
    water: capabilities.water ? "hide" : "show",
    hydrogens: false,
    wrap: "molecule",
    images: unit,
    cell: false,
    bonds: true,
    forces: false,
    velocities: false,
    color: capabilities.ribbon ? "structure" : "element",
  };
  if (profile === "crystal") return {
    ...current,
    mode: capabilities.polyhedra ? "polyhedra" : "ball-stick",
    water: "show",
    hydrogens: true,
    wrap: "atom",
    images: unit,
    cell: cellAvailable,
    bonds: false,
    forces: false,
    velocities: false,
    atomScale: 0.9,
    bondScale: 0.5,
    color: "element",
  };
  if (profile === "liquid") return {
    ...current,
    mode: "ball-stick",
    water: "show",
    hydrogens: true,
    wrap: "molecule",
    images: unit,
    cell: cellAvailable,
    bonds: true,
    forces: false,
    velocities: false,
    color: "element",
  };
  if (profile === "mof") return {
    ...current,
    mode: "lines",
    water: "hide",
    hydrogens: false,
    wrap: cellAvailable ? "atom" : "molecule",
    images: unit,
    cell: cellAvailable,
    bonds: true,
    forces: false,
    velocities: false,
    atomScale: 0.72,
    bondScale: 0.52,
    color: "element",
  };
  if (profile === "trajectory") return {
    ...current,
    mode: "ball-stick",
    water: "show",
    hydrogens: true,
    wrap: cellAvailable ? "atom" : "none",
    images: unit,
    cell: cellAvailable,
    bonds: true,
    forces: forceAvailable,
    velocities: false,
    color: "element",
  };
  return {
    ...current,
    mode: "ball-stick",
    water: "show",
    hydrogens: true,
    wrap: "molecule",
    images: unit,
    cell: false,
    bonds: true,
    forces: false,
    velocities: false,
    color: "element",
  };
}

export function compatibleManifestGrowth(
  previous: Manifest | null,
  next: Manifest,
): boolean {
  if (
    !previous
    || next.frame_count < previous.frame_count
    || next.topology.atom_count !== previous.topology.atom_count
    || previous.source?.kind !== next.source?.kind
    || previous.source?.path !== next.source?.path
    || JSON.stringify(previous.source?.slice ?? null) !== JSON.stringify(next.source?.slice ?? null)
  ) {
    return false;
  }
  const previousElements = previous.topology.atomic_numbers
    ?? previous.topology.symbols
    ?? [];
  const nextElements = next.topology.atomic_numbers
    ?? next.topology.symbols
    ?? [];
  if (
    previousElements.length !== nextElements.length
    || previousElements.some((value, index) => value !== nextElements[index])
  ) {
    return false;
  }
  const sourceIdentity = (manifest: Manifest) => (
    manifest.source?.segments?.map((segment) => ({
      source_id: segment.source_id,
      kind: segment.kind,
      path: segment.path ?? null,
      input: segment.input ?? null,
      files: segment.files ?? null,
    })) ?? []
  );
  return JSON.stringify(sourceIdentity(previous)) === JSON.stringify(sourceIdentity(next));
}

export function initialPresentation(): ScenePresentation {
  try {
    const parsed = JSON.parse(window.localStorage.getItem("pqviewer-presentation") ?? "null") as Partial<ScenePresentation> | null;
    if (!parsed || typeof parsed !== "object") return defaultPresentation;
    const modes: RepresentationMode[] = [
      "auto-motifs",
      "ball-stick",
      "spacefill",
      "licorice",
      "lines",
      "ribbon",
      "polyhedra",
      "surface",
    ];
    return {
      mode: modes.includes(parsed.mode as RepresentationMode) ? parsed.mode as RepresentationMode : defaultPresentation.mode,
      water: parsed.water === "hide" ? "hide" : "show",
      hydrogens: defaultPresentation.hydrogens,
      wrap: defaultPresentation.wrap,
      images: defaultPresentation.images,
      cellOrigin: [0, 0, 0],
      mirror: [false, false, false],
      cell: typeof parsed.cell === "boolean" ? parsed.cell : defaultPresentation.cell,
      bonds: typeof parsed.bonds === "boolean" ? parsed.bonds : defaultPresentation.bonds,
      forces: typeof parsed.forces === "boolean" ? parsed.forces : defaultPresentation.forces,
      velocities: typeof parsed.velocities === "boolean" ? parsed.velocities : defaultPresentation.velocities,
      atomScale: defaultPresentation.atomScale,
      bondScale: defaultPresentation.bondScale,
      color: defaultPresentation.color,
      quality: defaultPresentation.quality,
    };
  } catch {
    return defaultPresentation;
  }
}
