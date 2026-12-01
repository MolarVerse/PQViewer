import { autoMotifs } from "./autoMotifs";
import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createCellBasis, prepareScene } from "./model";
import type { FrameData, Manifest, ScenePresentation } from "../types";
import {
  buildCoordinationPolyhedraGeometry,
  hasCoordinationPolyhedra,
  inferCoordinationPolyhedra,
  preferredCoordinationCenterAtomicNumbers,
  prepareCoordinationPolyhedraTopology,
  type CoordinationPolyhedraInput,
} from "./polyhedra";

function input(
  positions: number[][],
  atomicNumbers: number[],
  bonds: Array<[number, number]>,
): CoordinationPolyhedraInput {
  return {
    positions: new Float32Array(positions.flat()),
    atomicNumbers,
    bonds,
    basis: null,
    pbc: [false, false, false],
  };
}

function starBonds(coordination: number): Array<[number, number]> {
  return Array.from({ length: coordination }, (_, index) => [0, index + 1]);
}

function roundedEdgeKey(
  position: THREE.BufferAttribute | THREE.InterleavedBufferAttribute,
  left: number,
  right: number,
): string {
  const point = (index: number) => [
    position.getX(index).toFixed(5),
    position.getY(index).toFixed(5),
    position.getZ(index).toFixed(5),
  ].join(",");
  return [point(left), point(right)].sort().join("|");
}

function expectClosedTriangles(geometry: THREE.BufferGeometry): void {
  const position = geometry.getAttribute("position");
  const edges = new Map<string, number>();
  for (let triangle = 0; triangle < position.count / 3; triangle += 1) {
    const start = triangle * 3;
    for (const [left, right] of [
      [start, start + 1],
      [start + 1, start + 2],
      [start + 2, start],
    ]) {
      const key = roundedEdgeKey(position, left, right);
      edges.set(key, (edges.get(key) ?? 0) + 1);
    }
  }
  expect([...edges.values()].every((count) => count === 2)).toBe(true);
}

function cubicExample(name: string, side: number, atomicNumbers: Record<string, number>) {
  const lines = readFileSync(
    resolve(process.cwd(), "../examples", name),
    "utf8",
  ).trim().split(/\r?\n/);
  const atomCount = Number.parseInt(lines[0], 10);
  const coordinates = lines.slice(2, atomCount + 2).map((line) => {
    const [symbol, x, y, z] = line.trim().split(/\s+/);
    return { symbol, position: [Number(x), Number(y), Number(z)] };
  });

  const manifest = {
    schema_version: 2,
    name,
    frame_count: 1,
    topology: {
      atom_count: atomCount,
      atomic_numbers: coordinates.map(({ symbol }) => atomicNumbers[symbol]),
      symbols: coordinates.map(({ symbol }) => symbol),
      bonds: [],
      bond_source: "inferred",
    },
    series: [],
  } as Manifest;
  const frame = {
    header: { arrays: [], pbc: [true, true, true] },
    arrays: new Map([
      ["positions", new Float32Array(coordinates.flatMap(({ position }) => position))],
      ["cell", new Float32Array([side, 0, 0, 0, side, 0, 0, 0, side])],
    ]),
  } as FrameData;
  const presentation: ScenePresentation = {
    mode: "polyhedra",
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
    quality: "high",
  };
  return prepareScene(manifest, frame, presentation)!;
}

