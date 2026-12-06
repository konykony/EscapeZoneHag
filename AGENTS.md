# Repository guidance

## Project scope

- The active game starts at `index.html` and redirects to `pages/play/start.html`.
- The active story and puzzle configuration are in `js/jsonData/0505.js` (Hansel and Gretel, 13 stages).
- `js/jsonData/506.js` is a separate game dataset. Do not mix it into the active game or load both files together; both declare the same global names.
- `pages/test/` and `pages/layout/` contain experiments or legacy fragments. Check whether a file is used before treating it as the source of truth.

## Analyze first and get approval before implementation

- Start every requested project change with read-only analysis. Inspect the relevant files, explain the current behavior, and summarize the proposed scope, files, assumptions, and blockers before editing.
- Do not implement until the user explicitly approves a concrete proposed change after the analysis. Even a direct request to implement requires you to present the cause, exact scope, affected files, and expected behavior first, then wait for a separate explicit approval before editing code or documentation.
- Preserve existing story, puzzle content, answers, images, layout, and behavior while implementing another feature. Do not rewrite, remove, or invent any of them unless the user explicitly approves that specific change.
- If implementation reveals a missing asset, a new requirement, or a need to expand the agreed scope, stop and report it before making that additional change.
- Keep approved changes limited to the agreed files and behavior. Do not make adjacent cleanups or speculative improvements without approval.

## Keep the design consistent

- Follow [`design.md`](design.md) for the Hansel game palette and color roles. Keep the palette tokens in `css/common.css` as the source of truth and reuse them in shared and puzzle-specific styles.
- Preserve the existing mobile-first, narrow-screen game layout and Bootstrap 5 conventions.
- Reuse shared colors, spacing, typography, popup, and game-shell styles from `css/common.css` and `css/head.css`. Keep puzzle-only styles scoped to that puzzle; do not restyle shared elements in one page.
- For player pages, use `initHeader()` and `initFooter()` in `js/playComm.js` for the shared header, timer, progress, popup, and hint controls. Avoid copying those components into each puzzle page.
- Stages 1–13 must render exactly one shared header and one shared hint footer. Initialize them only through the common player-page setup in `js/playComm.js`; puzzle scripts must not initialize them again.
- Use `createHintAreaHtml()` as the single source for the shared hint markup and `css/head.css` for its shared styling. Test-preview hint controls may appear only when `isStagePreviewMode()` identifies a test preview or its QR link; actual play uses the shared footer with timed hint availability. Keep preview hint behavior out of actual play.
- Keep each puzzle's interaction visually clear and consistent: show the current input, provide readable success and error feedback, and use semantic buttons with keyboard support for controls.
- Keep puzzle images responsive, provide useful `alt` text, and verify every configured asset path. Match filename casing exactly.
- Preserve the established story, answers, and puzzle order unless the request explicitly changes them.

## Reuse common code

- `js/common.js`: navigation, popup helpers, time formatting, and shared utilities.
- `js/cookieManage.js`: player name, stage, timing, and seven-day local device storage (the filename is retained for compatibility).
- `js/jsonManage.js`: stage lookup and answer validation.
- `js/playComm.js`: shared player-page setup, header/footer, hints, progress, and stage checks.
- `js/jsonData/0505.js`: active puzzle and hint content. Keep page-specific interaction code in the corresponding `pages/play/` page.
- Before adding a helper or component, search for an existing function with `rg`. Extend the shared implementation when behavior is genuinely common; avoid abstractions used by only one puzzle.
- Do not duplicate navigation, hint state, timer, or answer rules inside individual pages. Keep data in the game dataset rather than hard-coding a second copy in a page.
- Put behavior or UI used by multiple stages in the appropriate common module. Before adding stage-specific code, check whether the requirement applies to all stages and extend the existing shared implementation instead of copying it across puzzle files.

## Work efficiently

- Read only the files needed for the requested change. Use `rg` for targeted searches and inspect relevant line ranges instead of dumping large files or the whole repository.
- Make the smallest focused change that solves the request. Do not reformat or migrate unrelated legacy pages.
- Keep tool output and progress summaries short. Do not paste large source files into reports; describe findings and link the relevant files.
- Do not add or run tests unless the user asks for testing or verification. For other changes, perform a narrow static review of affected paths, data, and references.
- Do not spawn agents unless the user asks for delegation or parallel work.

## Change review checklist

- Does the page use shared layout and behavior instead of duplicating them?
- Do the puzzle stage, lock page, answer type, and hint entry still agree?
- Do all referenced images, scripts, and links exist with matching filename case?
- Does the page retain the existing mobile layout and give clear input feedback?
