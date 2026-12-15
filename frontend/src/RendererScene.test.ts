import { describe, expect, it } from "vitest";
import { resolveRendererEngine } from "./RendererScene";

describe("renderer selection", () => {
  it("uses the bundled 3Dmol engine for interactive viewing", () => {
    expect(resolveRendererEngine("")).toBe("3dmol");
    expect(resolveRendererEngine("?renderer=3dmol")).toBe("3dmol");
  });

  it("opens the three.js engine only when the URL asks for it", () => {
    expect(resolveRendererEngine("?renderer=three")).toBe("three");
    expect(resolveRendererEngine("?renderer=other")).toBe("3dmol");
  });
});
