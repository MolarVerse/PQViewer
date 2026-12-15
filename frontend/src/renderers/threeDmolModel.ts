import * as THREE from "three";
import type { SceneSelectionContext } from "../scientificSelection";
import { ELEMENT_SYMBOLS } from "../scientificSelection";
import {
  cellImageCorners,
  covalentRadius,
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

export function dmolElementColor(atomicNumber: number): string | undefined {
  return ELEMENT_COLORS[atomicNumber];
}

export function buildDmolScenePlan(
  manifest: Manifest,
  model: PreparedScene,
  presentation: ScenePresentation,
): DmolScenePlan {
  const residueByIndex = new Map(
    (manifest.topology.residues ?? []).map((residue) => [residue.index, residue]),
  );
  const secondary = proteinSecondaryStructure(model, manifest);
  const instanceByAtomImage = new Map<string, number>();
  const atoms: DmolAtomRecord[] = [];
  const selections: AtomSelection[] = [];

  for (let instance = 0; instance < model.instanceToAtom.length; instance += 1) {
    const atomIndex = model.instanceToAtom[instance];
    const instanceOffset = instance * 3;
    const atomOffset = atomIndex * 3;
    const relativeImage: CellOffset = [
      model.instanceImages[instanceOffset],
      model.instanceImages[instanceOffset + 1],
      model.instanceImages[instanceOffset + 2],
    ];
    const image: CellOffset = [
      (model.baseImages[atomOffset] ?? 0) + relativeImage[0],
      (model.baseImages[atomOffset + 1] ?? 0) + relativeImage[1],
      (model.baseImages[atomOffset + 2] ?? 0) + relativeImage[2],
    ];
    const translation = imageTranslation(relativeImage, model.basis);
    const residueIndex = manifest.topology.atom_residue_index?.[atomIndex];
    const residue = residueIndex === undefined
      ? undefined
      : residueByIndex.get(residueIndex);
    const annotation = residueIndex === undefined
      ? undefined
      : secondary.get(residueIndex);
    const atomicNumber = model.atomicNumbers[atomIndex] ?? 0;
    const atom: DmolAtomRecord = {
      x: model.positions[atomOffset] + translation.x,
      y: model.positions[atomOffset + 1] + translation.y,
      z: model.positions[atomOffset + 2] + translation.z,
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
      color: atomColor(manifest, atomIndex, atomicNumber, presentation.color),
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
      properties: {
        pqAtom: atomIndex,
        pqImageA: image[0],
        pqImageB: image[1],
        pqImageC: image[2],
      },
    };
    atoms.push(atom);
    selections.push({ atom: atomIndex, image });
    instanceByAtomImage.set(
      atomImageKey(atomIndex, relativeImage),
      instance,
    );
  }

  const visibleBonds = displayedBondPairs(model, presentation);
  const periodicCoordinates = presentation.wrap === "atom" || presentation.wrap === "unwrapped";
  const shapeBonds: Array<[number, number]> = [];
  const internalBonds: Array<[number, number]> = [];
  for (const bond of visibleBonds) {
    if (
      periodicCoordinates
      && minimumImageBondShift(
        model.positions,
        bond[0],
        bond[1],
        model.basis,
        model.pbc,
      ).some((value) => value !== 0)
    ) {
      shapeBonds.push(bond);
    } else {
      internalBonds.push(bond);
    }
  }
  if (presentation.bonds) {
    for (const image of model.images) {
      for (const [left, right] of internalBonds) {
        const leftInstance = instanceByAtomImage.get(atomImageKey(left, image));
        const rightInstance = instanceByAtomImage.get(atomImageKey(right, image));
        if (leftInstance === undefined || rightInstance === undefined) continue;
        atoms[leftInstance].bonds.push(rightInstance);
        atoms[leftInstance].bondOrder.push(1);
        atoms[rightInstance].bonds.push(leftInstance);
        atoms[rightInstance].bondOrder.push(1);
      }
    }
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
  return {
    atoms,
    selections,
    bondCount,
    shapeBondSegments,
    boundaryBondCount: shapeBonds.length,
    cellSegments: presentation.cell ? buildCellSegments(model) : [],
    collisionSegments: buildCollisionSegments(model),
    layoutKey: [
      manifest.dataset_generation ?? manifest.name,
      model.count,
      integerArrayHash(model.atomicNumbers),
      model.visibleAtoms.join(","),
      model.images.map((image) => image.join(",")).join(";"),
      atoms.map((atom) => atom.bonds.join(",")).join(";"),
      presentation.water,
      presentation.hydrogens ? 1 : 0,
      presentation.bonds ? 1 : 0,
      presentation.metalLinkerBonds ? 1 : 0,
      presentation.color,
      manifest.topology.residues?.length ?? 0,
    ].join("|"),
  };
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

export function selectedDmolPositions(
  model: PreparedScene,
  selections: readonly AtomSelection[],
): Float64Array | null {
  const positions = new Float64Array(selections.length * 3);
  for (let index = 0; index < selections.length; index += 1) {
    const selection = selections[index];
    if (selection.atom < 0 || selection.atom >= model.count) return null;
    const atomOffset = selection.atom * 3;
    const relative: CellOffset = [
      selection.image[0] - (model.baseImages[atomOffset] ?? 0),
      selection.image[1] - (model.baseImages[atomOffset + 1] ?? 0),
      selection.image[2] - (model.baseImages[atomOffset + 2] ?? 0),
    ];
    const translation = imageTranslation(relative, model.basis);
    positions[index * 3] = model.positions[atomOffset] + translation.x;
    positions[index * 3 + 1] = model.positions[atomOffset + 1] + translation.y;
    positions[index * 3 + 2] = model.positions[atomOffset + 2] + translation.z;
  }
  return positions;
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
): string {
  if (mode === "element") return dmolElementColor(atomicNumber) ?? "#65757A";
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

function integerArrayHash(values: ArrayLike<number>): string {
  let hash = 2166136261;
  for (let index = 0; index < values.length; index += 1) {
    hash ^= values[index] & 0xff;
    hash = Math.imul(hash, 16777619);
    hash ^= (values[index] >> 8) & 0xff;
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function atomImageKey(atom: number, image: CellOffset): string {
  return `${atom}:${image[0]}:${image[1]}:${image[2]}`;
}
