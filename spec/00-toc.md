# Vexy Kartka Specification

## Table of Contents

1. [Product Principles and Scope](01.md)
   - TLDR: Vexy Kartka is a collaborative whiteboard fork-development effort based on tldraw v3.15.6, focused on vector drawings, pixel images, rich text, and specialized editing environments.
2. [Legal, License, Trademark, and Watermark Policy](02.md)
   - TLDR: Vexy Kartka uses the Vexy Kartka License 1.0, preserving all tldraw license, trademark, notice, distribution, warranty, and watermark obligations.
3. [Fork Baseline and Source Policy](03.md)
   - TLDR: Development starts from tldraw v3.15.6; tldraw-dev is reference-only inspiration; other repositories may inform design only when license-compatible.
4. [Canvas and Editing Environment Architecture](04.md)
   - TLDR: The app wraps the tldraw canvas in a Vexy shell with pluggable editing environments for shape, text, image, and collaboration workflows.
5. [Document Model, Shapes, Assets, and Plugin APIs](05.md)
   - TLDR: A stable Vexy document layer extends tldraw records with plugin metadata, environment capability descriptors, and import/export boundaries.
6. [Rich Text, Variable Fonts, Color Fonts, and Typography](06.md)
   - TLDR: Rich text evolves through a Slate-inspired semantic model, font capability discovery, and non-destructive typographic feature controls.
7. [Pixel Image and Media Editing](07.md)
   - TLDR: Pixel editing is a specialized environment that keeps source assets immutable, records edit graphs, and exports rasterized previews back to the canvas.
8. [Collaboration, Sync, Presence, and Persistence](08.md)
   - TLDR: Collaboration is layered over tldraw store semantics with provider adapters, presence, conflict-safe document updates, and durable local-first storage.
9. [Implementation Roadmap, QA, Security, and Performance](09.md)
   - TLDR: Implementation proceeds from a visible starter shell to plugin APIs, document persistence, rich text, image editing, collaboration, and hardening gates.

## Non-negotiable Constraints

- Use `reference/tldraw-3` at tag `v3.15.6` as the fork-development baseline.
- Do not copy direct code from `reference/tldraw-dev`.
- Preserve tldraw trademarks and include non-affiliation language.
- Keep the tldraw watermark visible at all times; never add code that hides, disables, alters, or bypasses watermark/license-key behavior.
- Avoid code from AGPL portions of Liveblocks. Prefer APIs/packages with Apache-2.0 terms or use Liveblocks as design reference only.
- Treat `reference/react-drawing-tourist` as unknown-license reference until its license is confirmed.
