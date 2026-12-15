import type { CellParameters } from "../structureEditing";

export function cellParameterValues(parameters: CellParameters): string[] {
  return [
    parameters.a,
    parameters.b,
    parameters.c,
    parameters.alpha,
    parameters.beta,
    parameters.gamma,
  ].map(cellInputValue);
}

export function cellParametersFromValues(values: readonly string[]): CellParameters {
  if (values.length < 6) throw new Error("Cell parameters are incomplete");
  return {
    a: numericCellInput(values[0]),
    b: numericCellInput(values[1]),
    c: numericCellInput(values[2]),
    alpha: numericCellInput(values[3]),
    beta: numericCellInput(values[4]),
    gamma: numericCellInput(values[5]),
  };
}

export function cellInputValue(value: number): string {
  return Number(value.toPrecision(10)).toString();
}

export function numericCellInput(value: string): number {
  if (value.trim() === "") throw new Error("Every numeric field is required");
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) throw new Error("Values must be finite numbers");
  return parsed;
}

export function replaceStringValue(
  values: readonly string[],
  index: number,
  value: string,
): string[] {
  return values.map((current, currentIndex) => currentIndex === index ? value : current);
}
