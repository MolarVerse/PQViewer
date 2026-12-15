// Scene helpers shared by both renderers; kept apart so the three.js renderer can load on demand.
import * as THREE from "three";
import {
  DISPLAY_COORDINATION_CENTERS,
  hasCoordinationPolyhedra,
  preferredCoordinationCenterAtomicNumbers,
  prepareCoordinationPolyhedraTopology,
  type CoordinationPolyhedraInput,
  type PreparedCoordinationPolyhedraTopology,
} from "./scene/polyhedra";
import {
  backboneResidues,
  detectWaterAtoms,
  framePbc,
  hasFrameCell,
  imageTranslation,
  prepareScene,
} from "./scene/model";
import type { PreparedScene, PreparedTopology } from "./scene/model";
import type { AtomSelection, CellOffset, FrameData, Manifest, SceneCapabilities } from "./types";
import type { RenderPresentation as ScenePresentation } from "./scene/autoMotifs";

export const MAX_TRAIL_ATOMS = 16;
export const MAX_TRAIL_POINTS = 512;
export const MAX_DISPLACEMENT_ATOMS = 32;
export const POLYHEDRA_REQUIREMENT =
  "Requires a supported center with 3+ bonded ligands";

export interface PreparedPolyhedraRequest {
  input: CoordinationPolyhedraInput;
  maxCenters: number;
  centerAtomicNumbers: readonly number[];
  topology?: PreparedCoordinationPolyhedraTopology;
}

export interface AtomTrailOverlay {
  id: string;
  atom: number;
  image: CellOffset;
  points: Float32Array;
}

export function isAdditivePick(
  event: Pick<PointerEvent, "pointerType" | "shiftKey" | "metaKey" | "ctrlKey">,
): boolean {
  return event.pointerType === "touch"
    || event.pointerType === "pen"
    || event.shiftKey
    || event.metaKey
    || event.ctrlKey;
}
export const MIN_AUTO_MOF_ATOMS = 32;

export function sceneCapabilities(
  manifest: Manifest,
  frame: FrameData | null,
  presentation?: ScenePresentation,
  preparedTopology?: PreparedTopology | null,
  preparedScene?: PreparedScene | null,
): SceneCapabilities {
  // A prepared scene already knows its water; inferring bonds again costs O(N²) per frame.
  const model = preparedScene ?? (presentation
    ? prepareScene(manifest, frame, presentation, preparedTopology)
    : null);
  const water = (model?.waterAtoms ?? detectWaterAtoms(manifest, frame)).size > 0;
  const ribbon = backboneResidues(manifest).length >= 3;
  const periodic = hasFrameCell(frame) && framePbc(frame).some(Boolean);
  return buildSceneCapabilities(
    manifest,
    water,
    ribbon,
    Boolean(model && hasRenderablePolyhedra(model)),
    periodic,
  );
}

export function buildSceneCapabilities(
  manifest: Manifest,
  water: boolean,
  ribbon: boolean,
  polyhedra: boolean,
  periodic: boolean,
): SceneCapabilities {
  const alkalis = new Set(["Li", "Na", "K", "Rb", "Cs"]);
  const halogens = new Set(["F", "Cl", "Br", "I"]);
  const elements = new Set(manifest.topology.symbols);
  const alkaliHalide = elements.size === 2
    && [...elements].some((symbol) => alkalis.has(symbol))
    && [...elements].some((symbol) => halogens.has(symbol));
  let ribbonReason = "Backbone available";
  if (!ribbon) {
    ribbonReason = manifest.topology.residues?.length && manifest.topology.atom_names?.length
      ? "Three complete backbone residues required"
      : "Open a PDB or another structure with backbone residue and atom names; plain XYZ has no backbone metadata";
  }
  return {
    water,
    ribbon,
    ribbonReason,
    polyhedra,
    polyhedraReason: polyhedra
      ? "Coordination centers available"
      : POLYHEDRA_REQUIREMENT,
    suggestedProfile: ribbon
      ? "protein"
      : alkaliHalide
        ? "molecule"
        : polyhedra
          ? "crystal"
          : periodic && !water && manifest.topology.atom_count >= MIN_AUTO_MOF_ATOMS
            ? "mof"
            : "molecule",
  };
}

