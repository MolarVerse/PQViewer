import { readFileSync } from "node:fs";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import {
  covalentRadius,
  imageTranslation,
  prepareScene,
  sceneBondSegments,
  unwrapPointNear,
  type PreparedScene,
  type Segment,
} from "../scene/model";
import type { FrameData, Manifest, ScenePresentation } from "../types";
import {
  buildCollisionSegments,
  buildDmolScenePlan,
  selectionFromDmolAtom,
  syncDmolAtomProperties,
  facetEdgeColors,
} from "./threeDmolModel";

const presentation: ScenePresentation = {
  mode: "ball-stick",
  water: "show",
  hydrogens: true,
  wrap: "atom",
  cellOrigin: [0, 0, 0],
  mirror: [false, false, false],
  images: { min: [0, 0, 0], max: [0, 0, 0] },
  cell: true,
  bonds: true,
  forces: false,
  velocities: false,
  atomScale: 1,
  bondScale: 1,
  color: "element",
  quality: "auto",
};

it("keeps all four inferred nitrogen neighbors of each ZIF-8 zinc", () => {
  const xyz = readFileSync(new URL("../../../examples/zif8.extxyz", import.meta.url), "utf8");
  const [count, , ...rows] = xyz.trim().split("\n");
  const elements: Record<string, number> = { Zn: 30, N: 7, C: 6, H: 1 };
  const atoms = rows.map((row) => row.split(/\s+/));
  expect(atoms).toHaveLength(Number(count));
  const numbers = atoms.map(([element]) => elements[element]);
  const source = manifest(numbers);
  source.topology.symbols = atoms.map(([element]) => element);
  source.topology.bond_source = "inferred";
  const data = frame(atoms.flatMap((row) => row.slice(1).map(Number)),
    [16.987, 0, 0, 0, 16.987, 0, 0, 0, 16.987], [true, true, true]);
  const repeated: ScenePresentation = {
    ...presentation,
    images: { min: [-1, -1, -1], max: [1, 1, 1] },
  };
  const scene = prepareScene(source, data, repeated)!;
  const plan = buildDmolScenePlan(source, scene, repeated);
  const zinc = numbers.flatMap((number, index) => number === 30 ? [index] : []);
  expect(zinc).toHaveLength(12);
  for (const atom of zinc) {
    const neighbors = scene.bonds.flatMap(([left, right]) =>
      left === atom ? [right] : right === atom ? [left] : []);
    expect(neighbors.filter((neighbor) => numbers[neighbor] === 7)).toHaveLength(4);
    const center = plan.atoms.findIndex((entry) => entry.properties.pqAtom === atom
      && entry.properties.pqImageA === 0 && entry.properties.pqImageB === 0 && entry.properties.pqImageC === 0);
    expect(center).toBeGreaterThanOrEqual(0);
  }
  expect(plan.shapeBondSegments.length).toBeGreaterThan(0);
});

