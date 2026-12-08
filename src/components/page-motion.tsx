"use client";
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
export default function PageMotion() {
  const path = usePathname();
  const entered = useRef(false);
  useLayoutEffect(() => {
    // Keep this page's root even after React detaches it during navigation.
    const root = document.querySelector("main");
    if (!root) return;
    // Route snapshots handle the handoff; replaying the initial hero entrance flickers.
    if (entered.current) root.querySelector(".hero[data-enter]")?.setAttribute("data-enter", "off");
    entered.current = true;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    // The loader also supports standalone pages; React owns mounting here.
    (window as Window & { __momentsManual?: boolean }).__momentsManual = true;
    const motionUrl = "/assets/motion/motion.js";
    const momentsUrl = "/assets/moments/moments.js";

    void Promise.all([
      import(/* webpackIgnore: true */ motionUrl),
      import(/* webpackIgnore: true */ momentsUrl),
    ])
      .then(async ([motion, moments]) => {
        if (disposed) return;
        motion.init();
        cleanup = () => moments.unmountAll(root);
        const mounted = await moments.mountAll(root);
        // A stylesheet or animation module may finish loading after unmount.
        if (disposed) cleanup();
        else document.documentElement.dataset.momentsReady = String(mounted.length);
      })
      .catch((error) => console.warn("Page animations failed to load", error));

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [path]);
  return null;
}
