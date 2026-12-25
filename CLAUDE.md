# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A drum-practice app that generates random rhythm patterns as ABC music notation. Patterns are selected from five 4-semiquaver groups (`xxxx`, `zxxx`, `xzxx`, `xxzx`, `xxxz`) where `x` = note and `z` = rest (ABC notation). Each note in a group is randomised across the user-selected drum kits. Output can be viewed as sheet music (abcjs rendering) or as flashcards (one random group at a time).

**Node version**: managed via bun. `.tool-versions` pins nodejs 24.1.0.

## Commands

```bash
bun install        # install deps; bun.lockb committed
bun run dev        # dev server at http://localhost:3000
bun run build      # production build -> dist/
bun run preview    # preview production build
bun run test       # vitest suite
bun run lint       # biome check
bun run typecheck  # tsc --noEmit
bun run format     # biome check --write
```

Also available via the `Makefile` (`make dev`, `make build`, `make lint`, `make test`, `make format`, etc.).

## Architecture — current state

- **`src/App.tsx`** — Root shell. Renders `<Toolbar />` plus the conditional output area (SheetMusic vs Flashcard).
- **`src/components/Toolbar.tsx`** — Holds reactive `settings` (bpm, bars, mode, selected drums). Controls: play/pause toggle, beat display (BPM in sheet mode, seconds in flashcard mode), reload button (hidden in flashcard mode), `<Settings>` popover (RadioGroup mode selector; mode-tied tempo inputs; drum-kit toggle buttons).
- **`src/components/Settings.tsx`** — Popover content: sheet mode shows BPM + bars inputs; flashcard mode shows seconds per card input; drum-kit toggle buttons (selected / not selected); sticking (R/L hand indicators) toggle.
- **`src/composables/drums.ts`** — Drum definitions (5 drum types with their ABC note values) used by `generateMusic`.
- **`src/composables/generateMusic.ts`** — The five rhythm patterns (`PATTERNS`, in ABC notation with `x` = note placeholder, `z` = rest) and the generator: header (`X:1`, `T:`, `L:1/16`, `M:4/4`, `Q:1/4=⟨bpm⟩`, `K:C clef=perc`), then `bars` complete 4/4 bars (four groups per bar). When the [sticking](??) setting is enabled (on by default), each of the four positions in every group is prefixed with an ABC annotation (`"R"` or `"L"`) indicating the hand used, starting on the right hand and alternating — rests are also annotated, so e.g. `xxzx` becomes `"R"x "L"x "R"z "L"x`.
- **`src/composables/drawMusic.ts`** — Wrapper around abcjs `renderAbc`; renders ABC into a target element or selector.
- **`src/components/SheetMusic.tsx`** — Client-side component that calls `generateMusic`/`drawMusic` whenever settings change (useEffect deps). Displays the result in the `#output` div.
- **`src/components/Flashcard.tsx`** — Client-only component that shows one random 4-semiquaver group at a time. "Next" button generates a new random group; auto-advances after `settings.cardSeconds` seconds in flashcard mode.

### Rendering contract

- `generateMusic(settings)` returns a complete ABC string.
- `drawMusic(el, abc)` accepts an `HTMLElement` or a selector string and renders the ABC source.
- In sheet-music mode, the `#output` div has `id="output"`.

## Workspace web-ui standards (already applied)

| Area                  | Standard                                                                                                                                                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework / Stack** | React + Vite + MUI + TypeScript (see `reference/web-ui.md`)                                                                                                                                                                             |
| **Responsive design** | MUI breakpoints; touch targets ≥ 48 px via `sx` minWidth/minHeight                                                                                                                                                                      |
| **PWA**               | `manifest.json` (vite-plugin-pwa), service worker, `apple-mobile-web-app-*` meta tags, 192/512px icons                                                                                                                                  |
| **Lint/Test/CI**      | Biome (linter + formatter), Vitest, `tsc --noEmit`, GitHub Actions (lint/tests/typecheck/audit via reusable workflow [bun-pr-checks](https://github.com/treilly94/gh-actions)), Dependabot, release-please, publish workflow on release |
| **Deploy**            | GitHub Pages (publish workflow on release → `dist`)                                                                                                                                                                                     |
| **License**           | GPL-3.0 (`LICENSE`)                                                                                                                                                                                                                     |
| **Build file**        | `Makefile`                                                                                                                                                                                                                              |

## Git workflow

- **Work on a branch, merge to `main`**: All new work is done on a descriptive branch (e.g., `feat/short-description`, `fix/short-description`, `chore/short-description`). Push the branch; GitHub Actions runs CI checks (lint, unit tests, `bun audit`, typecheck) on the PR/branch.

- Once checks pass and the PR is approved, merge to `main` to trigger the release-please and GitHub Pages deploy pipeline.

- End git commit messages with:
  `Co-Authored-By: Claude Code <noreply@anthropic.com>`
- End pull request descriptions with:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`

## CI notes

- Biome excludes `CHANGELOG.md` (generated by release-please) from checks via `"!!**/CHANGELOG.md"` in `biome.json` — it does not conform to the formatter's line-width rules and will cause `bun run lint` to fail on the release commit.
- Dependabot uses `package-ecosystem: "bun"` — the `npm` ecosystem cannot update `bun.lockb`/`bun.lock` and fails with a `misconfigured_tooling` error (add `package-ecosystem: "bun"` to `.github/dependabot.yml`).
