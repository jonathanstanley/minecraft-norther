import { resolvePreviewSpec } from "./catalog";
import { loadLayout } from "./paths";
import { mountPreview, type MountedPreview } from "./viewer";
import type { PreviewMountOptions, PreviewSize } from "./types";

type HostRecord = {
  host: HTMLElement;
  mounted: MountedPreview[];
  visible: boolean;
};

const hosts = new Map<HTMLElement, HostRecord>();
const liveCards = new Set<HTMLElement>();
const MAX_LIVE_CARDS = 10;
let observer: IntersectionObserver | null = null;
let booted = false;

function readOptions(host: HTMLElement): PreviewMountOptions {
  const size = (host.dataset.size as PreviewSize) || (host.closest(".lightbox") ? "lightbox" : "card");
  return {
    kind: host.dataset.kind,
    id: host.dataset.id,
    name: host.dataset.name,
    slug: host.dataset.slug,
    variant: host.dataset.variant,
    mode: host.dataset.mode === "proposed" ? "proposed" : "original",
    size,
    fallback: host.dataset.fallback,
    fallbackProposed: host.dataset.fallbackProposed,
    alt: host.dataset.alt || host.dataset.name,
    vanillaBase: host.dataset.vanillaBase,
  };
}

function setStatus(host: HTMLElement, text: string, kind: "fallback" | "error" | "ok" = "fallback") {
  host.dataset.state = kind;
  const status = host.querySelector<HTMLElement>("[data-preview-status]");
  if (status) status.textContent = text;
}

function showFallback(host: HTMLElement, src: string | undefined, message: string) {
  const img = host.querySelector<HTMLImageElement>("[data-preview-fallback]");
  const canvas = host.querySelector("canvas");
  if (canvas) canvas.hidden = true;
  if (img && src) {
    img.hidden = false;
    img.src = src;
    setStatus(host, message, "fallback");
    return;
  }
  setStatus(host, message, "error");
}

async function mountHost(host: HTMLElement) {
  const record = hosts.get(host);
  if (!record || record.mounted.length) return;
  const canvases = [...host.querySelectorAll<HTMLCanvasElement>("canvas[data-preview-canvas]")];
  if (!canvases.length) return;

  const layout = await loadLayout(host.dataset.vanillaBase);
  const options = readOptions(host);
  const spec = resolvePreviewSpec({ ...options, manifest: layout.manifest });
  if (spec.kind === "scene") {
    showFallback(
      host,
      options.mode === "proposed" ? options.fallbackProposed || options.fallback : options.fallback,
      "Scene preview uses the 2D image.",
    );
    return;
  }
  if (!layout.present) {
    showFallback(host, options.fallback, "Vanilla preview files are missing.");
    return;
  }

  setStatus(host, "Loading 3D preview…", "ok");
  const pair = host.dataset.mode === "pair" || canvases.length > 1;
  try {
    for (const canvas of canvases) {
      const mode = canvas.dataset.mode === "proposed" || (!pair && options.mode === "proposed") ? "proposed" : "original";
      const mounted = await mountPreview(canvas, { ...options, mode, size: options.size });
      record.mounted.push(mounted);
      canvas.hidden = false;
      const fallback = host.querySelector<HTMLImageElement>(`[data-preview-fallback][data-mode="${mode}"]`)
        ?? host.querySelector<HTMLImageElement>("[data-preview-fallback]");
      if (fallback) fallback.hidden = true;
      if (mounted.missing.length && !canvas.width) {
        showFallback(host, mode === "proposed" ? options.fallbackProposed || options.fallback : options.fallback, "Could not load this 3D preview.");
      }
    }
    const missing = record.mounted.flatMap((entry) => entry.missing);
    if (record.mounted.every((entry) => entry.missing.includes("entity-models.json") || entry.missing.length > 0) && !host.querySelector("canvas:not([hidden])")) {
      showFallback(host, options.fallback, "Vanilla preview files are missing.");
      return;
    }
    if (missing.length && record.mounted.every((entry) => entry.missing.length > 0 && !entry.spec)) {
      showFallback(host, options.fallback, "Could not load this 3D preview.");
      return;
    }
    const empty = canvases.every((canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return true;
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      for (let i = 3; i < pixels.length; i += 16) if (pixels[i] > 8) return false;
      return true;
    });
    if (empty && missing.length) {
      showFallback(
        host,
        options.mode === "proposed" ? options.fallbackProposed || options.fallback : options.fallback,
        layout.present ? "Could not load this 3D preview." : "Vanilla preview files are missing.",
      );
      return;
    }
    setStatus(host, "", "ok");
    if ((options.size ?? "card") === "card") liveCards.add(host);
  } catch {
    showFallback(host, options.fallback, "Could not start the 3D preview.");
  }
}

function unmountHost(host: HTMLElement) {
  const record = hosts.get(host);
  if (!record) return;
  for (const mounted of record.mounted) mounted.dispose();
  record.mounted = [];
  liveCards.delete(host);
  for (const canvas of host.querySelectorAll<HTMLCanvasElement>("canvas[data-preview-canvas]")) {
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function evictCardsIfNeeded(except: HTMLElement) {
  if (liveCards.size < MAX_LIVE_CARDS) return;
  for (const host of liveCards) {
    if (host === except) continue;
    const record = hosts.get(host);
    if (record && !record.visible) {
      unmountHost(host);
      if (liveCards.size < MAX_LIVE_CARDS) return;
    }
  }
}

function lightboxOpen(host: HTMLElement): boolean {
  const lightbox = host.closest(".lightbox");
  if (!lightbox) return true;
  return lightbox.id !== "" && location.hash === `#${lightbox.id}`;
}

function syncHost(host: HTMLElement) {
  const record = hosts.get(host);
  if (!record) return;
  const shouldMount = record.visible && lightboxOpen(host);
  if (shouldMount) {
    evictCardsIfNeeded(host);
    void mountHost(host);
  } else if ((host.dataset.size || "card") === "card" || host.closest(".lightbox")) {
    unmountHost(host);
  }
}

function ensureObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const host = entry.target as HTMLElement;
        const record = hosts.get(host);
        if (!record) continue;
        record.visible = entry.isIntersecting;
        syncHost(host);
      }
    },
    { rootMargin: "80px", threshold: 0.01 },
  );
  return observer;
}

export function registerPreviewHost(host: HTMLElement) {
  if (hosts.has(host)) return;
  hosts.set(host, { host, mounted: [], visible: false });
  ensureObserver().observe(host);
}

export function mountPreviewHost(host: HTMLElement) {
  registerPreviewHost(host);
  const record = hosts.get(host);
  if (record) record.visible = true;
  syncHost(host);
}

function markVisibleHosts() {
  for (const [host, record] of hosts) {
    const rect = host.getBoundingClientRect();
    const visible = rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    if (visible) record.visible = true;
    syncHost(host);
  }
}

export function bootPreview3D(root: ParentNode = document) {
  for (const host of root.querySelectorAll<HTMLElement>("[data-preview3d]")) {
    registerPreviewHost(host);
  }
  if (booted) {
    markVisibleHosts();
    return;
  }
  booted = true;
  window.addEventListener("hashchange", () => {
    for (const host of hosts.keys()) syncHost(host);
  });
  requestAnimationFrame(markVisibleHosts);
}

export function disposeAllPreviews() {
  for (const host of hosts.keys()) unmountHost(host);
}
