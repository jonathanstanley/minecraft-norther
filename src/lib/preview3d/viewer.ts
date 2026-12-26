import * as THREE from "three";
import { resolvePreviewSpec } from "./catalog";
import { loadLayout } from "./paths";
import { buildPreviewObject, centerObject, disposeObject } from "./scene";
import type { LoadedTexture, PreviewMode, PreviewMountOptions, PreviewSize, PreviewSpec } from "./types";

type LiveView = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  textures: LoadedTexture[];
  width: number;
  height: number;
  theta: number;
  phi: number;
  radius: number;
  dirty: boolean;
  dragging: boolean;
  lastX: number;
  lastY: number;
  dispose: () => void;
};

const views = new Set<LiveView>();
let renderer: THREE.WebGLRenderer | null = null;
let raf = 0;
let running = false;

function getRenderer(): THREE.WebGLRenderer {
  if (renderer) return renderer;
  const canvas = document.createElement("canvas");
  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    preserveDrawingBuffer: true,
    powerPreference: "low-power",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

function sizeFor(size: PreviewSize | undefined, canvas: HTMLCanvasElement): { width: number; height: number } {
  const fallback = size === "lightbox" ? 280 : 140;
  const width = Math.max(64, Math.round(canvas.clientWidth || fallback));
  const height = Math.max(64, Math.round(canvas.clientHeight || fallback));
  return { width, height };
}

function fitCamera(view: LiveView, size: THREE.Vector3) {
  const radius = Math.max(size.x, size.y, size.z, 8) * 1.15;
  view.radius = radius * 2.15;
  view.camera.near = Math.max(0.1, radius / 50);
  view.camera.far = radius * 20;
  view.camera.updateProjectionMatrix();
  placeCamera(view);
}

function placeCamera(view: LiveView) {
  const { theta, phi, radius } = view;
  view.camera.position.set(
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.cos(theta),
  );
  view.camera.lookAt(0, 0, 0);
  view.dirty = true;
}

function tick() {
  if (!running) return;
  raf = requestAnimationFrame(tick);
  const gl = getRenderer();
  const now = performance.now();
  for (const view of views) {
    for (const texture of view.textures) texture.tick(now);
    if (view.textures.some((texture) => texture.animated)) view.dirty = true;
    if (!view.dirty) continue;
    gl.setSize(view.width, view.height, false);
    gl.render(view.scene, view.camera);
    view.ctx.clearRect(0, 0, view.width, view.height);
    view.ctx.drawImage(gl.domElement, 0, 0, view.width, view.height);
    view.dirty = false;
  }
}

function startLoop() {
  if (running) return;
  running = true;
  raf = requestAnimationFrame(tick);
}

function stopLoopIfIdle() {
  if (views.size) return;
  running = false;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

function bindOrbit(view: LiveView) {
  const onPointerDown = (event: PointerEvent) => {
    view.dragging = true;
    view.lastX = event.clientX;
    view.lastY = event.clientY;
    view.canvas.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!view.dragging) return;
    const dx = event.clientX - view.lastX;
    const dy = event.clientY - view.lastY;
    if (Math.abs(dx) + Math.abs(dy) > 2) event.preventDefault();
    view.lastX = event.clientX;
    view.lastY = event.clientY;
    view.theta -= dx * 0.01;
    view.phi = Math.min(Math.PI - 0.15, Math.max(0.15, view.phi + dy * 0.01));
    placeCamera(view);
  };
  const onPointerUp = (event: PointerEvent) => {
    view.dragging = false;
    if (view.canvas.hasPointerCapture(event.pointerId)) view.canvas.releasePointerCapture(event.pointerId);
  };
  const stopClose = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  view.canvas.addEventListener("pointerdown", onPointerDown);
  view.canvas.addEventListener("pointermove", onPointerMove);
  view.canvas.addEventListener("pointerup", onPointerUp);
  view.canvas.addEventListener("pointercancel", onPointerUp);
  view.canvas.addEventListener("click", stopClose);
  return () => {
    view.canvas.removeEventListener("pointerdown", onPointerDown);
    view.canvas.removeEventListener("pointermove", onPointerMove);
    view.canvas.removeEventListener("pointerup", onPointerUp);
    view.canvas.removeEventListener("pointercancel", onPointerUp);
    view.canvas.removeEventListener("click", stopClose);
  };
}

export type MountedPreview = {
  spec: PreviewSpec;
  missing: string[];
  dispose: () => void;
};

export async function mountPreview(canvas: HTMLCanvasElement, options: PreviewMountOptions): Promise<MountedPreview> {
  const layout = await loadLayout(options.vanillaBase);
  const spec = resolvePreviewSpec({
    kind: options.kind,
    id: options.id,
    name: options.name,
    slug: options.slug,
    variant: options.variant,
    fallback: options.mode === "proposed" ? options.fallbackProposed || options.fallback : options.fallback,
    manifest: layout.manifest,
  });

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  const { width, height } = sizeFor(options.size, canvas);
  canvas.width = width;
  canvas.height = height;
  ctx.imageSmoothingEnabled = false;

  if (spec.kind === "scene") {
    return { spec, missing: ["scene"], dispose: () => {} };
  }

  const mode: PreviewMode = options.mode ?? "original";
  const built = await buildPreviewObject(layout, spec, mode);
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 0.7);
  key.position.set(0.6, 1, 0.45);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.4);
  fill.position.set(-0.7, 0.35, -0.4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.25);
  rim.position.set(0.1, -0.4, 0.8);
  scene.add(rim);

  const root = new THREE.Group();
  root.add(built.group);
  const size = centerObject(root);
  scene.add(root);

  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 200);
  const view: LiveView = {
    canvas,
    ctx,
    scene,
    camera,
    root,
    textures: built.textures,
    width,
    height,
    theta: spec.kind === "entity" || spec.id.includes("skull") ? Math.PI * 0.75 : Math.PI * 0.25,
    phi: Math.PI * 0.36,
    radius: 40,
    dirty: true,
    dragging: false,
    lastX: 0,
    lastY: 0,
    dispose: () => {},
  };
  fitCamera(view, size);
  const unbind = bindOrbit(view);
  view.dispose = () => {
    unbind();
    views.delete(view);
    disposeObject(scene);
    for (const texture of built.textures) texture.dispose();
    stopLoopIfIdle();
  };
  views.add(view);
  startLoop();
  return { spec, missing: built.missing, dispose: view.dispose };
}

export function previewRendererCount(): number {
  return renderer ? 1 : 0;
}
