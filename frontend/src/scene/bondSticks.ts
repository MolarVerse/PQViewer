import * as THREE from "three";

/**
 * Bonds as cylinders placed by the vertex shader from [from xyz, to xyz] runs.
 * A frame update copies the segment buffer; the bond count may change up to `capacity`.
 */
export class BondSticks extends THREE.Mesh<THREE.InstancedBufferGeometry, THREE.MeshStandardMaterial> {
  readonly capacity: number;
  private readonly segments: THREE.InstancedInterleavedBuffer;

  constructor(capacity: number, radius: number, radialSegments: number, material: THREE.MeshStandardMaterial) {
    const cylinder = new THREE.CylinderGeometry(1, 1, 1, radialSegments, 1, false);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setIndex(cylinder.getIndex());
    geometry.setAttribute("position", cylinder.getAttribute("position"));
    geometry.setAttribute("normal", cylinder.getAttribute("normal"));
    cylinder.dispose();
    const segments = new THREE.InstancedInterleavedBuffer(new Float32Array(capacity * 6), 6, 1)
      .setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("bondFrom", new THREE.InterleavedBufferAttribute(segments, 3, 0));
    geometry.setAttribute("bondTo", new THREE.InterleavedBufferAttribute(segments, 3, 3));
    geometry.instanceCount = 0;
    installStickShader(material, radius);
    super(geometry, material);
    this.capacity = capacity;
    this.segments = segments;
    this.frustumCulled = false;
  }

  get segmentCount(): number {
    return this.geometry.instanceCount;
  }

  /** Returns false when `count` exceeds the capacity; the caller rebuilds then. */
  setSegments(values: Float32Array, count: number): boolean {
    if (count > this.capacity) return false;
    (this.segments.array as Float32Array).set(values.subarray(0, count * 6));
    this.segments.clearUpdateRanges();
    this.segments.addUpdateRange(0, count * 6);
    this.segments.needsUpdate = true;
    this.geometry.instanceCount = count;
    return true;
  }
}

export function bondCapacity(count: number): number {
  return Math.ceil(count * 1.25) + 64;
}

function installStickShader(material: THREE.MeshStandardMaterial, radius: number): void {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>
attribute vec3 bondFrom;
attribute vec3 bondTo;`)
      .replace("#include <beginnormal_vertex>", `vec3 bondAxis = bondTo - bondFrom;
float bondLength = length(bondAxis);
vec3 bondY = bondLength > 1e-6 ? bondAxis / bondLength : vec3(0.0, 1.0, 0.0);
vec3 bondX = normalize(cross(abs(bondY.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), bondY));
vec3 bondZ = cross(bondX, bondY);
vec3 objectNormal = bondX * normal.x + bondY * normal.y + bondZ * normal.z;`)
      .replace("#include <begin_vertex>", `vec3 transformed = bondFrom + bondAxis * (position.y + 0.5)
  + (bondX * position.x + bondZ * position.z) * ${radius.toFixed(6)};`);
  };
  material.customProgramCacheKey = () => `pqviewer-bond-stick-${radius.toFixed(6)}`;
}
