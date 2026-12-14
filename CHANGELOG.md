# Changelog

All notable changes to Vexy Kartka are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[semantic versioning](https://semver.org/spec/v2.0.0.html) driven by `vX.Y.Z`
git tags.

## [Unreleased]

### Added

- GitHub Actions CI (`.github/workflows/ci.yml`): builds the app, runs the test
  suite, and fails the build if the tldraw watermark is stripped from `docs/`.
- Test suite under `tests/`, run with `npm test` (Node's built-in runner, no
  extra dependencies): registry invariants for the environment panel and a
  source guard for the tldraw attribution notice.
- `public/` folder for durable static assets that `vite build` copies into
  `docs/` on every build (previously any hand-added file in `docs/` was wiped
  by the build). It holds `.nojekyll` — so GitHub Pages serves the built
  single-page app verbatim instead of running it through Jekyll — and the
  project icon at `assets/icon.png`.
- Architecture note in the README explaining why tldraw is vendored.
- Explanatory comments in `src/` covering the vendored-tldraw `file:` resolution
  and the watermark license requirement.

### Changed

- Pinned the `vite`, `typescript`, and `@vitejs/plugin-react` dependencies to
  concrete version ranges instead of `latest`, so builds are reproducible.
- Set `package.json` version to `1.0.1` to match the current git tag.

## [1.0.1] - 2026-05-15

- Starter surface refinements.

## [1.0.0] - 2026-05-15

- Initial Vexy Kartka starter: Vite + React + TypeScript shell around a
  locally vendored tldraw v3.15.6, with the environment panel and the
  legal/watermark notice.
