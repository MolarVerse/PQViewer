import { Vector3 } from "three";
import type { CellBasis, Pbc } from "./model";

export interface SurfaceVertex {
  point: Vector3;
  atom: number;
}

// Split before translating: wrapping individual vertices stretches faces across the box.
export function wrapSurfacePrimitive(
  vertices: SurfaceVertex[],
  basis: CellBasis,
  pbc: Pbc,
  center: Vector3,
): SurfaceVertex[][] {
  const polygon = vertices.length > 2;
  let pieces = [vertices];
  for (let axis = 0; axis < 3; axis++) {
    if (!pbc[axis]) continue;
    const normal = basis.reciprocal[axis];
    const origin = center.dot(normal);
    const coord = ({ point }: SurfaceVertex) => point.dot(normal) - origin;
    pieces = pieces.flatMap((piece) => {
      const coords = piece.map(coord);
      const min = Math.min(...coords);
      const max = Math.max(...coords);
      const eps = 1e-7;
      if (min >= -0.5 - eps && max <= 0.5 + eps) return [piece];
      const first = Math.floor(min + 0.5 + eps);
      const last = Math.max(first, Math.ceil(max - 0.5 - eps));
      const result: SurfaceVertex[][] = [];
      // An inferred nearest-image shell is local, even in a primitive cell.
      if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last) || last - first > 8) return result;
      for (let tile = first; tile <= last; tile++) {
        let part = piece;
        if (tile > first) part = clip(part, polygon, (v) => coord(v) - (tile - 0.5));
        if (tile < last) part = clip(part, polygon, (v) => tile + 0.5 - coord(v));
        if (part.length < (polygon ? 3 : 2)) continue;
        result.push(tile === 0 ? part : part.map(({ point, atom }) => ({
          point: point.clone().addScaledVector(basis.vectors[axis], -tile),
          atom,
        })));
      }
      return result;
    });
  }
  return pieces;
}

function clip(
  vertices: SurfaceVertex[],
  polygon: boolean,
  distance: (v: SurfaceVertex) => number,
): SurfaceVertex[] {
  const kept: SurfaceVertex[] = [];
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i];
    const da = distance(a);
    if (da >= 0) kept.push(a);
    if (!polygon && i + 1 === vertices.length) break;
    const b = vertices[(i + 1) % vertices.length];
    const db = distance(b);
    if (da * db < 0) kept.push({ point: a.point.clone().lerp(b.point, da / (da - db)), atom: -1 });
  }
  return kept;
}
