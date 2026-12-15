type BlitRenderer = {
  renderFrameBuffertoScreen?: () => void;
  disableAttributes?: () => void;
};

// 3Dmol 3.0 leaves mesh attributes enabled for its screen pass; once their
// buffers are deleted, WebGL rejects the draw and the frame is lost.
export function guardScreenBlit(renderer: unknown): boolean {
  const target = renderer as BlitRenderer | null;
  const blit = target?.renderFrameBuffertoScreen;
  const disable = target?.disableAttributes;
  if (!target || typeof blit !== "function" || typeof disable !== "function") return false;
  target.renderFrameBuffertoScreen = function guardedBlit(this: BlitRenderer) {
    disable.call(target);
    blit.call(target);
  };
  return true;
}
