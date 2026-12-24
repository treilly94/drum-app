# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A drum-practice app that generates random rhythm patterns as ABC music notation. Patterns are selected from five 4-quaver groups (`xxxx`, `zxxx`, `xzxx`, `xxzx`, `xxxz`) where `x` = note and `z` = rest (ABC notation). Each note in a group is randomised across the user-selected drum kits. Output can be viewed as sheet music (abcjs rendering) or as flashcards (one random group at a time).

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
- **`src/components/Toolbar.tsx`** — Holds reactive `settings` (bpm, groups, mode, selected drums). Controls: play/pause toggle, beat display, reload button, `<Settings>` popover (RadioGroup mode selector; BPM input; bars input; drum-kit checkboxes).
- **`src/components/Settings.tsx`** — Popover content: BPM input, bars (groups) input, mode selector (Sheet Music / Flashcards), 8 drum checkboxes (Kick, Snare, High Tom, Mid Tom, Floor Tom, Hi-Hat, Ride, Crash).
- **`src/composables/drums.ts`** — Drum definitions (8 drum types with their ABC note values) used by `generateMusic`.
- **`src/composables/generateMusic.ts`** — The five rhythm patterns (`PATTERNS`, in ABC notation with `x` = note placeholder, `z` = rest) and the generator: header (`X:1`, `T:`, `L:1/8`, `M:4/4`, `Q:1/4=⟨bpm⟩`, `K:C clef=perc`), then the requested number of rhythm groups (two groups per 4/4 bar; an odd count is padded with `zzzz`).
- **`src/composables/drawMusic.ts`** — Wrapper around abcjs `renderAbc`; renders ABC into a target element or selector.
- **`src/components/SheetMusic.tsx`** — Client-side component that calls `generateMusic`/`drawMusic` whenever settings change (useEffect deps). Displays the result in the `#output` div.
- **`src/components/Flashcard.tsx`** — Client-only component that shows one random 4-quaver group at a time. "Next" button generates a new random group.

### Rendering contract

- `generateMusic(settings)` returns a complete ABC string.
- `drawMusic(el, abc)` accepts an `HTMLElement` or a selector string and renders the ABC source.
- In sheet-music mode, the `#output` div has `id="output"`.

## Workspace web-ui standards (already applied)

| Area                  | Standard                                                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework / Stack** | React + Vite + MUI + TypeScript (see `reference/web-ui.md`)                                                                                       |
| **Responsive design** | MUI breakpoints; touch targets ≥ 48 px via `sx` minWidth/minHeight                                                                                |
| **PWA**               | `manifest.json` (vite-plugin-pwa), service worker, `apple-mobile-web-app-*` meta tags, 192/512px icons                                            |
| **Lint/Test/CI**      | Biome (linter + formatter), Vitest, `tsc --noEmit`, GitHub Actions (lint/test/typecheck), Dependabot, release-please, publish workflow on release |
| **Deploy**            | GitHub Pages (publish workflow on release → `dist`)                                                                                               |
| **License**           | GPL-3.0 (`LICENSE`)                                                                                                                               |
| **Build file**        | `Makefile`                                                                                                                                        |

## Git workflow

- Work on the `main` branch unless the user explicitly requests a branch or worktree.
- End git commit messages with:
  `Co-Authored-By: Claude Code <noreply@anthropic.com>`
- End pull request descriptions with:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`
