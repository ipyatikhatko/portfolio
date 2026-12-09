const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync(path.join(__dirname, "../src/components/transition-link.tsx"), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
    jsx: ts.JsxEmit.ReactJSX,
  },
}).outputText;

function click({ href = "/cv", reduced = false, supported = true, props = {}, event = {} } = {}) {
  const calls = [];
  const exports = {};
  const router = {
    navigate: (...args) => calls.push(args),
  };
  vm.runInNewContext(compiled, {
    exports, URL,
    document: { startViewTransition: supported ? () => {} : undefined },
    window: {
      location: { origin: "https://portfolio.test", pathname: "/" },
      matchMedia: () => ({ matches: reduced }),
    },
    require(id) {
      if (id === "react/jsx-runtime") return { jsx: (_, props) => props };
      if (id === "next/link") return { default() {} };
      if (id === "@/providers/navigation") return { useSiteRouter: () => router };
      throw new Error(id);
    },
  });
  const link = exports.default({ href, ...props });
  const clickEvent = {
    button: 0, detail: 1, defaultPrevented: false,
    currentTarget: { href: new URL(href, "https://portfolio.test").href, target: "", hasAttribute: () => false },
    preventDefault() { this.defaultPrevented = true; },
    ...event,
  };
  link.onClick(clickEvent);
  return { calls, prevented: clickEvent.defaultPrevented };
}

test("transitions cross-route links and preserves anchor destinations", () => {
  const result = click({ href: "/cv#mentoring" });
  assert.equal(result.prevented, true);
  assert.equal(JSON.stringify(result.calls), JSON.stringify([["https://portfolio.test/cv#mentoring", {}]]));
});
test("preserves replace and scroll options", () => {
  assert.equal(JSON.stringify(click({ props: { replace: true, scroll: false } }).calls),
    JSON.stringify([["https://portfolio.test/cv", { replace: true, scroll: false }]]));
});
for (const [name, options] of [
  ["external destinations", { href: "https://other.test/cv" }],
  ["modified clicks", { event: { metaKey: true } }],
  ["cancelled handlers", { props: { onClick: (event) => event.preventDefault() } }],
]) {
  test(`leaves ${name} to Next.js and the browser`, () => {
    assert.deepEqual(click(options).calls, []);
  });
}

for (const [name, options] of [
  ["same-page anchors", { href: "/#work" }],
  ["keyboard navigation", { event: { detail: 0 } }],
  ["reduced motion", { reduced: true }],
  ["unsupported browsers", { supported: false }],
]) {
  test(`delegates ${name} to the shared router`, () => {
    const result = click(options);
    assert.equal(result.calls.length, 1);
    assert.equal(result.prevented, true);
  });
}
