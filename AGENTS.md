# AGENTS.md

## Project Mission

Build Vexy Kartka: a collaborative web whiteboard for vector drawings, pixel images, and rich text with pluggable specialized editing environments.

## Hard Constraints

- Use `reference/tldraw-3` at `v3.15.6` as the fork-development baseline.
- Keep the runtime `tldraw@3.15.6` and `@tldraw/*@3.15.6` code vendored under `vendor/tldraw-3.15.6/`; do not switch back to public registry tldraw dependencies.
- Build usable static HTML into `docs/`.
- Never copy direct code from `reference/tldraw-dev`.
- Keep the tldraw watermark visible. Never hide, remove, disable, alter, or bypass watermark or license-key behavior.
- Preserve tldraw license, notices, and trademark boundaries.
- Do not imply tldraw Inc. sponsorship, approval, review, guarantee, or affiliation.
- Do not copy AGPL Liveblocks code into this project unless project licensing is intentionally changed first.
- Treat unknown-license references as read-only inspiration until their license is confirmed.

## Development Style

- Prefer small, focused files.
- Keep interfaces narrow until two real call sites exist.
- Do not add speculative compatibility shims for unreleased drafts.
- Validate at external boundaries: imported files, URLs, provider payloads, and collaboration data.
- Do not add `any`, `@ts-ignore`, or `@ts-expect-error`.
- Use existing project commands for verification: `npm run build`, `npm test`, and manual browser QA.
- CI (`.github/workflows/ci.yml`) runs build + tests + a watermark check on every push and PR; keep it green.

## Files

- `spec/`: implementation specification.
- `TODO.md`: linear task plan.
- `CHANGELOG.md`: released and unreleased changes.
- `tests/`: `node --test` suite (registry invariants + watermark guard).
- `src/`: starter application source.
- `vendor/tldraw-3.15.6/`: copied tldraw runtime package graph used by the app.
- `docs/`: generated static HTML build output.
- `reference/`: ignored cloned references; do not modify as project code.

## Manual QA Requirement

Before calling implementation work complete, run the app through the browser surface and verify:

- the page loads;
- the tldraw canvas renders;
- the Vexy environment panel is visible;
- the legal/watermark notice is visible;
- no console errors block the starter surface.
