// Run with: node --test scripts/popup-release.test.cjs
// Synthetic URLs only: no browser, network, or private messages.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));

function loadPopup() {
  const context = vm.createContext({
    URL, console,
    document: { addEventListener() {} },
    chrome: { runtime: { getManifest: () => manifest } },
  });
  vm.runInContext(fs.readFileSync(path.join(root, "popup.js"), "utf8"), context);
  return context;
}

test("popup marks only manifest content-script routes as capture-ready", () => {
  const { isSupportedUrl } = loadPopup();
  const supported = [
    "https://www.messenger.com/t/synthetic",
    "https://www.messenger.com/",
    "https://www.facebook.com/messages/t/synthetic",
    "https://www.facebook.com/messages/t/synthetic?ref=x#frag",
    "https://www.facebook.com/messages",
    "https://m.facebook.com/messages/read/synthetic",
  ];
  const unsupported = [
    "https://www.facebook.com/",
    "https://www.facebook.com/synthetic.profile",
    "https://www.facebook.com/groups/synthetic",
    "https://m.facebook.com/",
    "https://example.com/messages/t/synthetic",
    "https://www.messenger.com.example.com/t/synthetic",
    "not a url",
    "",
  ];
  for (const url of supported) assert.equal(isSupportedUrl(url), true, url);
  for (const url of unsupported) assert.equal(isSupportedUrl(url), false, url);
});

test("popup explains how to reach a supported page on regular facebook.com", () => {
  const { unsupportedPageMessage } = loadPopup();
  assert.match(unsupportedPageMessage("https://www.facebook.com/"), /full Facebook Messages page or use messenger\.com/);
  assert.equal(unsupportedPageMessage("https://example.com/"), "Open a Messenger or Facebook conversation");
});

test("release ZIP command does not ship README.md and only lists files that exist", () => {
  const workflow = fs.readFileSync(path.join(root, ".github", "workflows", "release.yml"), "utf8");
  const lines = workflow.split("\n");
  const start = lines.findIndex(l => l.includes('zip -r "$ASSET"'));
  assert.ok(start >= 0, "zip -r command not found in release.yml");
  let end = start;
  while (lines[end].trimEnd().endsWith("\\")) end++;
  const files = [lines[start].replace(/^.*"\$ASSET"/, ""), ...lines.slice(start + 1, end + 1)]
    .join(" ").replace(/\\/g, " ").split(/\s+/).filter(Boolean);
  assert.ok(files.includes("manifest.json"));
  assert.equal(files.includes("README.md"), false, "README references ./assets/*.svg that are not in the ZIP");
  for (const file of files) assert.ok(fs.existsSync(path.join(root, file)), `missing: ${file}`);
});
