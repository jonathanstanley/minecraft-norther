import * as THREE from "three";
import { fetchBlob, fetchJson } from "./fetch";
import { resolveTextureUrl, type VanillaLayout } from "./paths";
import type { LoadedTexture, McMeta, PreviewMode } from "./types";

type FrameSpec = { index: number; time: number };

function configureTexture(texture: THREE.Texture) {
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
}

function framesFromMeta(meta: McMeta | null, frameCount: number): { frames: FrameSpec[]; interpolate: boolean } {
  const animation = meta?.animation;
  const defaultTime = Math.max(1, animation?.frametime ?? 1);
  if (!animation) {
    return {
      frames: Array.from({ length: frameCount }, (_, index) => ({ index, time: defaultTime })),
      interpolate: false,
    };
  }
  if (!animation.frames || animation.frames.length === 0) {
    return {
      frames: Array.from({ length: frameCount }, (_, index) => ({ index, time: defaultTime })),
      interpolate: Boolean(animation.interpolate),
    };
  }
  const frames = animation.frames.map((frame) =>
    typeof frame === "number" ? { index: frame, time: defaultTime } : { index: frame.index, time: frame.time ?? defaultTime },
  );
  return { frames, interpolate: Boolean(animation.interpolate) };
}

async function bitmapFromBlob(blob: Blob): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob);
    } catch {
      // Fall through to HTML image decoding.
    }
  }
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.decoding = "async";
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("image decode failed"));
      image.src = url;
    });
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  source: ImageBitmap | HTMLImageElement,
  frameIndex: number,
  frameW: number,
  frameH: number,
  columns: number,
) {
  const col = frameIndex % columns;
  const row = Math.floor(frameIndex / columns);
  ctx.clearRect(0, 0, frameW, frameH);
  ctx.drawImage(source, col * frameW, row * frameH, frameW, frameH, 0, 0, frameW, frameH);
}

export async function loadPreviewTexture(
  layout: VanillaLayout,
  textureId: string,
  mode: PreviewMode,
): Promise<LoadedTexture | null> {
  const resolved = await resolveTextureUrl(layout, textureId, mode);
  if (!resolved) return null;
  const blob = await fetchBlob(resolved.url);
  if (!blob) return null;
  const source = await bitmapFromBlob(blob);
  const width = "width" in source ? source.width : 16;
  const height = "height" in source ? source.height : 16;
  const meta = (await fetchJson<McMeta>(resolved.mcmetaUrl)) ?? null;
  const frameW = meta?.animation?.width || width;
  const tall = height > width && height % width === 0;
  const frameH = meta?.animation?.height || (tall ? width : height);
  const columns = Math.max(1, Math.floor(width / frameW));
  const rows = Math.max(1, Math.floor(height / frameH));
  const frameCount = Math.max(1, columns * rows);
  const animated = Boolean(meta?.animation) || frameCount > 1;

  if (!animated) {
    const texture = new THREE.Texture(source as unknown as HTMLImageElement);
    configureTexture(texture);
    texture.needsUpdate = true;
    return {
      texture,
      animated: false,
      tick: () => {},
      dispose: () => {
        texture.dispose();
        if ("close" in source) source.close();
      },
    };
  }

  const canvas = document.createElement("canvas");
  canvas.width = frameW;
  canvas.height = frameH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  const { frames, interpolate } = framesFromMeta(meta, frameCount);
  drawFrame(ctx, source, frames[0]?.index ?? 0, frameW, frameH, columns);
  const texture = new THREE.CanvasTexture(canvas);
  configureTexture(texture);

  let lastKey = "";
  const tick = (timeMs: number) => {
    const total = frames.reduce((sum, frame) => sum + frame.time, 0) || 1;
    const tickIndex = Math.floor(timeMs / 50) % total;
    let cursor = 0;
    let current = frames[0];
    let next = frames[0];
    let local = 0;
    for (let i = 0; i < frames.length; i++) {
      const frame = frames[i];
      if (tickIndex < cursor + frame.time) {
        current = frame;
        next = frames[(i + 1) % frames.length];
        local = tickIndex - cursor;
        break;
      }
      cursor += frame.time;
    }
    const key = `${current.index}:${interpolate ? local : 0}`;
    if (key === lastKey) return;
    lastKey = key;
    drawFrame(ctx, source, current.index, frameW, frameH, columns);
    if (interpolate && current.time > 1) {
      const overlay = document.createElement("canvas");
      overlay.width = frameW;
      overlay.height = frameH;
      const octx = overlay.getContext("2d");
      if (octx) {
        octx.imageSmoothingEnabled = false;
        drawFrame(octx, source, next.index, frameW, frameH, columns);
        ctx.globalAlpha = local / current.time;
        ctx.drawImage(overlay, 0, 0);
        ctx.globalAlpha = 1;
      }
    }
    texture.needsUpdate = true;
  };

  return {
    texture,
    animated: true,
    tick,
    dispose: () => {
      texture.dispose();
      if ("close" in source) source.close();
    },
  };
}

export async function readTexturePixels(
  layout: VanillaLayout,
  textureId: string,
  mode: PreviewMode,
): Promise<{ data: Uint8ClampedArray; width: number; height: number } | null> {
  const resolved = await resolveTextureUrl(layout, textureId, mode);
  if (!resolved) return null;
  const blob = await fetchBlob(resolved.url);
  if (!blob) return null;
  const source = await bitmapFromBlob(blob);
  const width = source.width;
  const height = source.height;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.min(height, width);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(source, 0, 0, width, canvas.height, 0, 0, width, canvas.height);
  if ("close" in source) source.close();
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return { data: image.data, width: canvas.width, height: canvas.height };
}

export function fallbackTexture(color = 0xff00ff): LoadedTexture {
  const data = new Uint8Array([color === 0xff00ff ? 248 : 180, 0, 248, 255, 20, 20, 20, 255, 20, 20, 20, 255, 248, 0, 248, 255]);
  const texture = new THREE.DataTexture(data, 2, 2);
  configureTexture(texture);
  return { texture, animated: false, tick: () => {}, dispose: () => texture.dispose() };
}
