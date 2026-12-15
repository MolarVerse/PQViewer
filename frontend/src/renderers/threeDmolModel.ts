import * as THREE from "three";
import type { SceneSelectionContext } from "../scientificSelection";
import { ELEMENT_SYMBOLS } from "../scientificSelection";
import {
  cellImageCorners,
  covalentRadius,
  directBondTest,
  displayedBondPairs,
  imageTranslation,
  minimumImageBondShift,
  periodicBondSegments,
  sceneBondSegments,
  unwrapPointNear,
} from "../scene/model";
import type {
  PreparedScene,
  Segment,
} from "../scene/model";
import {
  inferProteinSecondaryStructure,
  type ProteinCartoonResidue,
  type ProteinSecondaryStructure,
} from "../scene/ribbon";
import type {
  AtomSelection,
  CellOffset,
  Manifest,
  ScenePresentation,
} from "../types";

export interface DmolAtomRecord {
  x: number;
  y: number;
  z: number;
  elem: string;
  atom: string;
  serial: number;
  bonds: number[];
  bondOrder: number[];
  color: string;
  chain?: string;
  resi?: number;
  resn?: string;
  icode?: string;
  hetflag?: boolean;
  ss?: "c" | "h" | "s";
  ssbegin?: boolean;
  ssend?: boolean;
  properties: {
    pqAtom: number;
    pqImageA: number;
    pqImageB: number;
    pqImageC: number;
  };
}

export interface DmolScenePlan {
  atoms: DmolAtomRecord[];
  selections: AtomSelection[];
  bondCount: number;
  shapeBondSegments: Segment[];
  boundaryBondCount: number;
  cellSegments: Segment[];
  collisionSegments: Segment[];
  layoutKey: string;
}

const CELL_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 2],
  [0, 4],
  [1, 3],
  [1, 5],
  [2, 3],
  [2, 6],
  [3, 7],
  [4, 5],
  [4, 6],
  [5, 7],
  [6, 7],
];

const ELEMENT_COLORS: Record<number, string> = {
  1: "#F7F7F4",
  2: "#D8F2F2",
  3: "#B889DF",
  4: "#BED17F",
  5: "#D4956D",
  6: "#4B5560",
  7: "#315FBC",
  8: "#D94A42",
  9: "#55A65C",
  10: "#7BCDD0",
  11: "#9874CE",
  12: "#89A86D",
  13: "#C7B8AE",
  14: "#D5AA82",
  15: "#DE8D31",
  16: "#D7B52F",
  17: "#4C9A59",
  18: "#8BDCE2",
  19: "#AA7BDD",
  20: "#99BA7B",
  22: "#637F9E",
  26: "#A76545",
  29: "#B87333",
  30: "#6D79A8",
  35: "#B65A4C",
  38: "#77986D",
  53: "#8D61B5",
};

// Elements whose light-theme color disappears on a dark background.
const DARK_ELEMENT_COLORS: Record<number, string> = {
  6: "#94A3A7",
};

export function dmolElementColor(
  atomicNumber: number,
  appearance: "light" | "dark" = "light",
): string | undefined {
  return (appearance === "dark" ? DARK_ELEMENT_COLORS[atomicNumber] : undefined)
    ?? ELEMENT_COLORS[atomicNumber];
}

/** Reused between frames: atom records depend on topology and style, not on positions. */
export interface DmolPlanCache {
  staticKey: string;
  shapeKey: string;
  plan: DmolScenePlan | null;
}

export function createDmolPlanCache(): DmolPlanCache {
  return { staticKey: "", shapeKey: "", plan: null };
}