describe("3Dmol scene plan", () => {
  it("keeps PQ's centered periodic cell without drawing through its boundary", () => {
    const data = frame(
      [4.8, 0, 0, -4.8, 0, 0],
      [10, 0, 0, 0, 8, 0, 0, 0, 6],
      [true, true, true],
    );
    const source = manifest([8, 1], [[0, 1]]);
    const scene = prepareScene(source, data, presentation)!;
    const plan = buildDmolScenePlan(source, scene, presentation);

    expect(plan.cellSegments).toHaveLength(12);
    expect(plan.boundaryBondCount).toBe(1);
    expect(plan.bondCount).toBe(2);
    expect(plan.shapeBondSegments).toHaveLength(2);
    expect(plan.atoms.every(atom => atom.bonds.length === 0)).toBe(true);
    for (const { from, to } of plan.shapeBondSegments) {
      expect(from.distanceTo(to)).toBeCloseTo(0.2);
    }
    const cellCoordinates = plan.cellSegments.flatMap(({ from, to }) => [
      from.x, from.y, from.z, to.x, to.y, to.z,
    ]);
    expect(Math.min(...cellCoordinates)).toBe(-5);
    expect(Math.max(...cellCoordinates)).toBe(5);
  });

  it("draws boundary bonds only between included neighboring cells", () => {
    const data = frame(
      [4.8, 0, 0, -4.8, 0, 0],
      [10, 0, 0, 0, 8, 0, 0, 0, 6],
      [true, true, true],
    );
    const source = manifest([8, 1], [[0, 1]]);
    const repeated: ScenePresentation = {
      ...presentation,
      images: { min: [0, 0, 0], max: [1, 0, 0] },
    };
    const scene = prepareScene(source, data, repeated)!;
    const plan = buildDmolScenePlan(source, scene, repeated);

    expect(plan.boundaryBondCount).toBe(1);
    expect(plan.bondCount).toBe(1);
    expect(plan.shapeBondSegments).toHaveLength(1);
    expect(plan.shapeBondSegments[0].from.distanceTo(plan.shapeBondSegments[0].to))
      .toBeCloseTo(0.4, 5);
  });

  it("removes native and periodic bonds when the bond layer is hidden", () => {
    const data = frame(
      [0, 0, 0, 1.2, 0, 0, 4.8, 0, 0, -4.8, 0, 0],
      [10, 0, 0, 0, 8, 0, 0, 0, 6],
      [true, true, true],
    );
    const source = manifest([6, 6, 8, 1], [[0, 1], [2, 3]]);
    const hidden = { ...presentation, bonds: false };
    const scene = prepareScene(source, data, hidden)!;
    const plan = buildDmolScenePlan(source, scene, hidden);

    expect(plan.atoms.every((atom) => atom.bonds.length === 0)).toBe(true);
    expect(plan.bondCount).toBe(0);
    expect(plan.shapeBondSegments).toHaveLength(0);
    expect(plan.boundaryBondCount).toBe(1);
  });

  it("keeps atom and image identity on every rendered copy", () => {
    const data = frame(
      [0, 0, 0],
      [4, 0, 0, 0, 4, 0, 0, 0, 4],
      [true, true, true],
    );
    const source = manifest([6]);
    const scene = prepareScene(source, data, {
      ...presentation,
      images: { min: [-1, 0, 0], max: [1, 0, 0] },
    })!;
    const plan = buildDmolScenePlan(source, scene, presentation);

    expect([...plan.selections].sort((left, right) => left.image[0] - right.image[0])).toEqual([
      { atom: 0, image: [-1, 0, 0] },
      { atom: 0, image: [0, 0, 0] },
      { atom: 0, image: [1, 0, 0] },
    ]);
    expect(plan.atoms.map(selectionFromDmolAtom)).toEqual(plan.selections);
    expect(plan.shapeBondSegments).toHaveLength(0);
  });

  it("marks close nonbonded contacts without confusing bonds for collisions", () => {
    const data = frame([0, 0, 0, 0.2, 0, 0, 2, 0, 0]);
    const source = manifest([1, 1, 1], [[1, 2]]);
    const scene = prepareScene(source, data, presentation)!;
    const plan = buildDmolScenePlan(source, scene, presentation);

    expect(plan.collisionSegments).toHaveLength(1);
    expect(plan.collisionSegments[0].from.x).toBe(0);
    expect(plan.collisionSegments[0].to.x).toBeCloseTo(0.2);
  });

  it("finds close contacts through a skewed triclinic cell", () => {
    const data = frame(
      [0, 0, 0, 9.31, 0.49, 0],
      [10, 0, 0, 9, 1, 0, 0, 0, 10],
      [true, true, true],
    );
    const source = manifest([6, 6]);
    const scene = prepareScene(source, data, presentation)!;
    const plan = buildDmolScenePlan(source, scene, presentation);

    expect(plan.collisionSegments).toHaveLength(1);
    expect(plan.collisionSegments[0].from.distanceTo(plan.collisionSegments[0].to))
      .toBeCloseTo(Math.hypot(0.31, 0.51), 5);
  });

  it("assigns protein residue and secondary-structure metadata", () => {
    const residues = Array.from({ length: 4 }, (_, index) => ({
      index,
      type_id: null,
      name: "ALA",
      category: "amino-acid" as const,
      chain_id: "A",
      sequence_number: index + 1,
      secondary_structure: index < 3 ? "helix" as const : "coil" as const,
    }));
    const atomicNumbers: number[] = [];
    const atomNames: string[] = [];
    const atomResidueIndex: number[] = [];
    const positions: number[] = [];
    const bonds: Array<[number, number]> = [];
    for (let residue = 0; residue < 4; residue += 1) {
      const start = atomicNumbers.length;
      atomicNumbers.push(7, 6, 6, 8);
      atomNames.push("N", "CA", "C", "O");
      atomResidueIndex.push(residue, residue, residue, residue);
      positions.push(
        residue * 3, 0, 0,
        residue * 3 + 1, 0.6, 0,
        residue * 3 + 2, 0, 0,
        residue * 3 + 2.2, -0.8, 0,
      );
      bonds.push([start, start + 1], [start + 1, start + 2], [start + 2, start + 3]);
      if (residue > 0) bonds.push([start - 2, start]);
    }
    const source: Manifest = {
      schema_version: 1,
      name: "protein",
      frame_count: 1,
      topology: {
        atom_count: atomicNumbers.length,
        atomic_numbers: atomicNumbers,
        atom_names: atomNames,
        atom_residue_index: atomResidueIndex,
        residues,
        bonds,
        bond_source: "topology",
      },
    };
    const scene = prepareScene(source, frame(positions), {
      ...presentation,
      mode: "ribbon",
      wrap: "molecule",
    })!;
    const plan = buildDmolScenePlan(source, scene, {
      ...presentation,
      mode: "ribbon",
    });

    expect(plan.atoms[0]).toMatchObject({ chain: "A", resi: 1, resn: "ALA", ss: "h" });
    expect(plan.atoms.at(-1)).toMatchObject({ chain: "A", resi: 4, ss: "c" });
  });

  it("matches brute-force collision search on random non-periodic systems", () => {
    const elements = [1, 6, 7, 8, 16, 26];
    for (let seed = 1; seed <= 5; seed += 1) {
      const random = mulberry32(seed * 101);
      const count = 120;
      const numbers = Array.from({ length: count }, () => elements[Math.floor(random() * elements.length)]);
      const positions: number[] = [];
      for (let index = 0; index < count; index += 1) {
        positions.push(random() * 8, random() * 8, random() * 8);
      }
      // Guarantee one collision and one exact-overlap pair (below 0.05 A).
      positions[3] = positions[0] + 0.15;
      positions[4] = positions[1];
      positions[5] = positions[2];
      positions[6] = positions[0];
      positions[7] = positions[1];
      positions[8] = positions[2];
      const bonds: Array<[number, number]> = [];
      for (let index = 0; index < 30; index += 1) {
        const left = 3 + Math.floor(random() * (count - 3));
        const right = 3 + Math.floor(random() * (count - 3));
        if (left !== right) bonds.push([left, right]);
      }
      const source = manifest(numbers, bonds);
      const data = frame(positions);
      for (const hydrogens of [true, false]) {
        const current = { ...presentation, hydrogens };
        const scene = prepareScene(source, data, current)!;
        const expected = bruteForceCollisionSegments(scene);
        const actual = buildCollisionSegments(scene);
        expect(expected.length).toBeLessThan(256);
        if (hydrogens) expect(expected.length).toBeGreaterThan(0);
        expectSameSegments(actual, expected);
      }
    }
  });

  it("matches brute-force collision search on random periodic orthogonal, triclinic, and slab systems", () => {
    const elements = [1, 6, 7, 8, 16, 26];
    const cases: Array<{
      cell: number[];
      pbc: boolean[];
      count: number;
      wrap: ScenePresentation["wrap"];
      images?: ScenePresentation["images"];
    }> = [
      {
        cell: [9, 0, 0, 0, 9, 0, 0, 0, 9],
        pbc: [true, true, true],
        count: 130,
        wrap: "atom",
      },
      {
        cell: [9, 0, 0, 0, 9, 0, 0, 0, 9],
        pbc: [true, true, true],
        count: 110,
        wrap: "unwrapped",
        images: { min: [-1, 0, 0], max: [1, 0, 0] },
      },
      {
        cell: [10, 0, 0, 6, 7, 0, 3, 2, 7],
        pbc: [true, true, true],
        count: 105,
        wrap: "atom",
      },
      {
        cell: [10, 0, 0, 9, 1.5, 0, 0, 0, 10],
        pbc: [true, true, true],
        count: 55,
        wrap: "atom",
      },
      {
        cell: [9, 0, 0, 2, 8, 0, 0, 0, 8],
        pbc: [true, true, false],
        count: 115,
        wrap: "atom",
      },
      {
        cell: [9, 0, 0, 2, 8, 0, 0, 0, 8],
        pbc: [false, false, false],
        count: 115,
        wrap: "none",
      },
    ];
    for (let caseIndex = 0; caseIndex < cases.length; caseIndex += 1) {
      const config = cases[caseIndex];
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = config.cell;
      for (let seed = 1; seed <= 3; seed += 1) {
        const random = mulberry32((caseIndex + 1) * 1009 + seed * 37);
        const numbers = Array.from(
          { length: config.count },
          () => elements[Math.floor(random() * elements.length)],
        );
        numbers[0] = 6;
        numbers[1] = 6;
        const positions: number[] = [];
        for (let index = 0; index < config.count; index += 1) {
          const shiftA = config.wrap === "unwrapped" ? Math.floor(random() * 7) - 3 : 0;
          const shiftB = config.wrap === "unwrapped" ? Math.floor(random() * 7) - 3 : 0;
          const shiftC = config.wrap === "unwrapped" ? Math.floor(random() * 7) - 3 : 0;
          const fa = random() + shiftA;
          const fb = random() + shiftB;
          const fc = random() + shiftC;
          positions.push(
            fa * ax + fb * bx + fc * cx,
            fa * ay + fb * by + fc * cy,
            fa * az + fb * bz + fc * cz,
          );
        }
        // Guarantee one cross-boundary contact when periodic along a.
        positions[0] = 0.01 * ax + 0.5 * bx + 0.5 * cx;
        positions[1] = 0.01 * ay + 0.5 * by + 0.5 * cy;
        positions[2] = 0.01 * az + 0.5 * bz + 0.5 * cz;
        const fa1 = config.pbc[0] ? 0.99 : 0.03;
        positions[3] = fa1 * ax + 0.5 * bx + 0.5 * cx;
        positions[4] = fa1 * ay + 0.5 * by + 0.5 * cy;
        positions[5] = fa1 * az + 0.5 * bz + 0.5 * cz;
        const bonds: Array<[number, number]> = [];
        for (let index = 0; index < 25; index += 1) {
          const left = 2 + Math.floor(random() * (config.count - 2));
          const right = 2 + Math.floor(random() * (config.count - 2));
          if (left !== right) bonds.push([left, right]);
        }
        const source = manifest(numbers, bonds);
        const data = frame(positions, config.cell, config.pbc);
        const current: ScenePresentation = {
          ...presentation,
          wrap: config.wrap,
          images: config.images ?? presentation.images,
        };
        const scene = prepareScene(source, data, current)!;
        const expected = bruteForceCollisionSegments(scene);
        const actual = buildCollisionSegments(scene);
        expect(expected.length).toBeGreaterThan(0);
        expect(expected.length).toBeLessThan(256 * scene.images.length);
        expectSameSegments(actual, expected);
      }
    }
  });

  it("skips collision search when more than 2000 atoms are visible", () => {
    const count = 2_001;
    const positions = new Array<number>(count * 3).fill(0);
    positions[3] = 0.2;
    const source = manifest(new Array<number>(count).fill(6));
    const scene = prepareScene(source, frame(positions), presentation)!;
    expect(buildCollisionSegments(scene)).toEqual([]);
  });

  it("matches sceneBondSegments length across modes, wraps, and near-face bonds", () => {
    const cell = [10, 0, 0, 0, 10, 0, 0, 0, 10];
    const data = frame(
      [0, 0, 0, 1.2, 0, 0, 4.8, 0, 0, -4.8, 0, 0, 2, 0, 0, 2, 0, 0],
      cell,
      [true, true, true],
    );
    data.arrays.set("centered_positions", new Float32Array([
      0, 0, 0, 1.2, 0, 0, 4.8, 0, 0, -4.8, 0, 0, 4.9, 0, 0, 5.1, 0, 0,
    ]));
    const source = manifest([6, 1, 8, 1, 6, 6], [[0, 1], [2, 3], [4, 5], [0, 4]]);
    const modes: ScenePresentation["mode"][] = [
      "ball-stick",
      "lines",
      "spacefill",
      "ribbon",
      "polyhedra",
    ];
    const wraps: ScenePresentation["wrap"][] = ["atom", "molecule", "unwrapped", "none"];
    for (const mode of modes) {
      for (const wrap of wraps) {
        for (const hydrogens of [true, false]) {
          for (const images of [
            { min: [0, 0, 0] as [number, number, number], max: [0, 0, 0] as [number, number, number] },
            { min: [0, 0, 0] as [number, number, number], max: [1, 0, 0] as [number, number, number] },
          ]) {
            const current: ScenePresentation = {
              ...presentation,
              mode,
              wrap,
              hydrogens,
              images,
            };
            const scene = prepareScene(source, data, current)!;
            const plan = buildDmolScenePlan(source, scene, current);
            expect(plan.bondCount).toBe(sceneBondSegments(scene, current).length);
          }
        }
      }
    }
  });

  it("keeps layoutKey stable when wrapped images change without changing native bonds", () => {
    const cell = [10, 0, 0, 0, 10, 0, 0, 0, 10];
    const source = manifest([8, 1], [[0, 1]]);
    const moleculeWrap: ScenePresentation = { ...presentation, wrap: "molecule" };
    const beforeScene = prepareScene(
      source,
      frame([4.5, 0, 0, 5.2, 0, 0], cell, [true, true, true]),
      moleculeWrap,
    )!;
    const afterScene = prepareScene(
      source,
      frame([5.1, 0, 0, 5.8, 0, 0], cell, [true, true, true]),
      moleculeWrap,
    )!;
    const beforePlan = buildDmolScenePlan(source, beforeScene, moleculeWrap);
    const afterPlan = buildDmolScenePlan(source, afterScene, moleculeWrap);

    expect([...beforeScene.baseImages]).toEqual([0, 0, 0, 0, 0, 0]);
    expect([...afterScene.baseImages]).toEqual([-1, 0, 0, -1, 0, 0]);
    expect(afterPlan.layoutKey).toBe(beforePlan.layoutKey);

    const modelAtoms = beforePlan.atoms.map((atom) => ({ ...atom }));
    expect(modelAtoms.map(selectionFromDmolAtom)).toEqual(beforePlan.selections);
    syncDmolAtomProperties(modelAtoms, afterPlan.atoms);
    expect(modelAtoms.map(selectionFromDmolAtom)).toEqual(afterPlan.selections);

    const splitBefore = prepareScene(
      source,
      frame([4.2, 0, 0, 4.8, 0, 0], cell, [true, true, true]),
      presentation,
    )!;
    const splitAfter = prepareScene(
      source,
      frame([4.6, 0, 0, 5.2, 0, 0], cell, [true, true, true]),
      presentation,
    )!;
    expect(buildDmolScenePlan(source, splitAfter, presentation).layoutKey).not.toBe(
      buildDmolScenePlan(source, splitBefore, presentation).layoutKey,
    );
  });
});

