"use client";

import { ViewTransitions, useTransitionRouter } from "next-view-transitions";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { cancelViewTransition, navigateToAnchor } from "@/lib/view-transition";
import { usePathname, useRouter } from "next/navigation";

type Options = { replace?: boolean; scroll?: boolean };
type Navigation = { navigate: (href: string, options?: Options) => void };
const NavigationContext = createContext<Navigation | null>(null);

function Router({ children }: { children: ReactNode }) {
  const router = useTransitionRouter();
  const nativeRouter = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    let pendingRestore: (() => void) | undefined;
    const onHistory = (event: PopStateEvent) => {
      if (window.location.pathname !== pathname) return;
      const url = new URL(window.location.href);
      const saved = event.state?.__portfolioScroll;
      if (!url.hash && !saved) return;
      const position: [number, number] | undefined = Array.isArray(saved) && saved.length === 2 && saved.every(Number.isFinite)
        ? [saved[0], saved[1]] : undefined;
      pendingRestore?.();
      const restoration = window.history.scrollRestoration;
      window.history.scrollRestoration = "manual";
      const restore = () => {
        if (pendingRestore !== restore) return;
        window.history.scrollRestoration = restoration;
        pendingRestore = undefined;
      };
      pendingRestore = restore;
      if (!navigateToAnchor(url, true, position, restore)) restore();
    };
    window.addEventListener("popstate", onHistory);
    return () => { window.removeEventListener("popstate", onHistory); pendingRestore?.(); };
  }, [pathname]);
  const value = useMemo<Navigation>(() => ({
    navigate(href, options = {}) {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) {
        window.location.assign(url.href);
        return;
      }
      const sameDocument = url.pathname === window.location.pathname && url.search === window.location.search;
      if (sameDocument && options.scroll !== false && navigateToAnchor(url, options.replace)) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const implementation = !document.startViewTransition || reduced ? nativeRouter : router;
      const navigate = options.replace ? implementation.replace : implementation.push;
      cancelViewTransition();
      document.documentElement.dataset.transition = "route";
      // The App Router adapter keeps the snapshot open until React commits.
      navigate(url.pathname + url.search + url.hash, { scroll: options.scroll ?? true });
    },
  }), [router, nativeRouter]);
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  return <ViewTransitions><Router>{children}</Router></ViewTransitions>;
}

export function useSiteRouter() {
  const router = useContext(NavigationContext);
  if (!router) throw new Error("useSiteRouter requires NavigationProvider");
  return router;
}
