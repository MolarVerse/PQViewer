import { framePbc } from "../RendererScene";
import { hillFormula } from "../scientificSelection";
import type { SceneSelectionContext, SelectionIndex } from "../scientificSelection";
import { measureAtomSelection } from "../selection";
import type { AtomSelection, FrameData, Manifest } from "../types";
import { atomSelectionLabel, formatNumber } from "./format";
import type { PinnedMeasurement } from "./types";

export function measurementPbc(frame: FrameData | null): [boolean, boolean, boolean] {
  const values = frame?.header.pbc;
  if (Array.isArray(values) && values.length === 3) {
    return [Boolean(values[0]), Boolean(values[1]), Boolean(values[2])];
  }
  return framePbc(frame);
}

export function sameAtomSelectionValue(left: AtomSelection, right: AtomSelection): boolean {
  return left.atom === right.atom
    && left.image[0] === right.image[0]
    && left.image[1] === right.image[1]
    && left.image[2] === right.image[2];
}

export function sameSelectionList(
  left: readonly AtomSelection[],
  right: readonly AtomSelection[],
): boolean {
  return left.length === right.length
    && left.every((selection, index) => sameAtomSelectionValue(selection, right[index]));
}

export function positionsForSelections(
  index: SelectionIndex,
  selections: readonly AtomSelection[],
): Float64Array | null {
  const positions = new Float64Array(selections.length * 3);
  for (let selectionIndex = 0; selectionIndex < selections.length; selectionIndex += 1) {
    const position = index.displayedPosition(selections[selectionIndex]);
    if (!position) return null;
    positions.set(position, selectionIndex * 3);
  }
  return positions;
}

export function formulaForSelections(
  context: SceneSelectionContext,
  selections: readonly AtomSelection[],
): string {
  const atoms = new Set<number>();
  const atomicNumbers: number[] = [];
  for (const selection of selections) {
    if (
      selection.atom < 0
      || selection.atom >= context.count
      || atoms.has(selection.atom)
    ) continue;
    atoms.add(selection.atom);
    atomicNumbers.push(context.atomicNumbers[selection.atom]);
  }
  return hillFormula(atomicNumbers);
}

export function measureDisplayedPositions(
  positions: ArrayLike<number>,
  minimumImage: boolean,
  cell: ArrayLike<number> | null,
  pbc: readonly [boolean, boolean, boolean],
) {
  const count = Math.floor(positions.length / 3);
  return measureAtomSelection(
    positions,
    Array.from({ length: count }, (_, index) => index),
    minimumImage && cell && pbc.some(Boolean)
      ? { mode: "minimum-image", cell, pbc }
      : { mode: "direct" },
  );
}

export function measurementReadout(
  manifest: Manifest,
  index: SelectionIndex,
  pin: PinnedMeasurement,
  cell: ArrayLike<number> | null,
  pbc: readonly [boolean, boolean, boolean],
): { title: string; value: string } {
  const labels = pin.selections.map((selection) => atomSelectionLabel(manifest, selection));
  const positions = positionsForSelections(index, pin.selections);
  const measurement = positions
    ? measureDisplayedPositions(
        positions,
        pin.minimumImage,
        cell,
        pbc,
      )
    : null;
  if (!measurement?.ok) {
    return { title: labels.join("–") || "Measurement", value: "—" };
  }
  return {
    title: `${measurement.kind[0].toUpperCase()}${measurement.kind.slice(1)} · ${labels.join("–")}`,
    value: `${formatNumber(measurement.value)} ${measurement.unit === "angstrom" ? "Å" : "°"}`,
  };
}

export function selectedPosition(positions: Float64Array | null, index: number): Float64Array | null {
  if (!positions || index < 0 || positions.length < (index + 1) * 3) return null;
  return positions.slice(index * 3, index * 3 + 3);
}

export function atomSelectionKey(selection: AtomSelection): string {
  return `${selection.atom}:${selection.image.join(",")}`;
}

export function measurementSelectionTitle(manifest: Manifest, selections: readonly AtomSelection[]): string {
  const kind = selections.length === 2
    ? "Distance"
    : selections.length === 3
      ? "Angle"
      : "Dihedral";
  return `${kind} · ${selections.map((selection) => atomSelectionLabel(manifest, selection)).join("–")}`;
}

export function uniqueAtomIndices(
  values: readonly number[],
  atomCount: number,
): number[] {
  return [...new Set(values.filter((value) => (
    Number.isSafeInteger(value) && value >= 0 && value < atomCount
  )))].sort((left, right) => left - right);
}

export function largestCompatibleMeasurementGroup(
  pins: readonly PinnedMeasurement[],
): PinnedMeasurement[] {
  const distance = pins.filter(({ selections }) => selections.length === 2);
  const angular = pins.filter(({ selections }) => (
    selections.length === 3 || selections.length === 4
  ));
  return angular.length > distance.length ? angular : distance;
}
