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
```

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

`TODO.md` contains the linearized checkbox task plan for building from the starter app into the complete product.
