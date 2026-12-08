# Gridline Icons style guide

Every icon follows these rules. The build script checks the ones it can.

## Grid
- Canvas: 24 × 24, `viewBox="0 0 24 24"`.
- Stroke: 2px, round caps, round joins, no fill in the Line style.
- Safe area: geometry stays between 1 and 23 so the 2px stroke never clips (checked).
- Live area: most shapes sit inside 2–22.
- Keylines: circle r=9 (centre 12,12), square 18 × 18 at 3,3 with radius 2,
  portrait rectangle 12–16 × 20, landscape rectangle 20 × 13–16.
- Corner radius: 1 for small corners, 2 for screens and cards, 3+ only for rounded objects.
- Coordinates: whole or half pixels where possible, so 1x and 2x screens stay crisp.

## Drawing by role
Each icon is drawn once, split into three roles, and the build makes every style from that:

| Role | What it is | Line | Duotone | Solid |
|---|---|---|---|---|
| `b` body | closed outer shapes | outlined | 25% tint + outline | filled |
| `c` cut | inner details | stroked | stroked | knocked out of the body |
| `s` stroke | open lines: handles, rays, arrows | stroked | stroked | stroked |

Icons with no body (arrows, menus) only come in Line, because Solid and Duotone would be identical.

## Variants
- Badges (`-plus`, `-minus`, `-check`, `-x`, `-alert`) sit in a circle centred on 18,18.
  The base icon is masked with a 5.5px gap (6.25 for Solid). Keep the bottom-right corner
  simple on any icon marked `badge: true`.
- `-off` draws a slash from 3,3 to 21,21 with a 2px gap on each side.
- A hand-drawn icon always wins over a generated variant with the same name
  (`shield-check` is drawn, so the `shield` + check badge is skipped).

## Naming
- kebab-case, singular, describes the thing not the use: `trash`, not `delete`.
- Put uses in `tags`: `trash` has tags `delete, bin, remove`.
- Variants: `<base>-<modifier>`, e.g. `file-plus`, `bell-off`.

## Originality
Draw every icon from scratch. Don't trace, copy or adapt paths from another icon set,
even an open-source one, and don't include brand logos.
