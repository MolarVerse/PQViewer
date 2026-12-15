import * as THREE from "three";

// Quad half-size relative to the radius; covers the sphere's silhouette under perspective.
const QUAD_SCALE = 1.5;

/**
 * Atoms drawn as ray-traced spheres on camera-facing quads.
 * One draw call; a frame update only rewrites the center buffer.
 * Lighting comes from MeshStandardMaterial, so it matches the mesh spheres.
 */
export class AtomImpostors extends THREE.Mesh<THREE.InstancedBufferGeometry, THREE.MeshStandardMaterial> {
  readonly isAtomImpostors = true;
  readonly atomCount: number;
  readonly centers: Float32Array;
  readonly radii: Float32Array;
  readonly colors: Float32Array;
  private readonly centerAttribute: THREE.InstancedBufferAttribute;
  private readonly radiusAttribute: THREE.InstancedBufferAttribute;
  private readonly colorAttribute: THREE.InstancedBufferAttribute;

  constructor(count: number, material: THREE.MeshStandardMaterial) {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(
      [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0],
      3,
    ));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    const centers = new Float32Array(count * 3);
    const radii = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const centerAttribute = new THREE.InstancedBufferAttribute(centers, 3).setUsage(THREE.DynamicDrawUsage);
    const radiusAttribute = new THREE.InstancedBufferAttribute(radii, 1);
    const colorAttribute = new THREE.InstancedBufferAttribute(colors, 3);
    geometry.setAttribute("atomCenter", centerAttribute);
    geometry.setAttribute("atomRadius", radiusAttribute);
    geometry.setAttribute("atomColor", colorAttribute);
    geometry.instanceCount = count;
    installImpostorShader(material);
    super(geometry, material);
    this.atomCount = count;
    this.centers = centers;
    this.radii = radii;
    this.colors = colors;
    this.centerAttribute = centerAttribute;
    this.radiusAttribute = radiusAttribute;
    this.colorAttribute = colorAttribute;
    // Billboards have no meaningful bounds; culling per object would hide off-center atoms.
    this.frustumCulled = false;
  }

  setColorAt(index: number, color: THREE.Color): void {
    color.toArray(this.colors, index * 3);
  }

  commitCenters(): void {
    this.centerAttribute.needsUpdate = true;
  }

  commitStyle(): void {
    this.radiusAttribute.needsUpdate = true;
    this.colorAttribute.needsUpdate = true;
  }

  override raycast(raycaster: THREE.Raycaster, intersects: THREE.Intersection[]): void {
    const inverse = new THREE.Matrix4().copy(this.matrixWorld).invert();
    const ray = raycaster.ray.clone().applyMatrix4(inverse);
    const center = new THREE.Vector3();
    const offset = new THREE.Vector3();
    let best = -1;
    let bestT = Infinity;
    for (let index = 0; index < this.atomCount; index += 1) {
      const t = raySphere(ray, center.fromArray(this.centers, index * 3), this.radii[index], offset);
      if (t !== null && t < bestT) {
        bestT = t;
        best = index;
      }
    }
    if (best < 0) return;
    const point = ray.at(bestT, new THREE.Vector3()).applyMatrix4(this.matrixWorld);
    const distance = raycaster.ray.origin.distanceTo(point);
    if (distance < raycaster.near || distance > raycaster.far) return;
    intersects.push({ distance, point, object: this, instanceId: best });
  }
}

export function isAtomImpostors(object: unknown): object is AtomImpostors {
  return object instanceof AtomImpostors;
}

export function raySphere(
  ray: THREE.Ray,
  center: THREE.Vector3,
  radius: number,
  scratch = new THREE.Vector3(),
): number | null {
  const oc = scratch.subVectors(ray.origin, center);
  const b = oc.dot(ray.direction);
  const c = oc.lengthSq() - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  const near = -b - root;
  if (near >= 0) return near;
  const far = -b + root;
  return far >= 0 ? far : null;
}

function installImpostorShader(material: THREE.MeshStandardMaterial): void {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>
attribute vec3 atomCenter;
attribute float atomRadius;
attribute vec3 atomColor;
varying vec3 vImpostorCenter;
varying float vImpostorRadius;
varying vec3 vImpostorColor;`)
      .replace("#include <project_vertex>", `vec4 impostorCenter = modelViewMatrix * vec4(atomCenter, 1.0);
float impostorRadius = atomRadius * length(modelViewMatrix[0].xyz);
vec4 mvPosition = impostorCenter + vec4(position.xy * impostorRadius * ${QUAD_SCALE.toFixed(2)}, 0.0, 0.0);
gl_Position = projectionMatrix * mvPosition;
vImpostorCenter = impostorCenter.xyz;
vImpostorRadius = impostorRadius;
vImpostorColor = atomColor;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
uniform mat4 projectionMatrix;
varying vec3 vImpostorCenter;
varying float vImpostorRadius;
varying vec3 vImpostorColor;
vec3 impostorRawViewPosition() { return vViewPosition; }
vec3 impostorHit;
#define vViewPosition (-impostorHit)`)
      .replace("void main() {", `void main() {
  vec3 impostorFragment = -impostorRawViewPosition();
  vec3 impostorOrigin = isOrthographic ? vec3(impostorFragment.xy, 0.0) : vec3(0.0);
  vec3 impostorDirection = isOrthographic ? vec3(0.0, 0.0, -1.0) : normalize(impostorFragment);
  vec3 impostorOffset = impostorOrigin - vImpostorCenter;
  float impostorB = dot(impostorOffset, impostorDirection);
  float impostorC = dot(impostorOffset, impostorOffset) - vImpostorRadius * vImpostorRadius;
  float impostorDisc = impostorB * impostorB - impostorC;
  // Distance from the ray to the center; a one-pixel ramp at the rim feeds alpha-to-coverage.
  float impostorMiss = sqrt(max(dot(impostorOffset, impostorOffset) - impostorB * impostorB, 0.0));
  float impostorCoverage = clamp((vImpostorRadius - impostorMiss) / max(fwidth(impostorMiss), 1e-6) + 0.5, 0.0, 1.0);
  if (impostorCoverage <= 0.0) discard;
  impostorHit = impostorOrigin + impostorDirection * (-impostorB - sqrt(max(impostorDisc, 0.0)));
  vec4 impostorClip = projectionMatrix * vec4(impostorHit, 1.0);
  gl_FragDepth = 0.5 * impostorClip.z / impostorClip.w + 0.5;`)
      .replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb *= vImpostorColor;
diffuseColor.a *= impostorCoverage;`)
      .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
normal = normalize(impostorHit - vImpostorCenter);
nonPerturbedNormal = normal;`);
  };
  material.alphaToCoverage = true;
  material.customProgramCacheKey = () => "pqviewer-atom-impostor";
}