describe("coordination polyhedra", () => {
  it("uses four bonded nitrogen ligands at each zinc site in ZIF-8", () => {
    const model = cubicExample("zif8.extxyz", 16.987, { Zn: 30, N: 7, C: 6, H: 1 });
    const shells = inferCoordinationPolyhedra(model);
    expect(shells).toHaveLength(12);
    for (const shell of shells) {
      expect(model.atomicNumbers[shell.centerAtom]).toBe(30);
      expect(shell.ligandAtoms.map(i => model.atomicNumbers[i])).toEqual([7, 7, 7, 7]);
      expect(shell.triangles).toHaveLength(4);
    }
  });

  it("builds contained TiO6 octahedra for the SrTiO3 perovskite fixture", () => {
    const model = cubicExample("strontium-titanate.extxyz", 7.81, { O: 8, Ti: 22, Sr: 38 });
    const centerAtomicNumbers = preferredCoordinationCenterAtomicNumbers(model);
    expect(centerAtomicNumbers).toEqual([22]);
    const options = {
      centerAtomicNumbers,
      containedInCell: true,
      cellCenter: model.cellCenter,
    };
    const topology = prepareCoordinationPolyhedraTopology(model, options);
    const polyhedra = inferCoordinationPolyhedra(model, options, topology);
    expect(polyhedra).toHaveLength(8);
    expect(polyhedra.every(({ coordinationNumber }) => coordinationNumber === 6)).toBe(true);
    const geometry = buildCoordinationPolyhedraGeometry(model, options, topology)!;
    expect(geometry.userData.polyhedronCount).toBe(8);
    expect(geometry.userData.triangleCount).toBe(64);
    expectClosedTriangles(geometry);
  });

  it("builds octahedra for the NaCl showcase through the viewer model", () => {
    const lines = readFileSync(
      resolve(process.cwd(), "../docs/assets/sources/nacl.extxyz"),
      "utf8",
    ).trim().split(/\r?\n/);
    const atomCount = Number.parseInt(lines[0], 10);
    const coordinates = lines.slice(2, atomCount + 2).map((line) => {
      const [symbol, x, y, z] = line.trim().split(/\s+/);
      return { symbol, position: [Number(x), Number(y), Number(z)] };
    });
    const manifest = {
      schema_version: 1,
      name: "nacl.extxyz",
      frame_count: 1,
      topology: {
        atom_count: atomCount,
        atomic_numbers: coordinates.map(({ symbol }) => symbol === "Na" ? 11 : 17),
        symbols: coordinates.map(({ symbol }) => symbol),
        bonds: [],
        bond_source: "inferred",
      },
      series: [],
    } as Manifest;
    const frame = {
      header: { arrays: [], pbc: [true, true, true] },
      arrays: new Map([
        ["positions", new Float32Array(coordinates.flatMap(({ position }) => position))],
        ["cell", new Float32Array([11.28, 0, 0, 0, 11.28, 0, 0, 0, 11.28])],
      ]),
    } as FrameData;
    const presentation: ScenePresentation = {
      mode: "polyhedra",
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
      quality: "high",
    };
    const model = prepareScene(manifest, frame, presentation);
    expect(model).not.toBeNull();
    expect(model!.bonds).toHaveLength(384);
    const topology = prepareCoordinationPolyhedraTopology(model!);
    expect(topology.candidates).toHaveLength(32);
    expect(topology.adjacency.size).toBe(32);
    expect(hasCoordinationPolyhedra(model!, {}, topology)).toBe(true);
    const polyhedra = inferCoordinationPolyhedra(model!);
    expect(polyhedra).toHaveLength(32);
    expect(polyhedra.every(({ coordinationNumber }) => coordinationNumber === 6)).toBe(true);
    expect(
      inferCoordinationPolyhedra(model!, {}, topology)
        .map(({ centerAtom, coordinationNumber }) => [centerAtom, coordinationNumber]),
    ).toEqual(
      polyhedra.map(({ centerAtom, coordinationNumber }) => [centerAtom, coordinationNumber]),
    );
    expect(buildCoordinationPolyhedraGeometry(model!, {}, topology)).not.toBeNull();
  });

  it("builds a closed tetrahedron with center picking and color attributes", () => {
    const model = input(
      [
        [0, 0, 0],
        [1, 1, 1],
        [-1, -1, 1],
        [-1, 1, -1],
        [1, -1, -1],
      ],
      [14, 8, 8, 8, 8],
      starBonds(4),
    );
    const polyhedra = inferCoordinationPolyhedra(model);
    expect(polyhedra).toHaveLength(1);
    expect(polyhedra[0].coordinationNumber).toBe(4);
    expect(polyhedra[0].triangles).toHaveLength(4);

    const geometry = buildCoordinationPolyhedraGeometry(model, {
      colorForCenter: () => "#287f9b",
    });
    expect(geometry).not.toBeNull();
    expect(geometry!.getAttribute("position").count).toBe(12);
    expect(geometry!.getAttribute("atomIndex").count).toBe(12);
    expect(geometry!.getAttribute("centerAtomIndex").getX(0)).toBe(0);
    expect(geometry!.getAttribute("coordinationNumber").getX(0)).toBe(4);
    const color = geometry!.getAttribute("color");
    expect(color.getX(0)).toBeCloseTo(new THREE.Color("#287f9b").r);
    expectClosedTriangles(geometry!);
  });

  it("reuses a prepared topology without changing inference or geometry", () => {
    const model = input(
      [
        [0, 0, 0],
        [1, 1, 1],
        [-1, -1, 1],
        [-1, 1, -1],
        [1, -1, -1],
      ],
      [14, 8, 8, 8, 8],
      starBonds(4),
    );
    const options = {
      centerAtomicNumbers: [14],
      colorForCenter: () => "#c46c3b",
    };
    const topology = prepareCoordinationPolyhedraTopology(model, options);
    const direct = inferCoordinationPolyhedra(model, options);
    const prepared = inferCoordinationPolyhedra(model, options, topology);
    expect(prepared).toEqual(direct);

    const directGeometry = buildCoordinationPolyhedraGeometry(model, options);
    const preparedGeometry = buildCoordinationPolyhedraGeometry(model, options, topology);
    expect(preparedGeometry).not.toBeNull();
    expect(
      (preparedGeometry!.getAttribute("position") as THREE.BufferAttribute).array,
    ).toEqual(
      (directGeometry!.getAttribute("position") as THREE.BufferAttribute).array,
    );
    expect(preparedGeometry!.userData).toEqual(directGeometry!.userData);
    directGeometry!.dispose();
    preparedGeometry!.dispose();
  });

  it("unwraps an octahedron across a periodic boundary", () => {
    const model = input(
      [
        [4.8, 0, 0],
        [-4.2, 0, 0],
        [3.8, 0, 0],
        [4.8, 1, 0],
        [4.8, -1, 0],
        [4.8, 0, 1],
        [4.8, 0, -1],
      ],
      [26, 8, 8, 8, 8, 8, 8],
      starBonds(6),
    );
    model.basis = createCellBasis(new Float32Array([
      10, 0, 0,
      0, 10, 0,
      0, 0, 10,
    ]));
    model.pbc = [true, true, true];

    const polyhedra = inferCoordinationPolyhedra(model);
    expect(polyhedra).toHaveLength(1);
    expect(polyhedra[0].triangles).toHaveLength(8);
    expect(Math.min(...polyhedra[0].vertices.map((point) => point.x))).toBeCloseTo(3.8);
    expect(Math.max(...polyhedra[0].vertices.map((point) => point.x))).toBeCloseTo(5.8);
    const geometry = buildCoordinationPolyhedraGeometry(model);
    expect(geometry!.getAttribute("position").count).toBe(24);
    expectClosedTriangles(geometry!);
  });

  it("splits a face-crossing FeO6 octahedron without losing area or drawing long edges", () => {
    const model = input(
      [
        [4.8, 0, 0],
        [-4.2, 0, 0],
        [3.8, 0, 0],
        [4.8, 1, 0],
        [4.8, -1, 0],
        [4.8, 0, 1],
        [4.8, 0, -1],
      ],
      [26, 8, 8, 8, 8, 8, 8],
      starBonds(6),
    );
    model.basis = createCellBasis(new Float32Array([
      10, 0, 0,
      0, 10, 0,
      0, 0, 10,
    ]));
    model.pbc = [true, true, true];

    const geometry = buildCoordinationPolyhedraGeometry(model, { containedInCell: true })!;
    const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
    const points = Array.from({ length: positions.count }, (_, i) =>
      new THREE.Vector3().fromBufferAttribute(positions, i));
    expect(Math.max(...points.map(p => p.x))).toBeCloseTo(5);
    expect(Math.min(...points.map(p => p.x))).toBeCloseTo(-5);
    let area = 0;
    for (let i = 0; i < points.length; i += 3) {
      const t = new THREE.Triangle(points[i], points[i + 1], points[i + 2]);
      expect(Math.max(t.a.x, t.b.x, t.c.x) - Math.min(t.a.x, t.b.x, t.c.x)).toBeLessThan(2);
      area += t.getArea();
    }
    expect(area).toBeCloseTo(4 * Math.sqrt(3));
    const edges = Array.from(geometry.userData.edgePositions as Float32Array);
    let length = 0;
    for (let i = 0; i < edges.length; i += 6) {
      const segment = new THREE.Vector3().fromArray(edges, i)
        .distanceTo(new THREE.Vector3().fromArray(edges, i + 3));
      expect(segment).toBeLessThanOrEqual(Math.SQRT2 + 1e-6);
      length += segment;
    }
    expect(length).toBeCloseTo(12 * Math.SQRT2);
  });

  it("reconstructs repeated ligand images in a primitive NaCl cell", () => {
    const half = 2.82;
    const model = input(
      [
        [0, 0, 0],
        [half, 0, 0],
      ],
      [11, 17],
      [[0, 1]],
    );
    model.basis = createCellBasis(new Float32Array([
      0, half, half,
      half, 0, half,
      half, half, 0,
    ]));
    model.pbc = [true, true, true];

    const topology = prepareCoordinationPolyhedraTopology(model);
    expect(hasCoordinationPolyhedra(model, {}, topology)).toBe(true);
    const polyhedra = inferCoordinationPolyhedra(model, {}, topology);
    expect(polyhedra).toHaveLength(1);
    expect(polyhedra[0].centerAtom).toBe(0);
    expect(polyhedra[0].coordinationNumber).toBe(6);
    expect(new Set(polyhedra[0].ligandAtoms)).toEqual(new Set([1]));
    expect(polyhedra[0].triangles).toHaveLength(8);
    expectClosedTriangles(buildCoordinationPolyhedraGeometry(model, {}, topology)!);
  });

  it("triangulates square faces once for cubic coordination", () => {
    const corners = [-1, 1].flatMap((x) => (
      [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z]))
    ));
    const model = input(
      [[0, 0, 0], ...corners],
      [11, ...Array(8).fill(17)],
      starBonds(8),
    );
    const polyhedra = inferCoordinationPolyhedra(model);
    expect(polyhedra).toHaveLength(1);
    expect(polyhedra[0].triangles).toHaveLength(12);
    const geometry = buildCoordinationPolyhedraGeometry(model)!;
    expectClosedTriangles(geometry);
    expect(geometry.userData.edgePositions).toBeInstanceOf(Float32Array);
    expect(geometry.userData.edgePositions).toHaveLength(12 * 2 * 3);
  });

  it("renders a three-coordinate environment as a ligand polygon", () => {
    const model = input(
      [
        [0, 0, 0.7],
        [1, 0, 0],
        [-0.5, 0.866, 0],
        [-0.5, -0.866, 0],
      ],
      [5, 8, 8, 8],
      starBonds(3),
    );
    const polyhedra = inferCoordinationPolyhedra(model);
    expect(polyhedra).toHaveLength(1);
    expect(polyhedra[0].triangles).toHaveLength(1);
    expect([...polyhedra[0].vertexAtoms].sort()).toEqual([1, 2, 3]);
    expect(buildCoordinationPolyhedraGeometry(model)!.getAttribute("position").count).toBe(3);
  });

  it("supports planar coordination and rejects coincident or unsuitable centers", () => {
    const squarePlanar = input(
      [
        [0, 0, 0],
        [1, 0, 0],
        [0, 1, 0],
        [-1, 0, 0],
        [0, -1, 0],
      ],
      [29, 8, 8, 8, 8],
      starBonds(4),
    );
    expect(inferCoordinationPolyhedra(squarePlanar)[0].triangles).toHaveLength(2);
    expect(hasCoordinationPolyhedra(squarePlanar)).toBe(true);

    const coincident = input(
      [
        [0, 0, 0],
        [1, 1, 1],
        [1, 1, 1],
        [-1, 1, -1],
        [1, -1, -1],
      ],
      [14, 8, 8, 8, 8],
      starBonds(4),
    );
    expect(inferCoordinationPolyhedra(coincident)).toEqual([]);
    expect(hasCoordinationPolyhedra(coincident)).toBe(false);

    const methane = input(
      [
        [0, 0, 0],
        [1, 1, 1],
        [-1, -1, 1],
        [-1, 1, -1],
        [1, -1, -1],
      ],
      [6, 1, 1, 1, 1],
      starBonds(4),
    );
    expect(inferCoordinationPolyhedra(methane)).toEqual([]);
    const automaticTopology = prepareCoordinationPolyhedraTopology(methane);
    expect(automaticTopology.candidates).toEqual([]);
    expect(automaticTopology.adjacency.size).toBe(0);
    expect(hasCoordinationPolyhedra(methane, {}, automaticTopology)).toBe(false);
    const explicitOptions = { centerAtoms: [0] };
    const explicitTopology = prepareCoordinationPolyhedraTopology(
      methane,
      explicitOptions,
    );
    expect(
      inferCoordinationPolyhedra(methane, explicitOptions, explicitTopology),
    ).toHaveLength(1);
    expect(
      hasCoordinationPolyhedra(methane, explicitOptions, explicitTopology),
    ).toBe(true);
  });

  it("does not reuse a topology for filtered bonds or center filters", () => {
    const model = input(
      [
        [0, 0, 0],
        [1, 1, 1],
        [-1, -1, 1],
        [-1, 1, -1],
        [1, -1, -1],
      ],
      [14, 8, 8, 8, 8],
      starBonds(4),
    );
    const topology = prepareCoordinationPolyhedraTopology(model);
    expect(hasCoordinationPolyhedra(model, {}, topology)).toBe(true);

    const filtered = {
      ...model,
      bonds: model.bonds.slice(0, 2),
    };
    expect(hasCoordinationPolyhedra(filtered)).toBe(false);
    expect(hasCoordinationPolyhedra(filtered, {}, topology)).toBe(false);
    expect(inferCoordinationPolyhedra(filtered, {}, topology)).toEqual([]);
    expect(
      hasCoordinationPolyhedra(model, { centerAtomicNumbers: [26] }, topology),
    ).toBe(false);
  });

  it("caps complete polyhedra and periodic copies", () => {
    const positions: number[][] = [];
    const atomicNumbers: number[] = [];
    const bonds: Array<[number, number]> = [];
    for (let center = 0; center < 6; center += 1) {
      const offset = positions.length;
      const x = center * 5;
      positions.push(
        [x, 0, 0],
        [x + 1, 1, 1],
        [x - 1, -1, 1],
        [x - 1, 1, -1],
        [x + 1, -1, -1],
      );
      atomicNumbers.push(14, 8, 8, 8, 8);
      for (let ligand = 1; ligand <= 4; ligand += 1) bonds.push([offset, offset + ligand]);
    }
    const model = input(positions, atomicNumbers, bonds);
    const sampled = inferCoordinationPolyhedra(model, { maxCenters: 2 });
    expect(sampled.map(({ centerAtom }) => centerAtom)).toEqual([10, 25]);

    const geometry = buildCoordinationPolyhedraGeometry(model, {
      maxCenters: 2,
      maxTriangles: 12,
      images: [[0, 0, 0], [1, 0, 0]],
    });
    expect(geometry!.userData.triangleCount).toBe(12);
    expect(geometry!.userData.polyhedronCount).toBe(3);
    expect(geometry!.getAttribute("position").count).toBe(36);
  });

  it("uses the same candidate sampling for exact availability checks", () => {
    const positions = Array.from({ length: 9 }, (_, atom) => [atom * 10, 0, 0]);
    positions.push(
      [81, 1, 1],
      [79, -1, 1],
      [79, 1, -1],
      [81, -1, -1],
    );
    const model = input(
      positions,
      [...Array(9).fill(14), ...Array(4).fill(8)],
      Array.from({ length: 4 }, (_, ligand) => [8, ligand + 9]),
    );
    const options = {
      centerAtoms: Array.from({ length: 9 }, (_, atom) => atom),
      maxCenters: 2,
    };
    const topology = prepareCoordinationPolyhedraTopology(model, options);
    expect(topology.candidates).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect([...topology.adjacency.keys()]).toEqual([8]);
    expect(inferCoordinationPolyhedra(model, options, topology)).toHaveLength(1);
    expect(hasCoordinationPolyhedra(model, options, topology)).toBe(true);
    expect(
      inferCoordinationPolyhedra(
        model,
        { ...options, maxCenters: 1 },
        topology,
      ),
    ).toEqual([]);
    expect(
      hasCoordinationPolyhedra(
        model,
        { ...options, maxCenters: 1 },
        topology,
      ),
    ).toBe(false);
  });

  it("keeps prepared adjacency sparse for a large mostly ineligible structure", () => {
    const atomCount = 50_000;
    const positions = new Float32Array(atomCount * 3);
    positions.set([
      0, 0, 0,
      1, 1, 1,
      -1, -1, 1,
      -1, 1, -1,
      1, -1, -1,
    ]);
    const atomicNumbers = Array(atomCount).fill(6);
    atomicNumbers[0] = 14;
    atomicNumbers.fill(8, 1, 5);
    const bonds: Array<[number, number]> = starBonds(4);
    for (let atom = 5; atom + 1 < atomCount; atom += 1) {
      bonds.push([atom, atom + 1]);
    }
    const model: CoordinationPolyhedraInput = {
      positions,
      atomicNumbers,
      bonds,
      basis: null,
      pbc: [false, false, false],
    };

    const topology = prepareCoordinationPolyhedraTopology(model);
    expect(topology.candidates).toEqual([0]);
    expect(topology.adjacency.size).toBe(1);
    expect(topology.adjacency.get(0)).toEqual([1, 2, 3, 4]);
    expect(hasCoordinationPolyhedra(model, {}, topology)).toBe(true);
    expect(inferCoordinationPolyhedra(model, {}, topology)).toHaveLength(1);
  });
});