describe("facetEdgeColors", () => {
  it("outlines creases and open edges but not coplanar seams", () => {
    // Two coplanar triangles forming a square, plus one triangle folded up along an edge.
    const position = new THREE.Float32BufferAttribute([
      0, 0, 0, 1, 0, 0, 1, 1, 0,
      0, 0, 0, 1, 1, 0, 0, 1, 0,
      0, 0, 0, 0, 0, 1, 1, 0, 0,
    ], 3);
    const normal = new THREE.Float32BufferAttribute([
      0, 0, 1, 0, 0, 1, 0, 0, 1,
      0, 0, 1, 0, 0, 1, 0, 0, 1,
      0, 1, 0, 0, 1, 0, 0, 1, 0,
    ], 3);
    const colors = facetEdgeColors(position, normal);
    expect(colors).toHaveLength(9);
    // The diagonal is opposite the second corner of the first triangle and the third of the second.
    expect(colors.slice(0, 3)).toEqual([0xff0000 | 0x00ff00, 0x00ff00, 0x0000ff | 0x00ff00]);
    expect(colors.slice(3, 6)).toEqual([0xff0000 | 0x0000ff, 0x00ff00 | 0x0000ff, 0x0000ff]);
    expect(colors.slice(6, 9)).toEqual([0xff0000, 0x00ff00, 0x0000ff]);
  });
});

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function allFractionalCoordinates(model: PreparedScene): Float64Array {
  const result = new Float64Array(model.count * 3);
  const reciprocal = model.basis!.reciprocal;
  for (let atom = 0; atom < model.count; atom += 1) {
    const offset = atom * 3;
    const x = model.positions[offset];
    const y = model.positions[offset + 1];
    const z = model.positions[offset + 2];
    result[offset] = x * reciprocal[0].x + y * reciprocal[0].y + z * reciprocal[0].z;
    result[offset + 1] = x * reciprocal[1].x + y * reciprocal[1].y + z * reciprocal[1].z;
    result[offset + 2] = x * reciprocal[2].x + y * reciprocal[2].y + z * reciprocal[2].z;
  }
  return result;
}

