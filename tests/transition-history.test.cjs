const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

// Exercise the installed adapter so a missing package patch fails this regression.
const compiled = ts.transpileModule(fs.readFileSync(require.resolve("next-view-transitions"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function historyChange({ pathname = "/cv", reduced = false, supported = true } = {}) {
  const effects = [], listeners = new Map();
  let transitions = 0;
  const exports = {};
  const window = {
    location: { pathname: "/", hash: "" },
    matchMedia: () => ({ matches: reduced }),
    addEventListener: (name, handler) => listeners.set(name, handler),
    removeEventListener: (name) => listeners.delete(name),
  };
  vm.runInNewContext(compiled, {
    exports, window,
    document: supported ? { startViewTransition() { transitions++; } } : {},
    require(id) {
      if (id === "react/jsx-runtime") return { jsx: () => null };
      if (id === "next/link") return { default() {} };
      if (id === "next/navigation") return { usePathname: () => "/" };
      if (id === "react") return {
        createContext: () => ({ Provider: {} }),
        useState: (value) => [value, () => {}],
        useRef: (current) => ({ current }),
        useEffect: (effect) => effects.push(effect),
        useSyncExternalStore: (_, snapshot) => snapshot(),
      };
      throw new Error(id);
    },
  });
  exports.ViewTransitions({ children: null });
  effects.forEach((effect) => effect());
  window.location.pathname = pathname;
  window.location.hash = "#work";
  listeners.get("popstate")?.();
  return transitions;
}

test("hash-only history navigation keeps native scrolling", () => {
  assert.equal(historyChange({ pathname: "/" }), 0);
});
test("cross-route history navigation starts a view transition", () => {
  assert.equal(historyChange(), 1);
});
test("reduced-motion history navigation skips snapshots", () => {
  assert.equal(historyChange({ reduced: true }), 0);
});
test("unsupported history navigation keeps working", () => {
  assert.equal(historyChange({ supported: false }), 0);
});