export function buildDmolScenePlan(
  manifest: Manifest,
  model: PreparedScene,
  presentation: ScenePresentation,
  cache: DmolPlanCache = createDmolPlanCache(),
  appearance: "light" | "dark" = "light",
): DmolScenePlan {
  const staticKey = [
    appearance,
    manifest.dataset_generation ?? manifest.name,
    model.count,
    model.instanceToAtom.length,
    cachedArrayHash(model.atomicNumbers),
    cachedArrayHash(model.visibleAtoms),
    model.images.map((image) => image.join(",")).join(";"),
    presentation.water,
    presentation.hydrogens ? 1 : 0,
    presentation.bonds ? 1 : 0,
    presentation.metalLinkerBonds ? 1 : 0,
    presentation.color,
    manifest.topology.residues?.length ?? 0,
  ].join("|");

  const visibleBonds = displayedBondPairs(model, presentation);
  const periodicCoordinates = presentation.wrap === "atom" || presentation.wrap === "unwrapped";
  const isDirect = directBondTest(model, presentation.wrap);
  const shapeIndices: number[] = [];
  if (periodicCoordinates) {
    for (let index = 0; index < visibleBonds.length; index += 1) {
      const [left, right] = visibleBonds[index];
      if (isDirect(left, right)) continue;
      const shift = minimumImageBondShift(model.positions, left, right, model.basis, model.pbc);
      if (shift[0] !== 0 || shift[1] !== 0 || shift[2] !== 0) shapeIndices.push(index);
    }
  }
  const shapeKey = `${visibleBonds.length}:${shapeIndices.length}:${integerArrayHash(shapeIndices)}`;
  const shapeSet = new Set(shapeIndices);
  const shapeBonds = shapeIndices.map((index) => visibleBonds[index]);
  const internalBonds = shapeIndices.length === 0
    ? visibleBonds
    : visibleBonds.filter((_, index) => !shapeSet.has(index));

  const reuse = cache.plan !== null && cache.staticKey === staticKey;
  const records = reuse ? cache.plan! : buildDmolRecords(manifest, model, presentation, appearance);
  writeDmolPositions(records, model);
  if (!reuse || cache.shapeKey !== shapeKey) {
    assignDmolBonds(records.atoms, model, presentation, internalBonds);
  }

  const showsBonds = presentation.bonds
    && presentation.mode !== "spacefill"
    && presentation.mode !== "ribbon"
    && presentation.mode !== "polyhedra";
  const shapeBondSegments = shapeBonds.length === 0 || !showsBonds
    ? []
    : sceneBondSegments({ ...model, bonds: shapeBonds }, presentation);
  const bondCount = showsBonds
    ? shapeBondSegments.length + countInternalBondSegments(model, internalBonds, presentation)
    : 0;
  const plan: DmolScenePlan = {
    atoms: records.atoms,
    selections: records.selections,
    bondCount,
    shapeBondSegments,
    boundaryBondCount: shapeBonds.length,
    cellSegments: presentation.cell ? buildCellSegments(model) : [],
    collisionSegments: buildCollisionSegments(model),
    layoutKey: `${staticKey}|${shapeKey}`,
  };
  cache.staticKey = staticKey;
  cache.shapeKey = shapeKey;
  cache.plan = plan;
  return plan;
}

function buildDmolRecords(
  manifest: Manifest,
  model: PreparedScene,
  presentation: ScenePresentation,
  appearance: "light" | "dark",
): Pick<DmolScenePlan, "atoms" | "selections"> {
  const residueByIndex = new Map(
    (manifest.topology.residues ?? []).map((residue) => [residue.index, residue]),
  );
  const secondary = proteinSecondaryStructure(model, manifest);
  const atoms: DmolAtomRecord[] = [];
  const selections: AtomSelection[] = [];
  for (let instance = 0; instance < model.instanceToAtom.length; instance += 1) {
    const atomIndex = model.instanceToAtom[instance];
    const residueIndex = manifest.topology.atom_residue_index?.[atomIndex];
    const residue = residueIndex === undefined
      ? undefined
      : residueByIndex.get(residueIndex);
    const annotation = residueIndex === undefined
      ? undefined
      : secondary.get(residueIndex);
    const atomicNumber = model.atomicNumbers[atomIndex] ?? 0;
    atoms.push({
      x: 0,
      y: 0,
      z: 0,
      elem: manifest.topology.symbols?.[atomIndex]
        ?? ELEMENT_SYMBOLS[atomicNumber]
        ?? "X",
      atom: manifest.topology.atom_names?.[atomIndex]
        ?? manifest.topology.symbols?.[atomIndex]
        ?? ELEMENT_SYMBOLS[atomicNumber]
        ?? "X",
      serial: instance + 1,
      bonds: [],
      bondOrder: [],
      color: atomColor(manifest, atomIndex, atomicNumber, presentation.color, appearance),
      ...(residue
        ? {
            chain: residue.chain_id ?? "A",
            resi: residue.sequence_number ?? residue.index + 1,
            resn: residue.name ?? "UNK",
            icode: residue.insertion_code ?? "",
            hetflag: residue.category !== "amino-acid",
          }
        : {}),
      ...(annotation
        ? {
            ss: secondaryStructureCode(annotation.structure),
            ssbegin: annotation.begin,
            ssend: annotation.end,
          }
        : {}),
      properties: { pqAtom: atomIndex, pqImageA: 0, pqImageB: 0, pqImageC: 0 },
    });
    selections.push({ atom: atomIndex, image: [0, 0, 0] });
  }
  return { atoms, selections };
}

