import * as THREE from "three";
import { describe, expect, it } from "vitest";
import type { FrameData, Manifest, ScenePresentation } from "../types";
import { createCellBasis, prepareScene } from "./model";

const presentation: ScenePresentation = {
  mode: "ball-stick", water: "show", hydrogens: true, wrap: "molecule", cellOrigin: [0, 0, 0],
  mirror: [false, false, false], images: { min: [0, 0, 0], max: [0, 0, 0] }, cell: true, bonds: true,
  forces: false, velocities: false, atomScale: 1, bondScale: 1, color: "element", quality: "auto",
};

function waterBox(cell: number[], molecules: number, seed: number) {
  let state = seed;
  const random = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
  const numbers: number[] = [];
  const bonds: Array<[number, number]> = [];
  const positions: number[] = [];
  const offsets = [[0, 0, 0], [0.96, 0, 0], [-0.24, 0.93, 0.1]];
  for (let molecule = 0; molecule < molecules; molecule += 1) {
    const f = [random(), random(), random()].map((value) => value * 1.3 - 0.65);
    const origin = [0, 1, 2].map((k) => f[0] * cell[k] + f[1] * cell[3 + k] + f[2] * cell[6 + k]);
    const base = numbers.length;
    offsets.forEach((offset, index) => {
      numbers.push(index === 0 ? 8 : 1);
      // Fold each atom into the cell separately so molecules start out split across the boundary.
      const point = origin.map((value, k) => value + offset[k]);
      positions.push(...point);
    });
    bonds.push([base, base + 1], [base, base + 2]);
  }
  const manifest = {
    schema_version: 1, name: "water", frame_count: 1,
    topology: {
      atom_count: numbers.length, atomic_numbers: numbers,
      symbols: numbers.map((number) => (number === 8 ? "O" : "H")), bonds, bond_source: "topology",
    },
  } as Manifest;
  const frame = {
    header: { arrays: [], pbc: [true, true, true] },
    arrays: new Map([["positions", new Float32Array(positions)], ["cell", new Float32Array(cell)]]),
  } as FrameData;
  return { manifest, frame, offsets, positions };
}

describe("whole-molecule wrapping", () => {
  const cells = {
    orthogonal: [12, 0, 0, 0, 11, 0, 0, 0, 10],
    triclinic: [12, 0, 0, 5, 11, 0, -3, 4, 10],
  };
  for (const [name, cell] of Object.entries(cells)) {
    it(`keeps every molecule whole with its center in the cell (${name})`, () => {
      const { manifest, frame, offsets, positions } = waterBox(cell, 80, name.length);
      const scene = prepareScene(manifest, frame, presentation)!;
      const basis = createCellBasis(new Float32Array(cell))!;
      const fraction = (point: THREE.Vector3) => basis.reciprocal.map((axis) => point.dot(axis));
      for (let molecule = 0; molecule < 80; molecule += 1) {
        const atoms = [0, 1, 2].map((index) => new THREE.Vector3().fromArray(scene.positions, (molecule * 3 + index) * 3));
        offsets.forEach((offset, index) => {
          expect(atoms[index].clone().sub(atoms[0]).distanceTo(new THREE.Vector3(...offset))).toBeLessThan(1e-4);
        });
        const center = atoms.reduce((sum, atom) => sum.add(atom), new THREE.Vector3()).multiplyScalar(1 / 3);
        fraction(center).forEach((value) => expect(Math.abs(value)).toBeLessThanOrEqual(0.5 + 1e-6));
        atoms.forEach((atom, index) => {
          const moved = fraction(atom.clone().sub(new THREE.Vector3().fromArray(positions, (molecule * 3 + index) * 3)));
          moved.forEach((value) => expect(Math.abs(value - Math.round(value))).toBeLessThan(1e-4));
        });
      }
    });
  }

  it("gives the same result when the cached traversal is reused for a later frame", () => {
    const { manifest, frame } = waterBox(cells.triclinic, 40, 7);
    const first = prepareScene(manifest, frame, presentation)!;
    const again = prepareScene(manifest, frame, presentation, undefined)!;
    expect(Array.from(again.positions)).toEqual(Array.from(first.positions));
  });
});
