import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { AtomImpostors, raySphere } from "./atomImpostors";
import { createCellBasis, writeInstanceCenters, type PreparedScene } from "./model";

function impostors(centers: number[][], radius = 0.5): AtomImpostors {
  const object = new AtomImpostors(centers.length, new THREE.MeshStandardMaterial());
  centers.forEach((center, index) => {
    object.centers.set(center, index * 3);
    object.radii[index] = radius;
  });
  object.updateMatrixWorld();
  return object;
}

describe("raySphere", () => {
  it("returns the near hit, the far hit from inside, and null on a miss", () => {
    const center = new THREE.Vector3(0, 0, -5);
    const towards = new THREE.Ray(new THREE.Vector3(), new THREE.Vector3(0, 0, -1));
    expect(raySphere(towards, center, 1)).toBeCloseTo(4);
    expect(raySphere(new THREE.Ray(center.clone(), new THREE.Vector3(0, 0, -1)), center, 1)).toBeCloseTo(1);
    expect(raySphere(new THREE.Ray(new THREE.Vector3(3, 0, 0), new THREE.Vector3(0, 0, -1)), center, 1)).toBeNull();
    expect(raySphere(new THREE.Ray(new THREE.Vector3(0, 0, -10), new THREE.Vector3(0, 0, -1)), center, 1)).toBeNull();
  });
});

describe("AtomImpostors.raycast", () => {
  it("picks the nearest atom along the ray and reports its instance", () => {
    const object = impostors([[0, 0, -10], [0, 0, -5], [2, 0, -5]]);
    const raycaster = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0, 0, -1));
    const hits = raycaster.intersectObject(object, false);
    expect(hits).toHaveLength(1);
    expect(hits[0].instanceId).toBe(1);
    expect(hits[0].distance).toBeCloseTo(4.5);
  });

  it("follows the object transform and ignores atoms beyond the far plane", () => {
    const object = impostors([[0, 0, 0]]);
    object.position.set(5, 0, -5);
    object.updateMatrixWorld();
    const raycaster = new THREE.Raycaster(new THREE.Vector3(5, 0, 0), new THREE.Vector3(0, 0, -1));
    expect(raycaster.intersectObject(object, false)[0]?.instanceId).toBe(0);
    raycaster.far = 3;
    expect(raycaster.intersectObject(object, false)).toHaveLength(0);
  });
});

describe("writeInstanceCenters", () => {
  it("adds each instance's periodic image to its atom position", () => {
    const basis = createCellBasis(new Float32Array([10, 0, 0, 2, 8, 0, 0, 0, 6]))!;
    const model = {
      positions: new Float32Array([1, 2, 3, -1, 0, 0.5]),
      instanceToAtom: new Uint32Array([0, 1, 0]),
      instanceImages: new Int8Array([0, 0, 0, 0, 0, 0, 1, -1, 2]),
      basis,
    } as unknown as PreparedScene;
    const centers = new Float32Array(9);
    writeInstanceCenters(model, centers);
    expect(Array.from(centers)).toEqual([1, 2, 3, -1, 0, 0.5, 1 + 10 - 2, 2 - 8, 3 + 12]);
  });
});
