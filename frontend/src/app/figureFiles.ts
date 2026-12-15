import type { FigureAnnotation, FigureOutput } from "../figureRecipe";
import type { CellOffset } from "../types";
import { safeFileBase } from "./format";

export function figureFileName(
  name: string | undefined,
  width: number,
  height: number,
  format: "png" | "tiff",
): string {
  return `${safeFileBase(name, "molecule")}-${width}x${height}.${format}`;
}

export function figureRecipeFileName(name: string | undefined): string {
  return `${safeFileBase(name, "molecule")}.pqfigure.json`;
}

export function cloneFigureOutput(output: FigureOutput): FigureOutput {
  return {
    ...output,
    background: output.background.kind === "transparent"
      ? { kind: "transparent" }
      : { kind: "solid", color: output.background.color },
  };
}

export function cloneFigureAnnotations(
  annotations: readonly FigureAnnotation[],
): FigureAnnotation[] {
  return annotations.map((annotation) => {
    if (annotation.kind === "atom-label") {
      return {
        ...annotation,
        atom: {
          atom: annotation.atom.atom,
          image: [...annotation.atom.image] as CellOffset,
        },
        ...(annotation.offset
          ? { offset: [...annotation.offset] as [number, number] }
          : {}),
      };
    }
    return { ...annotation };
  });
}

export function isHeadlessFigureMode(): boolean {
  return new URLSearchParams(window.location.search).get("headless") === "1";
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