/** Per frame: positions with their periodic image, and the absolute image of each instance. */
function writeDmolPositions(
  records: Pick<DmolScenePlan, "atoms" | "selections">,
  model: PreparedScene,
): void {
  const [a, b, c] = model.basis?.vectors ?? [null, null, null];
  for (let instance = 0; instance < records.atoms.length; instance += 1) {
    const atomIndex = model.instanceToAtom[instance];
    const atomOffset = atomIndex * 3;
    const instanceOffset = instance * 3;
    const i = model.instanceImages[instanceOffset];
    const j = model.instanceImages[instanceOffset + 1];
    const k = model.instanceImages[instanceOffset + 2];
    const atom = records.atoms[instance];
    atom.x = model.positions[atomOffset];
    atom.y = model.positions[atomOffset + 1];
    atom.z = model.positions[atomOffset + 2];
    if (a && b && c) {
      atom.x += a.x * i + b.x * j + c.x * k;
      atom.y += a.y * i + b.y * j + c.y * k;
      atom.z += a.z * i + b.z * j + c.z * k;
    }
    const imageA = (model.baseImages[atomOffset] ?? 0) + i;
    const imageB = (model.baseImages[atomOffset + 1] ?? 0) + j;
    const imageC = (model.baseImages[atomOffset + 2] ?? 0) + k;
    const properties = atom.properties;
    properties.pqImageA = imageA;
    properties.pqImageB = imageB;
    properties.pqImageC = imageC;
    const image = records.selections[instance].image;
    image[0] = imageA;
    image[1] = imageB;
    image[2] = imageC;
  }
}

function assignDmolBonds(
  atoms: DmolAtomRecord[],
  model: PreparedScene,
  presentation: ScenePresentation,
  internalBonds: ReadonlyArray<readonly [number, number]>,
): void {
  for (const atom of atoms) {
    atom.bonds.length = 0;
    atom.bondOrder.length = 0;
  }
  if (!presentation.bonds) return;
  const imageCount = model.images.length;
  const imageIndex = new Map(model.images.map((image, index) => [image.join(","), index]));
  const instanceOf = new Int32Array(model.count * imageCount).fill(-1);
  for (let instance = 0; instance < atoms.length; instance += 1) {
    const offset = instance * 3;
    const image = imageIndex.get(`${model.instanceImages[offset]},${model.instanceImages[offset + 1]},${model.instanceImages[offset + 2]}`);
    if (image !== undefined) instanceOf[model.instanceToAtom[instance] * imageCount + image] = instance;
  }
  for (let image = 0; image < imageCount; image += 1) {
    for (const [left, right] of internalBonds) {
      const leftInstance = instanceOf[left * imageCount + image];
      const rightInstance = instanceOf[right * imageCount + image];
      if (leftInstance < 0 || rightInstance < 0) continue;
      atoms[leftInstance].bonds.push(rightInstance);
      atoms[leftInstance].bondOrder.push(1);
      atoms[rightInstance].bonds.push(leftInstance);
      atoms[rightInstance].bondOrder.push(1);
    }
  }
}