export function alignedTrailSegments(
  model: Pick<
    PreparedScene,
    "count" | "positions" | "baseImages" | "basis" | "displayTransform"
  >,
  overlay: AtomTrailOverlay,
): Float32Array {
  if (
    !Number.isSafeInteger(overlay.atom)
    || overlay.atom < 0
    || overlay.atom >= model.count
    || overlay.image.length !== 3
    || !overlay.image.every(Number.isInteger)
    || overlay.points.length < 6
    || overlay.points.length % 3 !== 0
  ) {
    return new Float32Array();
  }
  const pointCount = Math.min(
    MAX_TRAIL_POINTS,
    Math.floor(overlay.points.length / 3),
  );
  const firstPoint = Math.floor(overlay.points.length / 3) - pointCount;
  const lastOffset = overlay.points.length - 3;
  const last = new THREE.Vector3().fromArray(overlay.points, lastOffset);
  if (![last.x, last.y, last.z].every(Number.isFinite)) return new Float32Array();
  const anchor = selectedDisplayedPosition(model, overlay.atom, overlay.image);
  if (!anchor) return new Float32Array();
  const aligned: THREE.Vector3[] = [];
  const point = new THREE.Vector3();
  for (let index = firstPoint; index < firstPoint + pointCount; index += 1) {
    point.fromArray(overlay.points, index * 3);
    if (![point.x, point.y, point.z].every(Number.isFinite)) {
      aligned.push(new THREE.Vector3(Number.NaN, Number.NaN, Number.NaN));
      continue;
    }
    aligned.push(
      point.clone()
        .sub(last)
        .applyMatrix3(model.displayTransform)
        .add(anchor),
    );
  }
  const segments: number[] = [];
  for (let index = 1; index < aligned.length; index += 1) {
    const from = aligned[index - 1];
    const to = aligned[index];
    if (
      ![from.x, from.y, from.z, to.x, to.y, to.z].every(Number.isFinite)
    ) continue;
    segments.push(...from.toArray(), ...to.toArray());
  }
  return new Float32Array(segments);
}

export function selectedDisplayedPosition(
  model: Pick<
    PreparedScene,
    "count" | "positions" | "baseImages" | "basis"
  >,
  atom: number,
  image: CellOffset,
): THREE.Vector3 | null {
  if (
    !Number.isSafeInteger(atom)
    || atom < 0
    || atom >= model.count
    || image.length !== 3
    || !image.every(Number.isInteger)
  ) return null;
  const point = new THREE.Vector3().fromArray(model.positions, atom * 3);
  if (!model.basis) return point;
  const offset = atom * 3;
  const relative: CellOffset = [
    image[0] - (model.baseImages[offset] ?? 0),
    image[1] - (model.baseImages[offset + 1] ?? 0),
    image[2] - (model.baseImages[offset + 2] ?? 0),
  ];
  return point.add(imageTranslation(relative, model.basis));
}

// The coordination topology depends on bonds and visible atoms, not on positions.
const polyhedraTopologies = new WeakMap<object, WeakMap<object, PreparedCoordinationPolyhedraTopology>>();

export function hasRenderablePolyhedra(model: PreparedScene): boolean {
  const request = polyhedraRequest(model);
  let byVisible = polyhedraTopologies.get(model.bonds);
  if (!byVisible) {
    byVisible = new WeakMap();
    polyhedraTopologies.set(model.bonds, byVisible);
  }
  let topology = byVisible.get(model.visibleAtoms);
  if (!topology) {
    topology = prepareCoordinationPolyhedraTopology(
      request.input,
      {
        maxCenters: request.maxCenters,
        centerAtomicNumbers: request.centerAtomicNumbers,
      },
    );
    byVisible.set(model.visibleAtoms, topology);
  }
  return hasCoordinationPolyhedra(
    request.input,
    {
      maxCenters: request.maxCenters,
      centerAtomicNumbers: request.centerAtomicNumbers,
    },
    topology,
  );
}

