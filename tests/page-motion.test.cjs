const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync(
  path.join(__dirname, "../src/components/page-motion.tsx"),
  "utf8",
);
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const flush = () => new Promise((resolve) => setImmediate(resolve));
function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}
function setup({ imports, mounting } = {}) {
  let effect;
  let current = { page: "outgoing", querySelector: () => null };
  const mounted = new Set();
  const destroyed = [];
  const moments = {
    async mountAll(root) {
      if (mounting && root.page === "outgoing") await mounting.promise;
      mounted.add(root);
      return [];
    },
    unmountAll(root) {
      if (mounted.delete(root)) destroyed.push(root);
    },
  };
  const exports = {};
  const context = {
    exports, console, window: {},
    document: {
      querySelector: () => current,
      documentElement: { dataset: {} },
    },
    require(id) {
      if (id === "react") return {
        useLayoutEffect: (fn) => { effect = fn; },
        useRef: (current) => ({ current }),
      };
      if (id === "next/navigation") return { usePathname: () => "/" };
      if (id.includes("moments.js")) return imports ? imports.promise.then(() => moments) : moments;
      if (id.includes("motion.js")) return { init() {} };
      throw new Error(`Unexpected import: ${id}`);
    },
  };
  vm.runInNewContext(compiled, context);
  exports.default();
  return { start: () => effect(), mounted, destroyed, outgoing: current,
    navigate() { current = { page: "incoming", querySelector: () => null }; }, };
}

test("destroys outgoing animations after their page leaves the document", async () => {
  const app = setup();
  const cleanup = app.start();
  await flush();
  assert.equal(app.mounted.size, 1);
  app.navigate();
  cleanup();
  assert.deepEqual(app.destroyed, [app.outgoing]);
  assert.equal(app.mounted.size, 0);
});

test("destroys a mount that finishes after cleanup", async () => {
  const mounting = deferred();
  const app = setup({ mounting });
  const cleanup = app.start();
  await flush();
  app.navigate();
  cleanup();
  mounting.resolve();
  await flush();
  assert.deepEqual(app.destroyed, [app.outgoing]);
  assert.equal(app.mounted.size, 0);
});

test("does not mount when navigation wins the module load race", async () => {
  const imports = deferred();
  const app = setup({ imports });
  const cleanup = app.start();
  app.navigate();
  cleanup();
  imports.resolve();
  await flush();
  assert.equal(app.mounted.size, 0);
  assert.deepEqual(app.destroyed, []);
});

test("late outgoing cleanup leaves the incoming page's animations running", async () => {
  const mounting = deferred();
  const app = setup({ mounting });
  const cleanupOutgoing = app.start();
  await flush();
  app.navigate();
  cleanupOutgoing();
  const cleanupIncoming = app.start();
  await flush();
  assert.equal(app.mounted.size, 1);
  mounting.resolve();
  await flush();
  assert.equal(app.mounted.size, 1);
  assert.deepEqual(app.destroyed, [app.outgoing]);
  cleanupIncoming();
  assert.equal(app.mounted.size, 0);
});
