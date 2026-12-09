type TransitionKind = "route" | "anchor" | "art";
let active: ViewTransition | undefined;
let revision = 0;

export function cancelViewTransition() {
  revision++;
  active?.skipTransition();
  active = undefined;
  delete document.documentElement.dataset.transition;
}

/** One snapshot lifecycle for route, viewport and artwork updates. */
export function transitionView(update: () => void | Promise<void>, kind: TransitionKind) {
  cancelViewTransition();
  const request = revision;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    void update();
    return;
  }
  document.documentElement.dataset.transition = kind;
  const current = document.startViewTransition(() => {
    if (request === revision) return update();
  });
  active = current;
  // Rapid navigation can skip an older snapshot without cancelling its update.
  void current.ready.catch(() => {});
  void current.finished.finally(() => {
    if (active === current) {
      active = undefined;
      delete document.documentElement.dataset.transition;
    }
  }).catch(() => {});
  return current;
}

export function navigateToAnchor(url: URL, replace = false, position?: [number, number], onComplete?: () => void) {
  let id: string;
  try { id = decodeURIComponent(url.hash.slice(1)); } catch { return false; }
  const target = document.getElementById(id || "main");
  if (!target) return false;
  const update = () => {
    const previousURL = window.location.href;
    if (url.href !== previousURL) {
      const routerState = { ...window.history.state };
      delete routerState.__portfolioScroll;
      if (!replace) window.history.replaceState(
        { ...routerState, __portfolioScroll: [window.scrollX, window.scrollY] }, "", previousURL,
      );
      // Keep Next.js's router state when adding an in-page history entry.
      window.history[replace ? "replaceState" : "pushState"](
        routerState, "", url.href,
      );
      window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: previousURL, newURL: url.href }));
    }
    if (position) window.scrollTo({ left: position[0], top: position[1], behavior: "instant" });
    else target.scrollIntoView({ behavior: "instant", block: "start" });
  };
  const transition = transitionView(update, "anchor");
  const request = revision;
  const focus = () => {
    if (request === revision) {
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
      }
      target.focus({ preventScroll: true });
    }
    onComplete?.();
  };
  if (transition) void transition.finished.then(focus, focus);
  else focus();
  return true;
}
