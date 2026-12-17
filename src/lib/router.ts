import { useEffect, useSyncExternalStore } from "react";

function getPath(): string {
  const hash = window.location.hash.replace(/^#/, "");
  return hash.startsWith("/") ? hash : "/";
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

/** Hash routing keeps the site working on any static host (e.g. GitHub Pages) with no server config. */
export function usePath(): string {
  return useSyncExternalStore(subscribe, getPath, () => "/");
}

export function href(to: string): string {
  return `#${to}`;
}

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