export function syncDmolAtomProperties(
  modelAtoms: ArrayLike<Pick<DmolAtomRecord, "properties">>,
  planAtoms: readonly DmolAtomRecord[],
): void {
  const count = Math.min(modelAtoms.length, planAtoms.length);
  for (let index = 0; index < count; index += 1) {
    modelAtoms[index].properties = planAtoms[index].properties;
  }
}

export function selectionFromDmolAtom(
  atom: Pick<DmolAtomRecord, "properties">,
): AtomSelection | null {
  const properties = atom.properties;
  const values = [
    properties.pqAtom,
    properties.pqImageA,
    properties.pqImageB,
    properties.pqImageC,
  ];
  if (!values.every(Number.isInteger) || properties.pqAtom < 0) return null;
  return {
    atom: properties.pqAtom,
    image: [
      properties.pqImageA,
      properties.pqImageB,
      properties.pqImageC,
    ],
  };
}

export function selectionContextFromDmolModel(
  manifest: Manifest,
  model: PreparedScene,
): SceneSelectionContext {
  return {
    count: model.count,
    atomicNumbers: model.atomicNumbers,
    positions: model.positions,
    baseImages: model.baseImages,
    cell: model.basis
      ? Float64Array.from(model.basis.vectors.flatMap((vector) => [
          vector.x,
          vector.y,
          vector.z,
        ]))
      : null,
    bonds: model.bonds,
    waterAtoms: model.waterAtoms,
    instanceToAtom: model.instanceToAtom,
    instanceImages: model.instanceImages,
    atomResidueIndex: manifest.topology.atom_residue_index,
  };
}

function buildCellSegments(model: PreparedScene): Segment[] {
  if (!model.basis) return [];
  const segments: Segment[] = [];
  for (const image of model.images) {
    const corners = cellImageCorners(model.basis, image, model.cellCenter);
    for (const [left, right] of CELL_EDGES) {
      segments.push({
        from: corners[left],
        to: corners[right],
      });
    }
  }
  return segments;
}

function countInternalBondSegments(
  model: PreparedScene,
  internalBonds: ReadonlyArray<readonly [number, number]>,
  presentation: ScenePresentation,
): number {
  if (internalBonds.length === 0 || model.images.length === 0) return 0;
  const visible = new Set(model.visibleAtoms);
  const periodicWrap = presentation.wrap === "atom"
    && model.basis !== null
    && model.pbc.some(Boolean);
  const basis = model.basis;
  const rec = basis?.reciprocal;
  const cx = model.cellCenter.x;
  const cy = model.cellCenter.y;
  const cz = model.cellCenter.z;
  let perImage = 0;
  for (const [a, b] of internalBonds) {
    if (!visible.has(a) || !visible.has(b)) continue;
    if (!periodicWrap || !basis || !rec) {
      perImage += 1;
      continue;
    }
    const aOffset = a * 3;
    const bOffset = b * 3;
    const ax = model.positions[aOffset] - cx;
    const ay = model.positions[aOffset + 1] - cy;
    const az = model.positions[aOffset + 2] - cz;
    const bx = model.positions[bOffset] - cx;
    const by = model.positions[bOffset + 1] - cy;
    const bz = model.positions[bOffset + 2] - cz;
    const nearFace = (
      (model.pbc[0] && (
        Math.abs(ax * rec[0].x + ay * rec[0].y + az * rec[0].z) >= 0.5 - 1e-8
        || Math.abs(bx * rec[0].x + by * rec[0].y + bz * rec[0].z) >= 0.5 - 1e-8
      ))
      || (model.pbc[1] && (
        Math.abs(ax * rec[1].x + ay * rec[1].y + az * rec[1].z) >= 0.5 - 1e-8
        || Math.abs(bx * rec[1].x + by * rec[1].y + bz * rec[1].z) >= 0.5 - 1e-8
      ))
      || (model.pbc[2] && (
        Math.abs(ax * rec[2].x + ay * rec[2].y + az * rec[2].z) >= 0.5 - 1e-8
        || Math.abs(bx * rec[2].x + by * rec[2].y + bz * rec[2].z) >= 0.5 - 1e-8
      ))
    );
    if (nearFace) {
      perImage += periodicBondSegments(
        model.positions,
        a,
        b,
        basis,
        model.pbc,
        model.cellCenter,
      ).length;
      continue;
    }
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    if (dx * dx + dy * dy + dz * dz > 1e-10) perImage += 1;
  }
  return perImage * model.images.length;
}

