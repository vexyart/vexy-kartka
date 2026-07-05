# Vexy Kartka

Vexy Kartka is a collaborative web whiteboard for vector drawings, pixel images, and rich text. It starts from the tldraw v3.15.6 baseline and adds a Vexy application shell for specialized editing environments.

## Current Surface

The starter app includes:

- A Vite + React + TypeScript application.
- A locally vendored copy of the `tldraw@3.15.6` package graph under `vendor/tldraw-3.15.6/`.
- A Vexy Kartka environment panel for Vector Studio, Rich Text Lab, Pixel Room, and Collaboration Layer.
- An always-visible app-level legal/watermark notice that preserves the tldraw watermark requirement and states non-affiliation.

## Commands

```bash
npm install
npm run dev
npm run build   # writes usable static HTML to docs/
npm run preview
npm test        # runs the test suite (needs Node 24+)
```

## Why tldraw is Vendored

Vexy Kartka does not depend on the published `tldraw` and `@tldraw/*` packages.
The whole `tldraw@3.15.6` package graph is copied into `vendor/tldraw-3.15.6/`
and wired in through `file:` specifiers in `package.json`. Two reasons:

- **Stability.** This is a fork-development baseline. Pinning to a vendored copy
  means an upstream release can never move an API out from under the app, and
  future direct source edits stay inside a copy we control.
- **License notices.** The vendored tree carries tldraw's own `LICENSE.md` and
  watermark behavior verbatim. Nothing about the attribution or the watermark
  can be lost to a dependency bump.

That is also why the repository is large: the ~20,000 files under `vendor/` are
almost entirely tldraw. Keeping them tracked is deliberate.

## Continuous Integration

`.github/workflows/ci.yml` builds the app, runs `npm test`, and greps the built
bundle in `docs/` for the "Made with tldraw" watermark. The build fails if the
watermark ever disappears — see `src/App.tsx` and the license policy below.

## Source and License Policy

- Fork-development baseline: `reference/tldraw-3` at `v3.15.6`.
- Runtime tldraw code is copied into `vendor/tldraw-3.15.6/` and resolved through local `file:` dependencies, not the public `tldraw` or `@tldraw/*` registry packages.
- `reference/tldraw-dev` is inspiration-only. Do not copy code from it.
- Future direct tldraw source copying must come only from `reference/tldraw-3` and preserve notices.
- Do not hide, remove, disable, alter, or bypass the tldraw watermark or watermark license-key behavior.
- Vexy Kartka is not officially associated with tldraw Inc. or its products.
- See `LICENSE` for Vexy Kartka License 1.0 and incorporated tldraw license terms.

## Specification

The implementation spec lives in `spec/`:

- `spec/00-toc.md` for table of contents and TLDRs.
- `spec/01.md` through `spec/09.md` for product, legal, architecture, document model, typography, pixel editing, collaboration, and roadmap.

## Implementation Plan

`TODO.md` contains the linearized checkbox task plan for building from the starter app into the complete product. Released and pending changes are tracked in `CHANGELOG.md`.