export function polyhedraRequest(model: PreparedScene): PreparedPolyhedraRequest {
  const bonds = model.visibleAtoms.length === model.count
    ? model.bonds
    : visibleBonds(model);
  const input = polyhedraInput(model, bonds);
  return {
    input,
    maxCenters: DISPLAY_COORDINATION_CENTERS,
    centerAtomicNumbers: preferredCoordinationCenterAtomicNumbers(input),
  };
}

export function polyhedraInput(
  model: PreparedScene,
  bonds: CoordinationPolyhedraInput["bonds"],
): CoordinationPolyhedraInput {
  return {
    positions: model.positions,
    atomicNumbers: model.atomicNumbers,
    bonds,
    basis: model.basis,
    pbc: model.pbc,
  };
}

export function visibleBonds(
  model: PreparedScene,
): CoordinationPolyhedraInput["bonds"] {
  const visibleAtoms = new Set(model.visibleAtoms);
  return model.bonds.filter(([left, right]) => (
    visibleAtoms.has(left) && visibleAtoms.has(right)
  ));
}

export interface KeyboardAtomCursor {
  selection: AtomSelection;
  instance: number;
}

export function nextKeyboardAtomCursor(
  instanceToAtom: Uint32Array,
  instanceImages: Int8Array,
  current: AtomSelection | null,
  currentInstance: number | null,
  direction: number,
  baseImages: Int32Array = new Int32Array(),
): KeyboardAtomCursor | null {
  const count = Math.min(instanceToAtom.length, Math.floor(instanceImages.length / 3));
  if (count === 0) return null;
  let currentIndex = currentInstance !== null && selectionMatchesInstance(
      instanceToAtom,
      instanceImages,
      currentInstance,
      current,
      baseImages,
    )
    ? currentInstance
    : -1;
  if (currentIndex < 0 && current) {
    for (let instance = 0; instance < count; instance += 1) {
      if (!selectionMatchesInstance(
        instanceToAtom,
        instanceImages,
        instance,
        current,
        baseImages,
      )) continue;
      currentIndex = instance;
      break;
    }
  }
  const instance = direction === 0
    ? currentIndex >= 0 ? currentIndex : 0
    : currentIndex >= 0
      ? (currentIndex + Math.sign(direction) + count) % count
      : direction < 0 ? count - 1 : 0;
  const selection = atomSelectionForInstance(
    instanceToAtom,
    instanceImages,
    instance,
    baseImages,
  );
  return selection ? { selection, instance } : null;
}

export function selectionMatchesInstance(
  instanceToAtom: Uint32Array,
  instanceImages: Int8Array,
  instance: number,
  selection: AtomSelection | null,
  baseImages: Int32Array = new Int32Array(),
): boolean {
  if (
    !selection
    || !Number.isInteger(instance)
    || instance < 0
    || instance >= instanceToAtom.length
  ) return false;
  const offset = instance * 3;
  const atomOffset = instanceToAtom[instance] * 3;
  return offset + 2 < instanceImages.length
    && instanceToAtom[instance] === selection.atom
    && (baseImages[atomOffset] ?? 0) + instanceImages[offset] === selection.image[0]
    && (baseImages[atomOffset + 1] ?? 0) + instanceImages[offset + 1] === selection.image[1]
    && (baseImages[atomOffset + 2] ?? 0) + instanceImages[offset + 2] === selection.image[2];
}

export function atomSelectionForInstance(
  instanceToAtom: Uint32Array,
  instanceImages: Int8Array,
  instance: number,
  baseImages: Int32Array = new Int32Array(),
): AtomSelection | null {
  if (!Number.isInteger(instance) || instance < 0 || instance >= instanceToAtom.length) return null;
  const imageOffset = instance * 3;
  if (imageOffset + 2 >= instanceImages.length) return null;
  const atom = instanceToAtom[instance];
  const atomOffset = atom * 3;
  return {
    atom,
    image: [
      (baseImages[atomOffset] ?? 0) + instanceImages[imageOffset],
      (baseImages[atomOffset + 1] ?? 0) + instanceImages[imageOffset + 1],
      (baseImages[atomOffset + 2] ?? 0) + instanceImages[imageOffset + 2],
    ],
  };
}