function bruteForceCollisionSegments(model: PreparedScene): Segment[] {
  if (model.visibleAtoms.length > 2_000) return [];
  const bonded = new Set(
    model.bonds.map(([left, right]) => left < right
      ? left * model.count + right
      : right * model.count + left),
  );
  const primary: Segment[] = [];
  const fractional = model.basis ? allFractionalCoordinates(model) : null;
  const reciprocalLengths = model.basis
    ? model.basis.reciprocal.map((vector) => vector.length())
    : null;
  const radii = Float64Array.from(
    model.atomicNumbers,
    (atomicNumber) => covalentRadius(atomicNumber),
  );
  for (let leftIndex = 0; leftIndex < model.visibleAtoms.length - 1; leftIndex += 1) {
    const left = model.visibleAtoms[leftIndex];
    const leftOffset = left * 3;
    for (let rightIndex = leftIndex + 1; rightIndex < model.visibleAtoms.length; rightIndex += 1) {
      const right = model.visibleAtoms[rightIndex];
      if (bonded.has(left < right
        ? left * model.count + right
        : right * model.count + left)) continue;
      const rightOffset = right * 3;
      const cutoff = 0.55 * (radii[left] + radii[right]);
      let dx: number;
      let dy: number;
      let dz: number;
      if (model.basis && fractional) {
        const da = fractional[rightOffset] - fractional[leftOffset];
        const db = fractional[rightOffset + 1] - fractional[leftOffset + 1];
        const dc = fractional[rightOffset + 2] - fractional[leftOffset + 2];
        const nearestA = model.pbc[0] ? da - Math.round(da) : da;
        const nearestB = model.pbc[1] ? db - Math.round(db) : db;
        const nearestC = model.pbc[2] ? dc - Math.round(dc) : dc;
        if (
          Math.abs(nearestA) > cutoff * reciprocalLengths![0] + 1e-10
          || Math.abs(nearestB) > cutoff * reciprocalLengths![1] + 1e-10
          || Math.abs(nearestC) > cutoff * reciprocalLengths![2] + 1e-10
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
          model.basis,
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
    if (primary.length >= 256) break;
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

function segmentTuples(segments: readonly Segment[]): number[][] {
  return segments
    .map(({ from, to }) => [from.x, from.y, from.z, to.x, to.y, to.z])
    .sort((left, right) => (
      left[0] - right[0]
      || left[1] - right[1]
      || left[2] - right[2]
      || left[3] - right[3]
      || left[4] - right[4]
      || left[5] - right[5]
    ));
}

function expectSameSegments(actual: readonly Segment[], expected: readonly Segment[]): void {
  const actualTuples = segmentTuples(actual);
  const expectedTuples = segmentTuples(expected);
  expect(actualTuples).toHaveLength(expectedTuples.length);
  for (let index = 0; index < expectedTuples.length; index += 1) {
    for (let component = 0; component < 6; component += 1) {
      expect(actualTuples[index][component]).toBeCloseTo(expectedTuples[index][component], 10);
    }
  }
}

function frame(
  positions: number[],
  cell?: number[],
  pbc: boolean[] = [false, false, false],
): FrameData {
  const arrays = new Map<string, Float32Array | Int32Array>([
    ["positions", new Float32Array(positions)],
  ]);
  if (cell) arrays.set("cell", new Float32Array(cell));
  return { header: { arrays: [], pbc }, arrays };
}

function manifest(
  atomicNumbers: number[],
  bonds: Array<[number, number]> = [],
): Manifest {
  const symbols: Record<number, string> = { 1: "H", 6: "C", 7: "N", 8: "O" };
  return {
    schema_version: 1,
    name: "test",
    frame_count: 1,
    topology: {
      atom_count: atomicNumbers.length,
      atomic_numbers: atomicNumbers,
      symbols: atomicNumbers.map((number) => symbols[number] ?? "X"),
      bonds,
      bond_source: "topology",
    },
  };
}
