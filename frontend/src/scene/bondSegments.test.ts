import * as THREE from "three";
import { describe, expect, it } from "vitest";
import {
  createCellBasis,
  directBondTest,
  minimumImageBondShift,
  periodicBondSegments,
  type Pbc,
  type PreparedScene,
} from "./model";

function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const cells: Record<string, number[]> = {
  orthogonal: [12, 0, 0, 0, 9, 0, 0, 0, 7],
  triclinic: [10, 0, 0, 4.5, 9, 0, -2, 3, 8],
  flat: [6, 0, 0, 5.5, 2.5, 0, 0, 0, 30],
};

function scene(cell: number[], pbc: Pbc, rng: () => number, count: number): PreparedScene {
  const basis = createCellBasis(new Float32Array(cell))!;
  const positions = new Float32Array(count * 3);
  const point = new THREE.Vector3();
  for (let atom = 0; atom < count; atom += 1) {
    // Fractions slightly beyond the cell so some atoms sit outside it.
    point.set(0, 0, 0)
      .addScaledVector(basis.vectors[0], rng() * 1.2 - 0.6)
      .addScaledVector(basis.vectors[1], rng() * 1.2 - 0.6)
      .addScaledVector(basis.vectors[2], rng() * 1.2 - 0.6);
    point.toArray(positions, atom * 3);
  }
  return { basis, pbc, positions, cellCenter: new THREE.Vector3() } as unknown as PreparedScene;
}

describe("directBondTest", () => {
  for (const [name, cell] of Object.entries(cells)) {
    for (const pbc of [[true, true, true], [true, true, false]] as Pbc[]) {
      it(`accepts only bonds the exact path draws as one direct segment (${name}, pbc ${pbc.map(Number).join("")})`, () => {
        const rng = random(name.length * 31 + pbc.filter(Boolean).length);
        const model = scene(cell, pbc, rng, 160);
        let accepted = 0;
        for (const wrap of ["atom", "unwrapped"] as const) {
          const isDirect = directBondTest(model, wrap);
          for (let a = 0; a < model.positions.length / 3; a += 1) {
            for (let b = a + 1; b < model.positions.length / 3; b += 1) {
              if (!isDirect(a, b)) continue;
              accepted += 1;
              expect(minimumImageBondShift(model.positions, a, b, model.basis, model.pbc)).toEqual([0, 0, 0]);
              if (wrap !== "atom") continue;
              const segments = periodicBondSegments(model.positions, a, b, model.basis, model.pbc, model.cellCenter);
              expect(segments).toHaveLength(1);
              expect(segments[0].from.distanceTo(new THREE.Vector3().fromArray(model.positions, a * 3))).toBeLessThan(1e-4);
              expect(segments[0].to.distanceTo(new THREE.Vector3().fromArray(model.positions, b * 3))).toBeLessThan(1e-4);
            }
          }
        }
        expect(accepted).toBeGreaterThan(50);
      });
    }
  }

  it("treats every bond as direct without a periodic cell or for whole-molecule wrapping", () => {
    const model = scene(cells.orthogonal, [false, false, false], random(3), 4);
    expect(directBondTest(model, "atom")(0, 1)).toBe(true);
    const periodic = scene(cells.orthogonal, [true, true, true], random(4), 4);
    expect(directBondTest(periodic, "molecule")(0, 3)).toBe(true);
  });
});
