const jsonCache = new Map<string, Promise<unknown | null>>();
const okCache = new Map<string, Promise<boolean>>();
const blobCache = new Map<string, Promise<Blob | null>>();

export function siteBase(): string {
  const env = import.meta.env.BASE_URL || "/";
  if (env && env !== "/") return env.endsWith("/") ? env : `${env}/`;
  if (typeof location !== "undefined" && location.pathname.startsWith("/minecraft-norther")) {
    return "/minecraft-norther/";
  }
  return "/";
}

export function joinUrl(base: string, path: string): string {
  if (!path) return base;
  if (/^https?:\/\//.test(path) || path.startsWith("/")) return path;
  return `${base.endsWith("/") ? base : `${base}/`}${path.replace(/^\.\//, "")}`;
}

export function fetchOk(url: string): Promise<boolean> {
  const cached = okCache.get(url);
  if (cached) return cached;
  const pending = fetch(url, { method: "GET" })
    .then((res) => res.ok)
    .catch(() => false);
  okCache.set(url, pending);
  return pending;
}

export function fetchJson<T>(url: string): Promise<T | null> {
  const cached = jsonCache.get(url);
  if (cached) return cached as Promise<T | null>;
  const pending = fetch(url)
    .then(async (res) => {
      if (!res.ok) return null;
      return (await res.json()) as T;
    })
    .catch(() => null);
  jsonCache.set(url, pending);
  return pending;
}

export function fetchBlob(url: string): Promise<Blob | null> {
  const cached = blobCache.get(url);
  if (cached) return cached;
  const pending = fetch(url)
    .then(async (res) => (res.ok ? await res.blob() : null))
    .catch(() => null);
  blobCache.set(url, pending);
  return pending;
}

export function clearPreviewCaches() {
  jsonCache.clear();
  okCache.clear();
  blobCache.clear();
}
