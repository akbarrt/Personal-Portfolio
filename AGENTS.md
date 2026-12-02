<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, code comments, or a pixel clone from a reference, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, always on: `antislop`: `.opencode/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.opencode/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.opencode/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.opencode/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.opencode/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code`: `.opencode/skills/antislop-code/SKILL.md`
- Pixel clone or measured design spec: `antislop-pixel`: `.opencode/skills/antislop-pixel/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->

# Repository guide

Static portfolio: hand-written HTML, one `style.css`, and vanilla JS. No `package.json`, build, lint, typecheck, or test command exists. Verify changes by opening the page in a browser (or serving the folder with any static server) and watching the console.

## Page structure
- Six pages: `index.html`, `about.html`, `blogs.html`, `projects.html`, `spotify.html`, `404.html`; all share `style.css`.
- The `<head>` theme bootstrap, header/nav/`sidebar-tools` markup, and end-of-body script tags are **duplicated by hand in every page**. Adding or editing a page means copying that block from an existing page and setting the `active` nav link; there is no templating.
- Every page needs `<script src="pet_cursor.js">` in the head and `<body onload="startPetCursor();">`, or the cat cursor silently disappears.
- Only `index.html` loads `terminal.js` and contains `#terminal`. Scripts no-op when their target elements are missing.
- Paths are relative because the site is published at `https://akbarrt.github.io/Personal-Portfolio/`; never use root-absolute URLs like `/style.css`.

## Script load order and globals
- `theme.js` exposes `window.__themeApply`; the inline head script sets `data-theme` before `style.css` loads to avoid a flash of wrong theme. Keep it in `<head>`.
- `player.js` exposes `window.__music` and sets `window.__petDance`, which `pet_cursor.js` reads for the dancing cat.
- `terminal.js` calls `window.__music`, `window.__themeApply`, and `window.__meow`, so it must load after `player.js` and `theme.js`.
- `anim.js` intercepts clicks on internal `*.html` links for the paw-wipe transition via `sessionStorage["nav-enter"]`. Keep internal page links ending in `.html`; `terminal.js` `open` uses the same key.
- `script.js` is only a console greeting; real behavior belongs in the file-specific script.

## Styling and assets
- `style.css` is token-driven. Change `:root` / `:root[data-theme="dark"]` custom properties (`--paper`, `--ink`, `--accent`, `--tape`, font vars) instead of hardcoding colors, and check both themes.
- `pet_cursor.js` is vendored from alienmelon's neko cursor with local additions appended (paw trail, synthesized meow, dance mode, sidebar toggles). Cursor frames live in `pet_cursor/`, are capped at 32x32, and every animation-state array must keep the same frame count.
- `massosa-beats.mp3` is the only bundled audio; the meow is synthesized with Web Audio, so no extra sound file is needed.

## Content and tone
- README contribution rules are real constraints: keep the cat cursor and keep the playful meme tone. Do not delete Easter eggs (terminal, Konami code, meow, `sudo rm -rf *` joke) as "dead code".
- README is written in Indonesian; site UI copy is English. Match the surrounding file rather than translating.
