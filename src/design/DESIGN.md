# Design language (shared by the portfolio site and every project)

Sourcely is the first project built with it. The main website and projects 2 and 3 copy
`tokens.css` and follow these rules, so moving between them feels like one product.

## Look

- **Light by default**, dark on request (`.dark` on `<html>`, remembered per browser).
- Background `--bg` with a faint dot grid; cards are white (light) or glass (dark), radius 16–18 px,
  soft shadow.
- One accent, teal: `--accent` for text and links (passes 4.5:1), `--accent-bright` for highlights,
  rings and focus.
- Primary button: solid charcoal (light) / near-white (dark). Secondary: outline.
- Type: Geist for UI, Geist Mono for values and code. Big headings with tight tracking; a small
  pill badge above a hero heading.
- Confidence colours (`--hi`, `--med`, `--low`, `--nf`) always appear with a word ("High",
  "Needs a look"), never colour alone.

## Motion

- 150–300 ms for UI, 0.5–0.8 s for entrances; ease `--ease-out-soft`, pops use `--ease-spring`.
- Each animation shows what changed or where to look; nothing blocks input.
- Entrances: fade and rise 12 px, staggered 30–80 ms.
- Hover: lift 2–4 px; icons tilt slightly.
- `prefers-reduced-motion` turns movement off (fades only).

## Writing

- Plain words: "Needs a look", "Not in the document", "Where we found it".
- Every error says what happened and what to do next.

## Layout

- Content max width 1180 px, 32 px side padding; sections 96 px apart.
- App screens that show a document use a fixed shell: the document never scrolls away; only side
  panels scroll.