export function buildCollisionSegments(model: PreparedScene): Segment[] {
  const visibleCount = model.visibleAtoms.length;
  if (visibleCount < 2 || visibleCount > 2_000) return [];
  const bonded = new Set(
    model.bonds.map(([left, right]) => left < right
      ? left * model.count + right
      : right * model.count + left),
  );
  const radii = new Float64Array(visibleCount);
  let maxRadius = 0;
  for (let index = 0; index < visibleCount; index += 1) {
    const radius = covalentRadius(model.atomicNumbers[model.visibleAtoms[index]]);
    radii[index] = radius;
    if (radius > maxRadius) maxRadius = radius;
  }
  const maxCutoff = 1.1 * maxRadius;
  const basis = model.basis;
  const fractional = basis ? visibleFractionalCoordinates(model) : null;
  const reciprocalLengths = basis
    ? [
        basis.reciprocal[0].length(),
        basis.reciprocal[1].length(),
        basis.reciprocal[2].length(),
      ] as const
    : null;

  const binCounts: [number, number, number] = [0, 0, 0];
  const cellSizes: [number, number, number] = [1, 1, 1];
  if (basis && reciprocalLengths) {
    for (let axis = 0; axis < 3; axis += 1) {
      const step = Math.max(1e-9, (maxCutoff * reciprocalLengths[axis] + 1e-10) * (1 + 1e-6));
      if (model.pbc[axis]) {
        binCounts[axis] = step >= 0.5 ? 1 : Math.floor(1 / step);
      } else {
        cellSizes[axis] = step;
      }
    }
  } else {
    const step = Math.max(1e-9, maxCutoff * (1 + 1e-6));
    cellSizes[0] = step;
    cellSizes[1] = step;
    cellSizes[2] = step;
  }

  let tableSize = 64;
  while (tableSize < visibleCount * 2) tableSize <<= 1;
  const mask = tableSize - 1;
  const head = new Int32Array(tableSize).fill(-1);
  const next = new Int32Array(visibleCount).fill(-1);
  const cellA = new Float64Array(visibleCount);
  const cellB = new Float64Array(visibleCount);
  const cellC = new Float64Array(visibleCount);
  const nbrA = [0, 0, 0];
  const nbrB = [0, 0, 0];
  const nbrC = [0, 0, 0];
  const primary: Segment[] = [];

  for (let rightIndex = 0; rightIndex < visibleCount; rightIndex += 1) {
    const right = model.visibleAtoms[rightIndex];
    const rightOffset = right * 3;
    const rightFracOffset = rightIndex * 3;
    const c0 = fractional ? fractional[rightFracOffset] : model.positions[rightOffset];
    const c1 = fractional ? fractional[rightFracOffset + 1] : model.positions[rightOffset + 1];
    const c2 = fractional ? fractional[rightFracOffset + 2] : model.positions[rightOffset + 2];
    if (!Number.isFinite(c0) || !Number.isFinite(c1) || !Number.isFinite(c2)) continue;

    const binA = gridBin(c0, binCounts[0], cellSizes[0]);
    const binB = gridBin(c1, binCounts[1], cellSizes[1]);
    const binC = gridBin(c2, binCounts[2], cellSizes[2]);
    const lenA = fillNeighborBins(nbrA, binA, binCounts[0]);
    const lenB = fillNeighborBins(nbrB, binB, binCounts[1]);
    const lenC = fillNeighborBins(nbrC, binC, binCounts[2]);

    for (let ia = 0; ia < lenA && primary.length < 256; ia += 1) {
      const na = nbrA[ia];
      for (let ib = 0; ib < lenB && primary.length < 256; ib += 1) {
        const nb = nbrB[ib];
        for (let ic = 0; ic < lenC && primary.length < 256; ic += 1) {
          const nc = nbrC[ic];
          const bucket = cellHash(na, nb, nc, mask);
          for (let leftIndex = head[bucket]; leftIndex !== -1; leftIndex = next[leftIndex]) {
            if (
              cellA[leftIndex] !== na
              || cellB[leftIndex] !== nb
              || cellC[leftIndex] !== nc
            ) continue;
            const left = model.visibleAtoms[leftIndex];
            if (bonded.has(left < right
              ? left * model.count + right
              : right * model.count + left)) continue;
            const leftOffset = left * 3;
            const cutoff = 0.55 * (radii[leftIndex] + radii[rightIndex]);
            let dx: number;
            let dy: number;
            let dz: number;
            if (basis && fractional && reciprocalLengths) {
              const leftFracOffset = leftIndex * 3;
              const da = fractional[rightFracOffset] - fractional[leftFracOffset];
              const db = fractional[rightFracOffset + 1] - fractional[leftFracOffset + 1];
              const dc = fractional[rightFracOffset + 2] - fractional[leftFracOffset + 2];
              const nearestA = model.pbc[0] ? da - Math.round(da) : da;
              const nearestB = model.pbc[1] ? db - Math.round(db) : db;
              const nearestC = model.pbc[2] ? dc - Math.round(dc) : dc;
              if (
                Math.abs(nearestA) > cutoff * reciprocalLengths[0] + 1e-10
                || Math.abs(nearestB) > cutoff * reciprocalLengths[1] + 1e-10
                || Math.abs(nearestC) > cutoff * reciprocalLengths[2] + 1e-10
              ) continue;
              const from = new THREE.Vector3(
                model.positions[leftOffset],
                model.positions[leftOffset + 1],
                model.positions[leftOffset + 2],
              );
              const to = unwrapPointNear(
                from,
                new THREE.Vector3(
                  model.positions[rightOffset],
                  model.positions[rightOffset + 1],
                  model.positions[rightOffset + 2],
                ),
                basis,
                model.pbc,
              );
              dx = to.x - from.x;
              dy = to.y - from.y;
              dz = to.z - from.z;
            } else {
              dx = model.positions[rightOffset] - model.positions[leftOffset];
              dy = model.positions[rightOffset + 1] - model.positions[leftOffset + 1];
              dz = model.positions[rightOffset + 2] - model.positions[leftOffset + 2];
            }
            const distanceSquared = dx * dx + dy * dy + dz * dz;
            if (distanceSquared > 0.0025 && distanceSquared < cutoff * cutoff) {
              const from = new THREE.Vector3(
                model.positions[leftOffset],
                model.positions[leftOffset + 1],
                model.positions[leftOffset + 2],
              );
              primary.push({
                from,
                to: new THREE.Vector3(from.x + dx, from.y + dy, from.z + dz),
              });
              if (primary.length >= 256) break;
            }
          }
        }
      }
    }
    if (primary.length >= 256) break;

    cellA[rightIndex] = binA;
    cellB[rightIndex] = binB;
    cellC[rightIndex] = binC;
    const bucket = cellHash(binA, binB, binC, mask);
    next[rightIndex] = head[bucket];
    head[bucket] = rightIndex;
  }

  if (primary.length === 0) return [];
  return model.images.flatMap((image) => {
    const translation = imageTranslation(image, model.basis);
    return primary.map(({ from, to }) => ({
      from: from.clone().add(translation),
      to: to.clone().add(translation),
    }));
  });
}

