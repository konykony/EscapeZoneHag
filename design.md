# Hansel Game Design Colors

This document defines the shared color palette for the Hansel and Gretel escape game. The colors are sampled from `img/0505/puzzle01.png` and use the requested forest green and cream as the foundation.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--game-cream` | `#fdf4e8` | Main page and panel background |
| `--game-forest` | `#313927` | Main text, headers, and primary actions |
| `--game-leaf` | `#6d954d` | Secondary actions, timer, selected and active states |
| `--game-olive` | `#bec342` | Small highlights and puzzle tile surface |
| `--game-wood` | `#835229` | Optional wood detail or illustration framing |
| `--game-flower` | `#f2491a` | Rare decorative accent only |
| `--game-ink` | `#313927` | Main readable text |
| `--game-muted` | `#6d715f` | Secondary text |
| `--game-line` | `#d9d0bd` | Borders and separators |
| `--game-white` | `#fffdf9` | Optional near-white surface |

## Usage

- Keep cream and forest green dominant across player and test screens.
- Use leaf green for hover states, secondary accents, and selected puzzle details. Use forest green behind small text that needs strong contrast.
- Use olive sparingly so it reads as a highlight, not a competing primary color.
- Reserve wood brown for details that directly echo the illustration; do not use it for large panels.
- Keep flower orange to tiny decorative accents. Avoid blue as a game UI accent.
- Preserve puzzle art and puzzle-specific meaning when styling puzzle controls.

## Typography

- Keep problem statement text the same size across game and test screens. Use the normal body size (`1rem`) with regular weight and readable line spacing; do not enlarge the problem statement to look like a page title.
- Reserve larger, bold type for page titles and short section labels. Keep operation instructions and status text at body size or smaller.

## Button icons

- Add an icon to every primary or major action button in the active 0505 game and shared game controls. Keep a short text label beside the icon when the action benefits from clarification, especially for children.
- Use an icon by itself only for familiar, unambiguous controls such as close, back, delete, and clear. Icon-only controls must be semantic buttons with an accessible Korean `aria-label`; add a `title` where it helps sighted users.
- Mark decorative icons with `aria-hidden="true"`. Keep numeric keypad digits, image choices, and puzzle-piece controls as their content; do not add redundant icons to those buttons.
- Keep the alphabet-step controls `<` and `>` and the number-step controls `▲` and `▼` exactly as they are. Do not replace them with icons or add icons beside them.
- Use Bootstrap Icons 1.11.3 for game UI icons. Load it through the shared stylesheet for common game screens; standalone screens that do not load it must use the same version. Do not add duplicate per-page imports. The repository's local icon CSS has no bundled font files, so use the existing CDN stylesheet rather than the incomplete local copy.
- Keep icon size, spacing, colors, and touch targets consistent with the shared game palette and button styles. Icon-only controls need a visible keyboard focus state and a practical touch target.
- Prefer simple outline icons for action buttons. Do not mix filled and outline versions of the same icon family in the main interface; keep filled arrow glyphs only where they are the actual directional controls.

## Avoid

- Do not color only one edge of a modal, card, footer, or other container as a decorative accent. Avoid isolated top, bottom, or side stripes and corner-only color patches.
- Keep container borders visually even and neutral. Apply accent colors to complete controls or larger intentional surfaces instead of a narrow edge.

## Source locations

- `css/common.css` owns the shared palette variables and common modal/button styles.
- `css/head.css` applies the palette to shared game header, timer, question, and hint UI.
- Start, prologue, ending, clock puzzle, and stage-test styles use these same color roles.
- `AGENTS.md` links this guide as the project reference for future design changes.
