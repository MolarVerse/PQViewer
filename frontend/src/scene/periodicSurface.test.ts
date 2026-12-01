import { expect, it } from "vitest";
import { Vector3 } from "three";
import { createCellBasis } from "./model";
import { wrapSurfacePrimitive } from "./periodicSurface";

it("splits an edge at a shifted triclinic corner but not along the vacuum axis", () => {
  const basis = createCellBasis(new Float32Array([10, 0, 0, 3, 9, 0, 0, 0, 20]))!;
  const center = new Vector3(3, -2, 1);
  const vertex = (f: number) => ({
    point: center.clone().addScaledVector(basis.vectors[0], f)
      .addScaledVector(basis.vectors[1], f).addScaledVector(basis.vectors[2], 0.8),
    atom: 2,
  });
  const start = vertex(0.4);
  const end = vertex(0.6);
  const pieces = wrapSurfacePrimitive([start, end], basis, [true, true, false], center);
  expect(pieces).toHaveLength(2);
  let length = 0;
  for (const [a, b] of pieces) {
    length += a.point.distanceTo(b.point);
    for (const { point } of [a, b]) {
      const delta = point.clone().sub(center);
      for (const axis of [0, 1]) expect(Math.abs(delta.dot(basis.reciprocal[axis]))).toBeLessThan(0.500001);
      expect(delta.dot(basis.reciprocal[2])).toBeCloseTo(0.8);
    }
  }
  expect(length).toBeCloseTo(start.point.distanceTo(end.point));
});
