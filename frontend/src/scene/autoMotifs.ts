import { Vector3 } from "three";
import type { ScenePresentation } from "../types";
import {
  coordinationPolyhedron, coordinationShell, DISPLAY_COORDINATION_CENTERS,
  type CoordinationPolyhedron, type CoordinationPolyhedraInput,
} from "./polyhedra";

const metals = new Set([3,4,11,12,13,19,20,31,37,38,49,50,55,56,81,82,
  ...range(21,30), ...range(39,48), ...range(57,80)]);
const donors = new Set([7,8,9,15,16,17,33,34,35,52,53]);
const tetra = Array(6).fill(-1/3);
const octa = [-1,-1,-1,...Array(12).fill(0)];
const rules = [
  { centers: new Set([8]), corners: metals, shapes: [tetra], cluster: true },
  { centers: metals, corners: donors, shapes: [tetra,octa], cluster: false },
  { centers: new Set([14,32]), corners: new Set([8]), shapes: [tetra], cluster: false },
];

export type RenderPresentation = ScenePresentation & { motifs?: CoordinationPolyhedron[] };

function range(first: number, last: number) {
  return Array.from({length: last-first+1}, (_,i) => first+i);
}

export function autoMotifs(input: CoordinationPolyhedraInput, visible: ReadonlySet<number>) {
  const adjacency = new Map<number, number[]>();
  const numbers = input.atomicNumbers;
  for (const [a,b] of input.bonds) {
    for (const [i,j] of [[a,b],[b,a]]) {
      if (!rules.some(r => r.centers.has(numbers[i]) && r.corners.has(numbers[j]))) continue;
      if (!adjacency.has(i)) adjacency.set(i, []);
    }
  }
  for (const [a,b] of input.bonds) {
    adjacency.get(a)?.push(b);
    adjacency.get(b)?.push(a);
  }
  const uses = new Map<number,number>();
  const clusters: CoordinationPolyhedron[] = [], local: CoordinationPolyhedron[] = [];
  if (adjacency.size <= 2048) for (const [i, ns] of adjacency) {
    const shell = coordinationShell(input,i,ns,7);
    for (const rule of rules) {
      if (!rule.centers.has(numbers[i]) || !shell.every(n => rule.corners.has(numbers[n.atom]))) continue;
      if (rule.cluster && shell.length >= 3) {
        for (const {atom} of shell) uses.set(atom,(uses.get(atom) ?? 0)+1);
      }
      const shapes = rule.shapes.filter(s => s.length === shell.length*(shell.length-1)/2);
      if (!shapes.length || shell.at(-1)!.distance > shell[0].distance*1.25) continue;
      if (!visible.has(i) || shell.some(n => !visible.has(n.atom))) continue;
      const center = new Vector3().fromArray(input.positions,3*i);
      const dirs = shell.map(n => n.point.clone().sub(center).normalize());
      const dots = dirs.flatMap((v,k) => dirs.slice(k+1).map(w => v.dot(w))).sort((a,b) => a-b);
      if (!shapes.some(s => s.every((x,k) => Math.abs(x-dots[k]) < 0.24))) continue;
      const hull = coordinationPolyhedron(input,i,shell);
      if (hull) (rule.cluster ? clusters : local).push(hull);
    }
  }
  const isolated = clusters.filter(h => h.ligandAtoms.every(j => uses.get(j)===1));
  const result = isolated.length ? isolated : local;
  const motifs = result.length <= DISPLAY_COORDINATION_CENTERS ? result : [];
  const label = motifs.length
    ? `${motifs.length} ${isolated.length ? "metal cluster" : "coordination shell"}${motifs.length===1 ? "" : "s"}`
    : "Ball + stick";
  return { motifs, label };
}