function visibleFractionalCoordinates(model: PreparedScene): Float64Array {
  const visible = model.visibleAtoms;
  const result = new Float64Array(visible.length * 3);
  const reciprocal = model.basis!.reciprocal;
  const r0x = reciprocal[0].x;
  const r0y = reciprocal[0].y;
  const r0z = reciprocal[0].z;
  const r1x = reciprocal[1].x;
  const r1y = reciprocal[1].y;
  const r1z = reciprocal[1].z;
  const r2x = reciprocal[2].x;
  const r2y = reciprocal[2].y;
  const r2z = reciprocal[2].z;
  for (let index = 0; index < visible.length; index += 1) {
    const atomOffset = visible[index] * 3;
    const fracOffset = index * 3;
    const x = model.positions[atomOffset];
    const y = model.positions[atomOffset + 1];
    const z = model.positions[atomOffset + 2];
    result[fracOffset] = x * r0x + y * r0y + z * r0z;
    result[fracOffset + 1] = x * r1x + y * r1y + z * r1z;
    result[fracOffset + 2] = x * r2x + y * r2y + z * r2z;
  }
  return result;
}

function gridBin(coord: number, binCount: number, cellSize: number): number {
  if (binCount === 0) return Math.floor(coord / cellSize);
  if (binCount === 1) return 0;
  let wrapped = coord - Math.floor(coord);
  if (wrapped >= 1) wrapped = 0;
  const bin = Math.floor(wrapped * binCount);
  return bin >= binCount ? 0 : bin;
}