describe("opt-in motif view", () => {
  const vertices = [[1,1,1], [1,-1,-1], [-1,1,-1], [-1,-1,1]];
  const all = (n: number) => new Set(Array.from({ length: n }, (_, i) => i));
  it.each([
    [8, 30, "1 metal cluster"], [22, 17, "1 coordination shell"],
    [6, 1, "Ball + stick"],
  ] as const)("uses the correct corners for %i surrounded by %i", (center, corner, label) => {
    const model = input([[0,0,0], ...vertices], [center, ...Array(4).fill(corner)], starBonds(4));
    const { motifs, label: actual } = autoMotifs(model, all(5));
    expect(actual).toBe(label);
    if (!motifs.length) return;
    const geometry = buildCoordinationPolyhedraGeometry(model, { motifs })!;
    expect(new Set(geometry.getAttribute("centerAtomIndex").array)).toEqual(new Set([0]));
    expect(new Set(geometry.getAttribute("ligandAtomIndex").array)).toEqual(new Set([1,2,3,4]));
    geometry.dispose();
  });

  it("does not turn a five-coordinate complex into a tetrahedron by hiding its fifth atom", () => {
    const model = input([[0,0,0], ...vertices, [0,0,1.8]], [22,17,17,17,17,15], starBonds(5));
    expect(autoMotifs(model, all(5)).motifs).toEqual([]);
  });

  it("does not assign a metal node to oxide tetrahedra with a shared metal", () => {
    const model = input([[0,0,0], ...vertices, [2,2,2], [1,3,3], [3,1,3], [3,3,1]],
      [8,30,30,30,30,8,30,30,30], [...starBonds(4),[5,1],[5,6],[5,7],[5,8]]);
    expect(autoMotifs(model, all(9)).motifs).toEqual([]);
  });

  it("finds the four nearest nitrogen images at each zinc in periodic ZIF-8", () => {
    const model = cubicExample("zif8.extxyz", 16.987, { Zn: 30, N: 7, C: 6, H: 1 });
    const {motifs} = autoMotifs(model, all(model.count));
    expect(motifs).toHaveLength(12);
    for (const {centerAtom, vertices, ligandAtoms} of motifs) {
      const c = new THREE.Vector3().fromArray(model.positions, 3*centerAtom);
      const nearest = model.atomicNumbers.flatMap((z,i) => {
        if (z !== 7) return [];
        const v = new THREE.Vector3().fromArray(model.positions,3*i).sub(c);
        for (const k of ["x","y","z"] as const) v[k] -= Math.round(v[k]/16.987)*16.987;
        return [{i, point: v.clone().add(c), length: v.length()}];
      }).sort((a,b) => a.length-b.length).slice(0,4);
      expect(new Set(ligandAtoms)).toEqual(new Set(nearest.map(n => n.i)));
      for (const [k,i] of ligandAtoms.entries()) {
        expect(vertices[k].distanceTo(nearest.find(n => n.i===i)!.point)).toBeLessThan(1e-4);
      }
    }
  });
});
