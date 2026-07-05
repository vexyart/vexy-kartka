# Vexy Kartka Implementation Plan

> **For agentic workers:** This is the linear execution plan for building Vexy Kartka from the current starter into a fork-developed collaborative whiteboard. Work task-by-task. Keep tldraw v3.15.6 license and watermark requirements intact.

## Phase 0: Repository Baseline

- [x] Confirm `.gitignore` contains `reference/`, dependency output directories, and local environment files.
- [x] Confirm `reference/tldraw-3` is checked out at `v3.15.6`.
- [x] Confirm `reference/tldraw-dev` exists only for inspiration and never for direct code copying.
- [x] Confirm Liveblocks AGPL packages are not copied into Vexy Kartka.
- [x] Confirm `reference/react-drawing-tourist` license before any code use.

## Phase 1: Starter App Surface

- [x] Create `package.json` with pinned `tldraw@3.15.6`, React, TypeScript, and Vite scripts.
- [x] Create TypeScript and Vite configuration files.
- [x] Create `index.html` with Vexy Kartka root mount.
- [x] Create `src/main.tsx` to mount React under strict mode.
- [x] Create `src/vexyEnvironments.ts` defining the initial environment registry.
- [x] Create `src/App.tsx` with the Vexy shell, tldraw canvas, environment panel, and legal overlay.
- [x] Create `src/styles.css` with layout, panel, and watermark styling.
- [x] Run `npm install`.
- [x] Run TypeScript diagnostics on changed source files.
- [x] Run `npm run build`.
- [x] Manually open the app in a browser and verify the canvas, environment panel, and watermark/legal overlay are visible.

## Phase 1.5: Scaffolding and Guardrails

- [x] Add `npm test` suite (`tests/`, Node's built-in runner) with registry invariants and a watermark source guard.
- [x] Add GitHub Actions CI: build + test + a grep asserting the watermark survives into `docs/`.
- [x] Add `docs/.nojekyll` so GitHub Pages serves the built SPA verbatim.
- [x] Add `CHANGELOG.md` and pin `latest` dependencies to concrete ranges.
- [ ] Add Playwright end-to-end smoke test (load the page, assert the canvas and both notices render, no console errors). Deferred: needs a browser download in CI.

## Phase 2: Legal and Documentation Hardening

- [ ] Review `LICENSE` against `reference/tldraw-3/LICENSE.md` line by line.
- [ ] Review trademark language against `reference/tldraw-3/TRADEMARKS.md`.
- [x] Confirm README includes non-affiliation and watermark requirements.
- [x] Confirm AGENTS.md forbids direct code copying from tldraw-dev.
- [ ] Add a source provenance section for future copied code.

## Phase 3: Plugin Registry

- [ ] Extend `VexyEnvironment` with optional command descriptors.
- [ ] Add an environment activation state to the shell.
- [ ] Render environment-specific detail panels.
- [ ] Add capability tags for document schema contributions.
- [ ] Add unit tests once command behavior exists.
- [ ] Manual QA: switch environments and verify panels do not obscure the tldraw watermark or Vexy legal overlay.

## Phase 4: Local Persistence

- [ ] Define `.vexy` document container metadata.
- [ ] Add local save/load controls using browser storage.
- [ ] Add export to JSON file.
- [ ] Add import from JSON file with schema validation at the file boundary.
- [ ] Preserve tldraw records and Vexy metadata separately in exports.
- [ ] Manual QA: create shapes, save, reload, and import/export a document.

## Phase 5: Rich Text Lab

- [ ] Spike a Slate-inspired rich text record model outside the canvas.
- [ ] Define font source metadata and font fallback behavior.
- [ ] Add variable font axis descriptors.
- [ ] Add OpenType feature descriptors.
- [ ] Add color font palette metadata.
- [ ] Prototype selection-to-panel data flow.
- [ ] Add canvas text shape metadata bridge.
- [ ] Manual QA: edit a rich text object, change typography metadata, save, reload.

## Phase 6: Pixel Room

- [ ] Define source image asset metadata.
- [ ] Define non-destructive edit graph records.
- [ ] Implement preview rendering for crop/resize/filter operations.
- [ ] Add image selection handoff from canvas to Pixel Room.
- [ ] Add explicit flatten/export action.
- [ ] Ensure no remote upload occurs without user action.
- [ ] Manual QA: import image, edit preview, export preview, preserve original.

## Phase 7: Collaboration Adapter

- [ ] Define provider-neutral room adapter interface.
- [ ] Implement local mock adapter for development.
- [ ] Add presence state model.
- [ ] Add comments/thread model.
- [ ] Evaluate Liveblocks Apache-2.0 packages for optional provider implementation.
- [ ] Do not copy AGPL Liveblocks server or CLI code.
- [ ] Manual QA: run two browser tabs and verify local/mock presence behavior.

## Phase 8: Fork Extraction

- [ ] Decide whether published `tldraw@3.15.6` is sufficient or source vendoring is needed.
- [ ] If vendoring, copy only from `reference/tldraw-3`, never `reference/tldraw-dev`.
- [ ] Preserve tldraw notices in copied files.
- [ ] Record copied source paths and modifications.
- [ ] Keep watermark and license-key behavior intact.
- [ ] Run full build and manual canvas QA after each extraction batch.

## Phase 9: Production Hardening

- [ ] Add accessibility audit for shell controls and panels.
- [ ] Add keyboard navigation for environment switching.
- [ ] Add performance budget for canvas startup and environment lazy-loading.
- [ ] Add import-file size limits and user-facing errors.
- [ ] Add release checklist verifying licenses, notices, watermark, build, tests, and manual QA.
- [ ] Prepare distribution docs for Vexy Kartka License 1.0.
