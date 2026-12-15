import type { AtomSelection } from "../types";

export type PinnedMeasurement = {
  id: number;
  selections: AtomSelection[];
  minimumImage: boolean;
};
