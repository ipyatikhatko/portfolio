const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const compiled = ts.transpileModule(fs.readFileSync(path.join(__dirname, "../src/providers/navigation.tsx"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
function setup({ reduced = false, supported = true } = {}) {
  let navigation;
  const calls = [], anchors = [], exports = {};
  const router = kind => ({ push: (...args) => calls.push([kind, ...args]), replace: (...args) => calls.push([kind, ...args]) });
  vm.runInNewContext(compiled, {
    exports, URL,
    document: { startViewTransition: supported ? () => {} : undefined, documentElement: { dataset: {} } },
    window: {
      location: { href: "https://portfolio.test/cv", pathname: "/cv", search: "", origin: "https://portfolio.test", assign: url => calls.push(["external", url]) },
      matchMedia: () => ({ matches: reduced }),
    },
    require(id) {
      if (id === "react/jsx-runtime") return { jsx: (type, props) => type(props) };
      if (id === "react") return {
        createContext: () => ({ Provider: props => { navigation = props.value; return props.children; } }),
        useMemo: factory => factory(), useEffect() {},
      };
      if (id === "next-view-transitions") return { ViewTransitions: props => props.children, useTransitionRouter: () => router("snapshot") };
      if (id === "next/navigation") return { useRouter: () => router("native"), usePathname: () => "/cv" };
      if (id === "@/lib/view-transition") return { cancelViewTransition() {}, navigateToAnchor: (...args) => { anchors.push(args); return true; } };
      throw new Error(id);
    },
  });
  exports.NavigationProvider({ children: null });
  return { navigation, calls, anchors };
}
test("scroll=false preserves the viewport for same-page links", () => {
  const app = setup();
  app.navigation.navigate("#skills", { scroll: false });
  assert.equal(app.anchors.length, 0);
  assert.equal(app.calls[0][2].scroll, false);
});
test("normal in-page links use the shared anchor snapshot path", () => {
  const app = setup();
  app.navigation.navigate("#skills");
  assert.equal(app.anchors[0][0].hash, "#skills");
  assert.equal(app.calls.length, 0);
});
for (const options of [{ reduced: true }, { supported: false }]) {
  test(`route fallback stays native: ${JSON.stringify(options)}`, () => {
    const app = setup(options);
    app.navigation.navigate("/");
    assert.equal(app.calls[0][0], "native");
  });
}
test("programmatic external destinations retain browser navigation", () => {
  const app = setup();
  app.navigation.navigate("https://example.com/work");
  assert.equal(app.calls[0][0], "external");
});
