# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A Nuxt 3 (Vue 3 + TypeScript) drum-practice app that generates random rhythm patterns as ABC music notation. Patterns are selected from five 4-quaver groups (`xxxx`, `rxxx`, `xrxx`, `xxrx`, `xxxr`) where `x` = note and `r` = rest. Each note in a group is randomised across the user-selected drum kits. Output can be viewed as sheet music (abcjs rendering) or as flashcards (one random group at a time).

**Node version**: 24.1.0 (from `.tool-versions`). Dependencies are in `package.json` (Nuxt 3, Vue 3, reka-ui, Tailwind CSS, abcjs, @nuxt/icon).

## Commands

```bash
npm install        # install deps; runs nuxt prepare via postinstall
npm run dev        # dev server at http://localhost:3000
npm run build      # production build (verified)
npm run generate   # static generation
npm run preview    # preview production build
```

*Note*: No test, lint, or formatter setup is configured in this repo. Add these when the project conforms to workspace standards.

## Architecture — current state

- **`app.vue`** — Root shell. Renders `<Toolbar />` plus a `#output` div wrapped in `<client-only>`. abcjs needs a real DOM node, so music rendering only happens client-side.
- **`components/Toolbar.vue`** — Holds reactive `settings` (bpm, groups, mode, selected drums). Controls: play/pause toggle, beat display, reload button, `<Settings>` popover.
- **`components/Settings.vue`** — Popover with: BPM input, group count input, mode selector (Sheet Music / Flashcards), and 8 drum-checkboxes (Kick, Snare, High Tom, Mid Tom, Floor Tom, Hi‑Hat, Ride, Crash).
- **`composables/generateMusic.ts`** — Generates a complete ABC source string: header (`X:1`, `T:Drum Exercise`, `L:1/8`, `M:4/4`, `Q:1/4=⟨bpm⟩`, `K:C clef=perc`), then the requested number of rhythm groups (two groups per 4/4 bar), with odd groups padded with rests.
- **`composables/drums.ts`** — Drum definitions (8 drum types with their ABC note values) and the five rhythm patterns. Provides `buildGroup(pattern, drumIds)` which maps each slot to either a rest (`z`) or a randomly chosen drum's abc value from the selected set.
- **`composables/getShape.ts`** — Legacy rhythm-shape generator (replaced by the new pattern system in `drums.ts`; kept for backward compatibility).
- **`composables/drawMusic.ts`** — Wrapper around `abcjs.renderAbc(target, abc)`; renders ABC into a target element.
- **`components/SheetMusic.vue`** — Client-only component that calls `generateMusic`/`drawMusic` whenever settings change (deep watch). Displays the result in a `#output` div with `.Music .Current` classes.
- **`components/Flashcard.vue`** — Client-only component that shows one random 4-quaver group at a time. "Next" button generates a new random group. Mode‑switching in `app.vue` conditionally renders `SheetMusic.vue` or `Flashcard.vue`.

### Rendering contract

- `generateMusic(groups, drumIds, bpm)` returns a complete ABC string. The `#output` element must have `id="output"` (the literal string passed to `abcjs.renderAbc('output', …)`).
- `drawMusic(el, abc)` accepts an `HTMLElement` or a selector string and renders the ABC source.
- In sheet‑music mode, the `#output` div is inside `<client-only>` so abcjs runs only on the client.
- In flashcard mode, `drawMusic` is called with a small per‑group ABC string; each "Next" click draws a fresh random group.

## Upcoming standards (will apply later)

When this project conforms to workspace web‑frontend guidelines (see `reference/web-ui.md`), the following will apply:

| Area | Standard |
|---|---|
| **Framework / Stack** | Nuxt/Vue currently; later migrations should target React + Vite + MUI (per `reference/web-ui.md`) |
| **Responsive design** | Mobile‑first breakpoints (`xs`/`sm`/`md`/`lg`/`xl`); use responsive `sx` props/arrays; touch targets ≥ 48 px |
| **PWA** | `manifest.json` with name, short_name, start_url, display: standalone, background/ theme_color, 192 px & 512 px icons; service‑worker caching; `apple-mobile-web-app-*` meta tags |
| **PR requirements** | Screenshots of desktop and mobile views for each affected route/component; embed in PR description |
| **Styling** | Prefer MUI `sx` prop & `ThemeProvider` tokens over arbitrary CSS; avoid competing frameworks unless already in use |
| **Language** | TypeScript throughout |

## Git workflow

- Work on the `main` branch unless the user explicitly requests a branch or worktree.
- Before running `git checkout -b`, `git switch -c`, `git branch`, `git worktree add`, or calling `EnterWorktree`, ask the user and wait for confirmation.
- End git commit messages with:
  `Co-Authored-By: Claude Code <noreply@anthropic.com>`
- End pull request descriptions with:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`