function fillNeighborBins(out: number[], bin: number, count: number): number {
  if (count === 1) {
    out[0] = 0;
    return 1;
  }
  if (count === 2) {
    out[0] = 0;
    out[1] = 1;
    return 2;
  }
  if (count >= 3) {
    out[0] = bin === 0 ? count - 1 : bin - 1;
    out[1] = bin;
    out[2] = bin === count - 1 ? 0 : bin + 1;
    return 3;
  }
  out[0] = bin - 1;
  out[1] = bin;
  out[2] = bin + 1;
  return 3;
}

function cellHash(a: number, b: number, c: number, mask: number): number {
  return (
    Math.imul(a | 0, 73856093)
    ^ Math.imul(b | 0, 19349663)
    ^ Math.imul(c | 0, 83492791)
  ) & mask;
}

function proteinSecondaryStructure(
  model: PreparedScene,
  manifest: Manifest,
): Map<number, {
  structure: ProteinSecondaryStructure;
  begin: boolean;
  end: boolean;
}> {
  const result = new Map<number, {
    structure: ProteinSecondaryStructure;
    begin: boolean;
    end: boolean;
  }>();
  const annotations = new Map(
    (manifest.topology.residues ?? [])
      .filter((residue) => residue.secondary_structure)
      .map((residue) => [residue.index, residue.secondary_structure!]),
  );
  const runs = new Map<number, typeof model.backbone>();
  for (const residue of model.backbone) {
    const key = residue.runIndex ?? 0;
    const run = runs.get(key) ?? [];
    run.push(residue);
    runs.set(key, run);
  }
  for (const run of runs.values()) {
    if (run.length < 3) continue;
    const residues: ProteinCartoonResidue[] = [];
    for (const residue of run) {
      const rawCa = new THREE.Vector3().fromArray(model.positions, residue.ca * 3);
      const ca = residues.length === 0
        ? rawCa
        : unwrapPointNear(residues.at(-1)!.ca, rawCa, model.basis, model.pbc);
      residues.push({
        atomIndex: residue.ca,
        residueIndex: residue.residueIndex,
        n: unwrapPointNear(
          ca,
          new THREE.Vector3().fromArray(model.positions, residue.n * 3),
          model.basis,
          model.pbc,
        ),
        ca,
        c: unwrapPointNear(
          ca,
          new THREE.Vector3().fromArray(model.positions, residue.c * 3),
          model.basis,
          model.pbc,
        ),
        o: new THREE.Vector3(),
      });
      residues.at(-1)!.o = unwrapPointNear(
        residues.at(-1)!.c,
        new THREE.Vector3().fromArray(model.positions, residue.o * 3),
        model.basis,
        model.pbc,
      );
    }
    const inferred = inferProteinSecondaryStructure(residues);
    const structures = residues.map((residue, index) => (
      annotations.get(residue.residueIndex) ?? inferred[index]
    ));
    residues.forEach((residue, index) => {
      result.set(residue.residueIndex, {
        structure: structures[index],
        begin: index === 0 || structures[index - 1] !== structures[index],
        end: index === structures.length - 1 || structures[index + 1] !== structures[index],
      });
    });
  }
  return result;
}

