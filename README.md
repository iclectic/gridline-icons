# Gridline Icons

Free, open-source icons drawn on a 24px grid with a 2px stroke, in **line**, **solid** and **duotone**.
MIT licensed: use them in anything, commercial included, no credit required.

> Proof of concept: 688 icon names and 1,774 SVG files, including every active world currency.

## Use

**SVG:** copy files from `dist/svg/line`, `dist/svg/solid` or `dist/svg/duotone`. They use
`currentColor`, so they take the text colour around them.

**React:**

```jsx
import { HomeIcon, HomeSolidIcon, FilePlusDuotoneIcon } from 'gridline-icons/react';

<HomeIcon size={24} strokeWidth={2} />
<HomeSolidIcon color="#e11d48" />
```

Every icon is a component named `<Name><Style>Icon`. Line has no style suffix.

## Currencies

All 153 active ISO 4217 currencies are covered, plus Bitcoin and the generic currency sign ¤.
Each one comes three ways: the bare sign, `coin-*` and `banknote-*`.

- **Own sign, hand-drawn:** ₦ naira, $, €, £, ¥, ₹, ₽, ₩, ₪, ₫, ₱, ₴, ₸, ₺, ₼, ₾, ₡, ₲, ₵, ₭, ₮, ฿, ƒ, ₿, ৳ taka, ៛ riel, ֏ dram, ؋ afghani, ﷼ rial, the 2025 Saudi riyal sign and the new UAE dirham sign.
- **Latin abbreviation:** KSh, zł, R$, Kč, kr, RM, Rp and others, set in the icon stroke font.
- **ISO code:** IQD, KGS and UZS, which have no widely supported sign yet.
- Currencies that share a sign share an icon. `dollar` covers USD, CAD, AUD, MXN and 26 more.
  Search by ISO code, currency name or country: `NGN`, `naira` and `Nigeria` all find `naira`.
- `dist/currencies.json` maps every ISO code to its icon names:

```json
{ "code": "NGN", "name": "Nigerian naira", "icon": "naira", "coin": "coin-naira", "banknote": "banknote-naira" }
```

Three-letter labels are too small to read on a coin, so a few currencies, such as KES, have no `coin-*` version.

## Build

```bash
node scripts/build.mjs
```

This reads `src/icons.mjs` and `src/currencies.mjs`, checks every icon against [STYLE.md](STYLE.md), and writes:

- `dist/svg/<style>/<name>.svg`
- `dist/icons.json`, with names, categories, tags and available styles
- `dist/currencies.json`, mapping every ISO currency code to its icons
- `dist/currencies.json`, mapping ISO currency codes to icons
- `dist/react/index.mjs` and `index.d.ts`
- `site/index.html`, the searchable preview page

## Adding icons

1. Draw it in `src/icons.mjs` with body (`b`), cut (`c`) and stroke (`s`) parts. See [STYLE.md](STYLE.md).
2. Add `badge: true` or `off: true` if the variants make sense for it.
3. Run the build. It fails on bad names, unknown categories and shapes outside the safe area.

## More icons elsewhere

Need something not here yet? These are worth a look. Check each license before you ship.

| Library | What you get | License |
|---|---|---|
| [Lucide](https://lucide.dev) | About 1,600 clean line icons | ISC |
| [Tabler Icons](https://tabler.io/icons) | Nearly 6,000 line and filled icons | MIT |
| [Phosphor](https://phosphoricons.com) | About 1,500 icons in six weights | MIT |
| [Heroicons](https://heroicons.com) | About 300 icons from the Tailwind CSS team | MIT |
| [Iconoir](https://iconoir.com) | About 1,600 line icons | MIT |
| [Material Symbols](https://fonts.google.com/icons) | Over 3,000 icons as a variable font | Apache 2.0 |
| [Simple Icons](https://simpleicons.org) | Over 3,000 brand logos | CC0, brand rules apply |
| [Keyline Icons](https://keylineicons.com) | 2,429 icons for shadcn/ui, four styles, rounded or sharp | MIT |
| [Neat Icons](https://neaticons.com) | 1,431 icons in six styles | 201 free, rest one-time purchase |
| [AI Canvas](https://aicanvas.me/icons) | 1,009 icons with a large AI and dev set | Line free with credit, rest premium |

## License

[MIT](LICENSE)
