// The tldraw license requires the "Made with tldraw" attribution to stay
// visible. This guards the source: if someone deletes the notice from App.tsx,
// this test fails before the change can ship. CI additionally greps the built
// bundle in docs/ (see .github/workflows/ci.yml) to catch build-time removal.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const appSource = readFileSync(
	fileURLToPath(new URL("../src/App.tsx", import.meta.url)),
	"utf8",
);

test("App.tsx keeps the tldraw attribution", () => {
	assert.match(appSource, /Made with tldraw/);
});

test("App.tsx keeps the non-affiliation statement", () => {
	assert.match(appSource, /not affiliated with tldraw/);
});