function secondaryStructureCode(
  structure: ProteinSecondaryStructure,
): "c" | "h" | "s" {
  if (structure === "helix") return "h";
  if (structure === "sheet") return "s";
  return "c";
}

function atomColor(
  manifest: Manifest,
  atom: number,
  atomicNumber: number,
  mode: ScenePresentation["color"],
  appearance: "light" | "dark",
): string {
  if (mode === "element") return dmolElementColor(atomicNumber, appearance) ?? "#65757A";
  if (mode === "chain") {
    const residueIndex = manifest.topology.atom_residue_index?.[atom];
    const residue = manifest.topology.residues?.find(
      (entry) => entry.index === residueIndex,
    );
    return categoricalColor(hashString(residue?.chain_id ?? "A"));
  }
  return categoricalColor(
    manifest.topology.atom_residue_index?.[atom] ?? atom,
  );
}

function categoricalColor(value: number): string {
  const hue = ((value * 0.173) % 1 + 1) % 1;
  return `#${new THREE.Color().setHSL(hue, 0.42, 0.43).getHexString()}`;
}

function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0;
  }
  return Math.abs(hash);
}

// Topology arrays are reused across frames, so hash each one once.
const arrayHashes = new WeakMap<object, string>();

function cachedArrayHash(values: number[]): string {
  let hash = arrayHashes.get(values);
  if (hash === undefined) {
    hash = integerArrayHash(values);
    arrayHashes.set(values, hash);
  }
  return hash;
}

function integerArrayHash(values: ArrayLike<number>): string {
  let hash = 2166136261;
  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];
    for (let shift = 0; shift < 32; shift += 8) {
      hash ^= (value >>> shift) & 0xff;
      hash = Math.imul(hash, 16777619);
    }
  }
  return (hash >>> 0).toString(36);
}

const EDGE_CORNERS = [0xff0000, 0x00ff00, 0x0000ff] as const;
const EDGE_MASKS = [0xff0000, 0x00ff00, 0x0000ff] as const;

// Per-vertex edge coordinates; a coplanar seam keeps its coordinate at one so it draws no outline.
export function facetEdgeColors(position: THREE.BufferAttribute, normal: THREE.BufferAttribute): number[] {
  const key = (index: number) => (
    `${Math.round(position.getX(index) * 1e3)},${Math.round(position.getY(index) * 1e3)},${Math.round(position.getZ(index) * 1e3)}`
  );
  const edgeKey = (left: number, right: number) => {
    const a = key(left);
    const b = key(right);
    return a < b ? `${a}|${b}` : `${b}|${a}`;
  };
  const facets = new Map<string, THREE.Vector3[]>();
  const triangles = Math.floor(position.count / 3);
  for (let triangle = 0; triangle < triangles; triangle += 1) {
    const first = triangle * 3;
    const facet = new THREE.Vector3().fromBufferAttribute(normal, first);
    for (let corner = 0; corner < 3; corner += 1) {
      const edge = edgeKey(first + (corner + 1) % 3, first + (corner + 2) % 3);
      const entry = facets.get(edge);
      if (entry) entry.push(facet);
      else facets.set(edge, [facet]);
    }
  }
  const coplanarLimit = Math.cos(THREE.MathUtils.degToRad(18));
  const colors: number[] = [];
  for (let triangle = 0; triangle < triangles; triangle += 1) {
    const first = triangle * 3;
    let seams = 0;
    for (let corner = 0; corner < 3; corner += 1) {
      const normals = facets.get(edgeKey(first + (corner + 1) % 3, first + (corner + 2) % 3)) ?? [];
      const outlined = normals.length === 1 || normals.some((left, index) => (
        normals.slice(index + 1).some((right) => Math.abs(left.dot(right)) < coplanarLimit)
      ));
      if (!outlined) seams |= EDGE_MASKS[corner];
    }
    for (let corner = 0; corner < 3; corner += 1) colors.push(EDGE_CORNERS[corner] | seams);
  }
  return colors;
}
