const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync(path.join(__dirname, "../src/lib/view-transition.ts"), "utf8");
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const flush = () => new Promise(resolve => setImmediate(resolve));

function setup({ reduced = false, supported = true, targetExists = true, deferUpdate = false } = {}) {
  const exports = {}, scrolls = [], focuses = [], history = [], transitions = [], events = [];
  let url = "https://portfolio.test/cv";
  const target = {
    hasAttribute: () => true,
    scrollIntoView: options => scrolls.push(options),
    focus: options => focuses.push(options),
  };
  const document = {
    documentElement: { dataset: {} },
    getElementById: id => targetExists && ["mentoring", "main"].includes(id) ? target : null,
  };
  if (supported) document.startViewTransition = update => {
    let finish;
    const transition = { ready: Promise.resolve(), finished: new Promise(resolve => { finish = resolve; }),
      skipTransition() { this.skipped = true; finish(); }, finish, update };
    transitions.push(transition);
    if (!deferUpdate) update();
    return transition;
  };
  const window = {
    matchMedia: () => ({ matches: reduced }),
    location: { get href() { return url; } },
    scrollX: 0, scrollY: 420,
    scrollTo: options => scrolls.push(options),
    dispatchEvent: event => events.push(event),
    history: {
      state: { __NA: true, tree: "preserve-me" },
      pushState(state, _, href) { this.state = state; url = href; history.push(["push", state, href]); },
      replaceState(state, _, href) { this.state = state; url = href; history.push(["replace", state, href]); },
    },
  };
  vm.runInNewContext(code, { exports, window, document, HashChangeEvent: class { constructor(type, data) { this.type = type; Object.assign(this, data); } } });
  return { api: exports, document, window, scrolls, focuses, history, transitions, events };
}
test("anchor scroll is inside a snapshot and preserves router history state", async () => {
  const app = setup();
  assert.equal(app.api.navigateToAnchor(new URL("https://portfolio.test/cv#mentoring")), true);
  assert.equal(app.transitions.length, 1);
  assert.equal(app.scrolls[0].behavior, "instant");
  assert.equal(app.focuses.length, 0);
  assert.equal(app.history[0][1].tree, "preserve-me");
  assert.deepEqual(Array.from(app.history[0][1].__portfolioScroll), [0, 420]);
  assert.equal(app.history[1][1].tree, "preserve-me");
  assert.equal(app.events[0].type, "hashchange");
  app.transitions[0].finish(); await flush();
  assert.equal(app.focuses[0].preventScroll, true);
  assert.equal(app.document.documentElement.dataset.transition, undefined);
});
for (const options of [{ reduced: true }, { supported: false }]) {
  test(`scroll and focus work without snapshots: ${JSON.stringify(options)}`, () => {
    const app = setup(options);
    app.api.navigateToAnchor(new URL("https://portfolio.test/cv#mentoring"));
    assert.equal(app.transitions.length, 0);
    assert.equal(app.scrolls.length, 1);
    assert.equal(app.focuses.length, 1);
  });
}
test("history restoration uses the saved viewport instead of jumping to the heading", () => {
  const app = setup({ reduced: true });
  app.api.navigateToAnchor(new URL("https://portfolio.test/cv"), true, [0, 420]);
  assert.equal(app.scrolls[0].top, 420);
  assert.equal(app.history.length, 0);
});
test("missing and malformed anchors leave routing to its fallback", () => {
  const app = setup({ targetExists: false });
  assert.equal(app.api.navigateToAnchor(new URL("https://portfolio.test/cv#missing")), false);
  assert.equal(app.api.navigateToAnchor(new URL("https://portfolio.test/cv#%ZZ")), false);
  assert.equal(app.transitions.length, 0);
});
test("rapid snapshots skip old motion without clearing the new transition state", async () => {
  const app = setup();
  app.api.transitionView(() => {}, "anchor");
  app.api.transitionView(() => {}, "art");
  await flush();
  assert.equal(app.transitions[0].skipped, true);
  assert.equal(app.document.documentElement.dataset.transition, "art");
  app.transitions[1].finish(); await flush();
  assert.equal(app.document.documentElement.dataset.transition, undefined);
});
test("interrupted anchor navigation cannot steal focus from a newer interaction", async () => {
  const app = setup();
  app.api.navigateToAnchor(new URL("https://portfolio.test/cv#mentoring"));
  app.api.transitionView(() => {}, "art");
  await flush();
  assert.equal(app.focuses.length, 0);
  app.transitions[1].finish();
});
test("a route change cancels outstanding viewport motion", async () => {
  const app = setup();
  app.api.navigateToAnchor(new URL("https://portfolio.test/cv#mentoring"));
  app.api.cancelViewTransition();
  await flush();
  assert.equal(app.transitions[0].skipped, true);
  assert.equal(app.focuses.length, 0);
});
test("a cancelled snapshot cannot run a delayed scroll update", async () => {
  const app = setup({ deferUpdate: true });
  app.api.navigateToAnchor(new URL("https://portfolio.test/cv#mentoring"));
  app.api.cancelViewTransition();
  app.transitions[0].update();
  await flush();
  assert.equal(app.scrolls.length, 0);
  assert.equal(app.history.length, 0);
  assert.equal(app.focuses.length, 0);
});
