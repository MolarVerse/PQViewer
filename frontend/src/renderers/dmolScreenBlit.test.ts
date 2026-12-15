import { describe, expect, it } from "vitest";
import { guardScreenBlit } from "./dmolScreenBlit";

describe("guardScreenBlit", () => {
  it("disables stale attributes before the screen pass", () => {
    const calls: string[] = [];
    const renderer = {
      renderFrameBuffertoScreen: () => calls.push("blit"),
      disableAttributes: () => calls.push("disable"),
    };
    expect(guardScreenBlit(renderer)).toBe(true);
    renderer.renderFrameBuffertoScreen();
    expect(calls).toEqual(["disable", "blit"]);
  });

  it("leaves renderers without the hooks alone", () => {
    expect(guardScreenBlit(null)).toBe(false);
    expect(guardScreenBlit({ renderFrameBuffertoScreen: () => undefined })).toBe(false);
  });
});
