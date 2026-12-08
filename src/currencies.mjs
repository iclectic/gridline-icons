// Currency icons: every active ISO 4217 currency maps to an icon.
//
// Currencies with their own sign (₦ $ € £ ¥ …) get a hand-drawn sign.
// Currencies written with Latin letters (KSh, zł, R$ …) are set in a small stroke font,
// and currencies whose sign is in a non-Latin script we haven't drawn yet use their ISO code.
// Each icon comes three ways: the bare sign (line only), on a coin and on a banknote
// (coin and banknote come in line, solid and duotone).

const n = v => +v.toFixed(2);

// ---------- path transform: any path → absolute, scaled by k, moved by (ox, oy) ----------
const COUNTS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
export function mapPath(d, k, ox, oy) {
  const toks = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/g);
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, out = '';
  const X = v => n(ox + v * k), Y = v => n(oy + v * k);
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) cmd = toks[i++];
    const up = cmd.toUpperCase(), rel = cmd !== up;
    if (up === 'Z') { out += 'z'; x = sx; y = sy; continue; }
    const a = [];
    for (let j = 0; j < COUNTS[up]; j++) a.push(parseFloat(toks[i++]));
    const px = v => (rel ? x + v : v), py = v => (rel ? y + v : v);
    if (up === 'M' || up === 'L' || up === 'T') {
      const nx = px(a[0]), ny = py(a[1]);
      out += `${up}${X(nx)} ${Y(ny)}`; x = nx; y = ny;
      if (up === 'M') { sx = x; sy = y; cmd = rel ? 'l' : 'L'; }
    } else if (up === 'H') { x = px(a[0]); out += `H${X(x)}`; }
    else if (up === 'V') { y = py(a[0]); out += `V${Y(y)}`; }
    else if (up === 'A') {
      const nx = px(a[5]), ny = py(a[6]);
      out += `A${n(a[0] * k)} ${n(a[1] * k)} ${a[2]} ${a[3]} ${a[4]} ${X(nx)} ${Y(ny)}`; x = nx; y = ny;
    } else {
      const pts = [];
      for (let j = 0; j < a.length; j += 2) pts.push(`${X(px(a[j]))} ${Y(py(a[j + 1]))}`);
      out += up + pts.join(' ');
      x = px(a[a.length - 2]); y = py(a[a.length - 1]);
    }
  }
  return out;
}

// ---------- hand-drawn signs, on the 24 grid, cap height 16 (y 4–20) ----------
export const SIGNS = {
  naira: 'M7 20V4l10 16V4M4.5 9.5h15M4.5 14.5h15',
  dollar: 'M16.5 7.5C15.7 6.3 14.1 5.5 12 5.5c-2.8 0-4.5 1.4-4.5 3.4 0 4.6 9.5 2.4 9.5 7.2 0 2-1.8 3.4-4.7 3.4-2.2 0-3.9-.9-4.8-2.3M12 3v18',
  euro: 'M17.5 6.8A7 7 0 1 0 17.5 17.2M4.5 10.5h9M4.5 13.5h8',
  pound: 'M16 7.5A3.5 3.5 0 0 0 9.5 9v6.5c0 2-1 3.5-2.5 4.5h10.5M6.5 13h7',
  yen: 'M6 4l6 8 6-8M12 12v8M8 13h8M8 16.5h8',
  'rupee-indian': 'M6.5 4.5H18M6.5 9h11.5M8 4.5h2.5a4.25 4.25 0 0 1 0 8.5H7l8 7',
  ruble: 'M8.5 20V4h5a4 4 0 0 1 0 8H6M6 16h9',
  won: 'M4 5l3.5 15L12 7l4.5 13L20 5M3 10.5h18M3 14h18',
  shekel: 'M6 19V5h6a3 3 0 0 1 3 3v7M18 5v11a3 3 0 0 1-3 3H9V9',
  dong: 'M15 4v12.5M12.5 6.5h5M7 20h10M11.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7z',
  'peso-philippine': 'M8.5 20V4h4a4.5 4.5 0 0 1 0 9h-4M5 7.5h14M5 10.5h14',
  hryvnia: 'M7.5 7a4.5 3.5 0 0 1 9 .5c0 3.5-9 5-9 9a4.5 3.5 0 0 0 9 .5M5 10h14M5 14h14',
  tenge: 'M5 4h14M5 8h14M12 8v12',
  lira: 'M9 4v16c4.5 0 8.5-3 8.5-8M5.5 11.5l7.5-3M5.5 15.5l7.5-3',
  manat: 'M6 20v-7a6 6 0 0 1 12 0v7M12 4v16',
  lari: 'M18.5 12.5a6.5 6.5 0 0 0-13 0v4a3 3 0 0 0 3 3H19M10.25 3.5V9M13.75 3.5V9',
  colon: 'M17 7.5A6.5 6.5 0 1 0 17 16.5M11.5 3.5 9.5 20.5M15 3.5l-2 17',
  guarani: 'M17 7A6.5 6.5 0 1 0 18 13h-5M12 3v18',
  cedi: 'M17 7.5A6.5 6.5 0 1 0 17 16.5M12 3v18',
  kip: 'M8 4v16M17 4l-9 8 9 8M5 12h9',
  tugrik: 'M5 4h14M12 4v16M8.5 13l7-2.5M8.5 17l7-2.5',
  baht: 'M7.5 4.5h5.5a3.5 3.5 0 0 1 0 7H7.5M7.5 11.5h6.5a4 4 0 0 1 0 8H7.5V4.5M11 2.5v19',
  florin: 'M17 4.5c-2.5-1-4.5 0-5 2.5L9.5 17.5c-.5 2.5-2.5 3.5-5 2.5M7.5 10h8',
  bitcoin: 'M7.5 4.5h5.5a3.5 3.5 0 0 1 0 7H7.5M7.5 11.5h6.5a4 4 0 0 1 0 8H7.5V4.5M9.5 2.5v2M13 2.5v2M9.5 19.5v2M13 19.5v2',
  dirham: 'M8 4.5v15h3a7.5 7.5 0 0 0 0-15zM4 10h14M4 14h14',
  taka: 'M7 6.5C7 5 8.2 4 10 4v11.5a4 4 0 0 0 8 0V13a1.5 1.5 0 0 0-1.5-1.5M6 11h4',
  riel: 'M11 5.5c.5-1.2 1.5-1.7 2.5-1.5M14.5 6.25 10 8.75l4.5 2.5M9.5 11.25h5V20h-3a2 2 0 0 1 0-4h1.5',
  dram: 'M7 11V9a5 5 0 0 1 10 0v11M11 13.5h9M11 17h9',
  afghani: 'M14 8.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5zM16.5 11v2a4.5 4.5 0 0 1-4.5 4.5H7.5M14 4.5h.01M11.5 20v1.5',
  rial: 'M9.5 5v11a3.5 3.5 0 0 1-7 0v-1.5M12.5 5v11M15.5 12.5V14a2 2 0 0 1-2 2h-1M14.5 19h.01M17 19h.01M20 11.5v3a5 5 0 0 1-3.5 4.75',
  'riyal-saudi': 'M9.5 4v13.5h-4M13.5 4v8.5M4.5 14l15-2.5M13.5 17.25l6-1M13.5 20.5l6-1',
  currency: 'M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10zM5 5l3 3M19 5l-3 3M5 19l3-3M19 19l-3-3',
};

// ---------- stroke font: cap height 10 (y 0–10), x-height 7 (y 3–10) ----------
const F = {
  A: [6, 'M0 10 3 0l3 10M1 7h4'],
  B: [6, 'M0 0h3.5a2.5 2.5 0 0 1 0 5H0M0 5h4a2.5 2.5 0 0 1 0 5H0zM0 0v5'],
  C: [6, 'M6 1.5C5.2.5 4.2 0 3.2 0 1.3 0 0 2.2 0 5s1.3 5 3.2 5c1 0 2-.5 2.8-1.5'],
  D: [6, 'M0 0h2.5C4.7 0 6 2 6 5s-1.3 5-3.5 5H0z'],
  E: [5, 'M5 0H0v10h5M0 5h4'],
  F: [5, 'M5 0H0v10M0 5h4'],
  G: [6.5, 'M6 1.5C5.2.5 4.2 0 3.2 0 1.3 0 0 2.2 0 5s1.3 5 3.2 5c1.7 0 3-1 3-3.5V5.5H3.5'],
  H: [6, 'M0 0v10M6 0v10M0 5h6'],
  I: [0, 'M0 0v10'],
  J: [4.5, 'M4.5 0v7.5a2.5 2.5 0 0 1-4.5 1.5'],
  K: [5.5, 'M0 0v10M5.5 0 0 6M2 4l3.5 6'],
  L: [5, 'M0 0v10h5'],
  M: [7, 'M0 10V0l3.5 6L7 0v10'],
  N: [6, 'M0 10V0l6 10V0'],
  O: [6.5, 'M3.25 0C5.05 0 6.5 2.24 6.5 5s-1.45 5-3.25 5S0 7.76 0 5 1.45 0 3.25 0z'],
  P: [5.5, 'M0 10V0h3a2.75 2.75 0 0 1 0 5.5H0'],
  Q: [6.5, 'M3.25 0C5.05 0 6.5 2.24 6.5 5s-1.45 5-3.25 5S0 7.76 0 5 1.45 0 3.25 0zM4 7.5l2.5 2.5'],
  R: [5.5, 'M0 10V0h3a2.75 2.75 0 0 1 0 5.5H0M2.5 5.5l3 4.5'],
  S: [5.5, 'M5.2 1.3C4.6.5 3.8 0 2.8 0 1.4 0 .3.8.3 2.4c0 3.3 5.2 2 5.2 5.1 0 1.5-1.1 2.5-2.8 2.5-1.2 0-2.2-.5-2.8-1.4'],
  T: [6, 'M0 0h6M3 0v10'],
  U: [6, 'M0 0v6.5a3 3 0 0 0 6 0V0'],
  V: [6, 'M0 0l3 10 3-10'],
  W: [8, 'M0 0l2 10 2-7 2 7 2-10'],
  Y: [6, 'M0 0l3 5 3-5M3 5v5'],
  Z: [5.5, 'M0 0h5.5L0 10h5.5'],
  a: [5, 'M5 6.5C5 4.6 3.9 3 2.5 3S0 4.6 0 6.5 1.1 10 2.5 10 5 8.4 5 6.5M5 3v7'],
  b: [5, 'M0 0v10M0 6.5C0 4.6 1.1 3 2.5 3S5 4.6 5 6.5 3.9 10 2.5 10 0 8.4 0 6.5'],
  c: [4.5, 'M4.5 4C4 3.4 3.3 3 2.5 3 1.1 3 0 4.6 0 6.5S1.1 10 2.5 10c.8 0 1.5-.4 2-1'],
  'č': [4.5, 'M4.5 4C4 3.4 3.3 3 2.5 3 1.1 3 0 4.6 0 6.5S1.1 10 2.5 10c.8 0 1.5-.4 2-1M.75-.5l1.5 1.5 1.5-1.5'],
  d: [5, 'M5 0v10M5 6.5C5 4.6 3.9 3 2.5 3S0 4.6 0 6.5 1.1 10 2.5 10 5 8.4 5 6.5'],
  e: [5, 'M0 6.5h5C5 4.6 3.9 3 2.5 3S0 4.6 0 6.5 1.1 10 2.5 10c1 0 1.8-.5 2.3-1.3'],
  f: [4, 'M4 .5C3.6.2 3.2 0 2.7 0 1.7 0 1 .8 1 2v8M0 4h3.5'],
  g: [5, 'M5 3v7.5a2 2 0 0 1-2 2H1.5M5 6.5C5 4.6 3.9 3 2.5 3S0 4.6 0 6.5 1.1 10 2.5 10 5 8.4 5 6.5'],
  h: [5, 'M0 0v10M0 5.5C.4 4 1.4 3 2.6 3 4 3 5 4 5 5.5V10'],
  i: [0, 'M0 3.5v6.5M0 0v.01'],
  j: [2.5, 'M2.5 3.5v7a2 2 0 0 1-2.5 1.9M2.5 0v.01'],
  k: [4.5, 'M0 0v10M4.5 3 0 7M1.8 5.5 4.5 10'],
  l: [0, 'M0 0v10'],
  'ł': [4, 'M2 0v10M0 6l4-2.5'],
  m: [7, 'M0 3v7M0 5.5C.2 4 1 3 2 3s1.5 1 1.5 2.5V10M3.5 5.5C3.7 4 4.5 3 5.5 3S7 4 7 5.5V10'],
  n: [5, 'M0 3v7M0 5.5C.4 4 1.4 3 2.6 3 4 3 5 4 5 5.5V10'],
  p: [5, 'M0 3v9.5M0 6.5C0 4.6 1.1 3 2.5 3S5 4.6 5 6.5 3.9 10 2.5 10 0 8.4 0 6.5'],
  r: [3.5, 'M0 3v7M0 6c0-1.8 1.3-3 3.5-3'],
  s: [4.5, 'M4.3 4C3.9 3.4 3.2 3 2.3 3 1 3 .2 3.6.2 4.6c0 2.3 4.3 1.3 4.3 3.4 0 1.2-.9 2-2.3 2-1 0-1.8-.4-2.2-1'],
  t: [4, 'M1.5.5v8c0 1 .5 1.5 1.5 1.5h1M0 3h3.5'],
  u: [5, 'M0 3v4c0 1.8 1 3 2.5 3S5 8.8 5 7M5 3v7'],
  w: [7, 'M0 3l1.75 7 1.75-5 1.75 5L7 3'],
  z: [4.5, 'M0 3h4.5L0 10h4.5'],
  $: [5, 'M5 1.6C4.5.8 3.6.3 2.5.3 1.2.3.2 1.1.2 2.3c0 3 4.8 2 4.8 5 0 1.4-1 2.4-2.5 2.4-1.2 0-2.2-.5-2.6-1.4M2.5-.8v11.6'],
  '/': [3.5, 'M3.5 0 0 10'],
};
const GAP = 2.2;
const textWidth = s => [...s].reduce((w, ch) => w + F[ch][0], 0) + GAP * ([...s].length - 1);

// Set text centred on (cx, cy), fitting maxW wide and at most capMax tall. Returns { d, cap }.
export function setText(s, cx, cy, maxW, capMax) {
  for (const ch of s) if (!F[ch]) throw new Error(`no glyph for "${ch}" in "${s}"`);
  const W = textWidth(s);
  const k = Math.min(capMax / 10, maxW / W);
  let x = cx - (W * k) / 2;
  const y = cy - 5 * k;
  let d = '';
  for (const ch of s) { d += mapPath(F[ch][1], k, x, y); x += (F[ch][0] + GAP) * k; }
  return { d, cap: 10 * k };
}
const signAt = (name, k) => mapPath(SIGNS[name], k, 12 - 12 * k, 12 - 12 * k);

// ---------- every active ISO 4217 currency (December 2026) ----------
// [code, name, sign key or Latin text, countries and territories]
export const currencies = [
  ['AED', 'UAE dirham', 'dirham', 'United Arab Emirates'],
  ['AFN', 'Afghan afghani', 'afghani', 'Afghanistan'],
  ['ALL', 'Albanian lek', 'L', 'Albania'],
  ['AMD', 'Armenian dram', 'dram', 'Armenia'],
  ['AOA', 'Angolan kwanza', 'Kz', 'Angola'],
  ['ARS', 'Argentine peso', 'dollar', 'Argentina'],
  ['AUD', 'Australian dollar', 'dollar', 'Australia, Kiribati, Nauru, Tuvalu'],
  ['AWG', 'Aruban florin', 'florin', 'Aruba'],
  ['AZN', 'Azerbaijani manat', 'manat', 'Azerbaijan'],
  ['BAM', 'Convertible mark', 'KM', 'Bosnia and Herzegovina'],
  ['BBD', 'Barbadian dollar', 'dollar', 'Barbados'],
  ['BDT', 'Bangladeshi taka', 'taka', 'Bangladesh'],
  ['BHD', 'Bahraini dinar', 'BD', 'Bahrain'],
  ['BIF', 'Burundian franc', 'FBu', 'Burundi'],
  ['BMD', 'Bermudian dollar', 'dollar', 'Bermuda'],
  ['BND', 'Brunei dollar', 'dollar', 'Brunei'],
  ['BOB', 'Bolivian boliviano', 'Bs', 'Bolivia'],
  ['BRL', 'Brazilian real', 'R$', 'Brazil'],
  ['BSD', 'Bahamian dollar', 'dollar', 'Bahamas'],
  ['BTN', 'Bhutanese ngultrum', 'Nu', 'Bhutan'],
  ['BWP', 'Botswana pula', 'P', 'Botswana'],
  ['BYN', 'Belarusian ruble', 'Br', 'Belarus'],
  ['BZD', 'Belize dollar', 'dollar', 'Belize'],
  ['CAD', 'Canadian dollar', 'dollar', 'Canada'],
  ['CDF', 'Congolese franc', 'FC', 'Democratic Republic of the Congo'],
  ['CHF', 'Swiss franc', 'Fr', 'Switzerland, Liechtenstein'],
  ['CLP', 'Chilean peso', 'dollar', 'Chile'],
  ['CNY', 'Chinese yuan renminbi', 'yen', 'China'],
  ['COP', 'Colombian peso', 'dollar', 'Colombia'],
  ['CRC', 'Costa Rican colón', 'colon', 'Costa Rica'],
  ['CUP', 'Cuban peso', 'dollar', 'Cuba'],
  ['CVE', 'Cape Verdean escudo', 'Esc', 'Cape Verde'],
  ['CZK', 'Czech koruna', 'Kč', 'Czechia'],
  ['DJF', 'Djiboutian franc', 'Fdj', 'Djibouti'],
  ['DKK', 'Danish krone', 'kr', 'Denmark, Greenland, Faroe Islands'],
  ['DOP', 'Dominican peso', 'dollar', 'Dominican Republic'],
  ['DZD', 'Algerian dinar', 'DA', 'Algeria'],
  ['EGP', 'Egyptian pound', 'pound', 'Egypt'],
  ['ERN', 'Eritrean nakfa', 'Nfk', 'Eritrea'],
  ['ETB', 'Ethiopian birr', 'Br', 'Ethiopia'],
  ['EUR', 'Euro', 'euro', 'Eurozone, Austria, Belgium, Bulgaria, Croatia, Cyprus, Estonia, Finland, France, Germany, Greece, Ireland, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Portugal, Slovakia, Slovenia, Spain, Andorra, Monaco, San Marino, Vatican City, Montenegro, Kosovo'],
  ['FJD', 'Fijian dollar', 'dollar', 'Fiji'],
  ['FKP', 'Falkland Islands pound', 'pound', 'Falkland Islands'],
  ['GBP', 'Pound sterling', 'pound', 'United Kingdom, Isle of Man, Jersey, Guernsey'],
  ['GEL', 'Georgian lari', 'lari', 'Georgia'],
  ['GHS', 'Ghanaian cedi', 'cedi', 'Ghana'],
  ['GIP', 'Gibraltar pound', 'pound', 'Gibraltar'],
  ['GMD', 'Gambian dalasi', 'D', 'Gambia'],
  ['GNF', 'Guinean franc', 'FG', 'Guinea'],
  ['GTQ', 'Guatemalan quetzal', 'Q', 'Guatemala'],
  ['GYD', 'Guyanese dollar', 'dollar', 'Guyana'],
  ['HKD', 'Hong Kong dollar', 'dollar', 'Hong Kong'],
  ['HNL', 'Honduran lempira', 'L', 'Honduras'],
  ['HTG', 'Haitian gourde', 'G', 'Haiti'],
  ['HUF', 'Hungarian forint', 'Ft', 'Hungary'],
  ['IDR', 'Indonesian rupiah', 'Rp', 'Indonesia'],
  ['ILS', 'Israeli new shekel', 'shekel', 'Israel, Palestine'],
  ['INR', 'Indian rupee', 'rupee-indian', 'India'],
  ['IQD', 'Iraqi dinar', 'IQD', 'Iraq'],
  ['IRR', 'Iranian rial', 'rial', 'Iran'],
  ['ISK', 'Icelandic króna', 'kr', 'Iceland'],
  ['JMD', 'Jamaican dollar', 'dollar', 'Jamaica'],
  ['JOD', 'Jordanian dinar', 'JD', 'Jordan'],
  ['JPY', 'Japanese yen', 'yen', 'Japan'],
  ['KES', 'Kenyan shilling', 'KSh', 'Kenya'],
  ['KGS', 'Kyrgyz som', 'KGS', 'Kyrgyzstan'],
  ['KHR', 'Cambodian riel', 'riel', 'Cambodia'],
  ['KMF', 'Comorian franc', 'CF', 'Comoros'],
  ['KPW', 'North Korean won', 'won', 'North Korea'],
  ['KRW', 'South Korean won', 'won', 'South Korea'],
  ['KWD', 'Kuwaiti dinar', 'KD', 'Kuwait'],
  ['KYD', 'Cayman Islands dollar', 'dollar', 'Cayman Islands'],
  ['KZT', 'Kazakhstani tenge', 'tenge', 'Kazakhstan'],
  ['LAK', 'Lao kip', 'kip', 'Laos'],
  ['LBP', 'Lebanese pound', 'pound', 'Lebanon'],
  ['LKR', 'Sri Lankan rupee', 'Rs', 'Sri Lanka'],
  ['LRD', 'Liberian dollar', 'dollar', 'Liberia'],
  ['LSL', 'Lesotho loti', 'L', 'Lesotho'],
  ['LYD', 'Libyan dinar', 'LD', 'Libya'],
  ['MAD', 'Moroccan dirham', 'DH', 'Morocco, Western Sahara'],
  ['MDL', 'Moldovan leu', 'L', 'Moldova'],
  ['MGA', 'Malagasy ariary', 'Ar', 'Madagascar'],
  ['MKD', 'Macedonian denar', 'den', 'North Macedonia'],
  ['MMK', 'Myanmar kyat', 'K', 'Myanmar'],
  ['MNT', 'Mongolian tögrög', 'tugrik', 'Mongolia'],
  ['MOP', 'Macanese pataca', 'dollar', 'Macau'],
  ['MRU', 'Mauritanian ouguiya', 'UM', 'Mauritania'],
  ['MUR', 'Mauritian rupee', 'Rs', 'Mauritius'],
  ['MVR', 'Maldivian rufiyaa', 'Rf', 'Maldives'],
  ['MWK', 'Malawian kwacha', 'MK', 'Malawi'],
  ['MXN', 'Mexican peso', 'dollar', 'Mexico'],
  ['MYR', 'Malaysian ringgit', 'RM', 'Malaysia'],
  ['MZN', 'Mozambican metical', 'MT', 'Mozambique'],
  ['NAD', 'Namibian dollar', 'dollar', 'Namibia'],
  ['NGN', 'Nigerian naira', 'naira', 'Nigeria'],
  ['NIO', 'Nicaraguan córdoba', 'C$', 'Nicaragua'],
  ['NOK', 'Norwegian krone', 'kr', 'Norway, Svalbard'],
  ['NPR', 'Nepalese rupee', 'Rs', 'Nepal'],
  ['NZD', 'New Zealand dollar', 'dollar', 'New Zealand, Cook Islands, Niue, Pitcairn Islands, Tokelau'],
  ['OMR', 'Omani rial', 'rial', 'Oman'],
  ['PAB', 'Panamanian balboa', 'B/', 'Panama'],
  ['PEN', 'Peruvian sol', 'S/', 'Peru'],
  ['PGK', 'Papua New Guinean kina', 'K', 'Papua New Guinea'],
  ['PHP', 'Philippine peso', 'peso-philippine', 'Philippines'],
  ['PKR', 'Pakistani rupee', 'Rs', 'Pakistan'],
  ['PLN', 'Polish złoty', 'zł', 'Poland'],
  ['PYG', 'Paraguayan guaraní', 'guarani', 'Paraguay'],
  ['QAR', 'Qatari riyal', 'QR', 'Qatar'],
  ['RON', 'Romanian leu', 'lei', 'Romania'],
  ['RSD', 'Serbian dinar', 'din', 'Serbia'],
  ['RUB', 'Russian ruble', 'ruble', 'Russia'],
  ['RWF', 'Rwandan franc', 'FRw', 'Rwanda'],
  ['SAR', 'Saudi riyal', 'riyal-saudi', 'Saudi Arabia'],
  ['SBD', 'Solomon Islands dollar', 'dollar', 'Solomon Islands'],
  ['SCR', 'Seychellois rupee', 'Rs', 'Seychelles'],
  ['SDG', 'Sudanese pound', 'pound', 'Sudan'],
  ['SEK', 'Swedish krona', 'kr', 'Sweden'],
  ['SGD', 'Singapore dollar', 'dollar', 'Singapore'],
  ['SHP', 'Saint Helena pound', 'pound', 'Saint Helena'],
  ['SLE', 'Sierra Leonean leone', 'Le', 'Sierra Leone'],
  ['SOS', 'Somali shilling', 'Sh', 'Somalia'],
  ['SRD', 'Surinamese dollar', 'dollar', 'Suriname'],
  ['SSP', 'South Sudanese pound', 'pound', 'South Sudan'],
  ['STN', 'São Tomé and Príncipe dobra', 'Db', 'São Tomé and Príncipe'],
  ['SYP', 'Syrian pound', 'pound', 'Syria'],
  ['SZL', 'Swazi lilangeni', 'E', 'Eswatini'],
  ['THB', 'Thai baht', 'baht', 'Thailand'],
  ['TJS', 'Tajikistani somoni', 'SM', 'Tajikistan'],
  ['TMT', 'Turkmenistan manat', 'm', 'Turkmenistan'],
  ['TND', 'Tunisian dinar', 'DT', 'Tunisia'],
  ['TOP', 'Tongan paʻanga', 'T$', 'Tonga'],
  ['TRY', 'Turkish lira', 'lira', 'Turkey'],
  ['TTD', 'Trinidad and Tobago dollar', 'dollar', 'Trinidad and Tobago'],
  ['TWD', 'New Taiwan dollar', 'dollar', 'Taiwan'],
  ['TZS', 'Tanzanian shilling', 'TSh', 'Tanzania'],
  ['UAH', 'Ukrainian hryvnia', 'hryvnia', 'Ukraine'],
  ['UGX', 'Ugandan shilling', 'USh', 'Uganda'],
  ['USD', 'United States dollar', 'dollar', 'United States, Ecuador, El Salvador, Panama, Timor-Leste, Zimbabwe, Puerto Rico, Marshall Islands, Micronesia, Palau, British Virgin Islands, Turks and Caicos Islands, Caribbean Netherlands'],
  ['UYU', 'Uruguayan peso', 'dollar', 'Uruguay'],
  ['UZS', 'Uzbekistani som', 'UZS', 'Uzbekistan'],
  ['VES', 'Venezuelan bolívar', 'Bs', 'Venezuela'],
  ['VND', 'Vietnamese đồng', 'dong', 'Vietnam'],
  ['VUV', 'Vanuatu vatu', 'VT', 'Vanuatu'],
  ['WST', 'Samoan tālā', 'T', 'Samoa'],
  ['XAF', 'Central African CFA franc', 'CFA', 'Cameroon, Central African Republic, Chad, Republic of the Congo, Equatorial Guinea, Gabon'],
  ['XCD', 'East Caribbean dollar', 'dollar', 'Antigua and Barbuda, Dominica, Grenada, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines, Anguilla, Montserrat'],
  ['XCG', 'Caribbean guilder', 'Cg', 'Curaçao, Sint Maarten'],
  ['XOF', 'West African CFA franc', 'CFA', 'Benin, Burkina Faso, Côte d’Ivoire, Guinea-Bissau, Mali, Niger, Senegal, Togo'],
  ['XPF', 'CFP franc', 'F', 'French Polynesia, New Caledonia, Wallis and Futuna'],
  ['YER', 'Yemeni rial', 'rial', 'Yemen'],
  ['ZAR', 'South African rand', 'R', 'South Africa'],
  ['ZMW', 'Zambian kwacha', 'ZK', 'Zambia'],
  ['ZWG', 'Zimbabwe Gold', 'ZiG', 'Zimbabwe'],
];
// Not an ISO currency, but often needed beside them.
const EXTRA = [['BTC', 'Bitcoin', 'bitcoin', 'cryptocurrency, crypto'], ['XXX', 'Generic currency sign', 'currency', 'money, price, any currency']];

// ---------- build icon definitions ----------
const slug = s => s.toLowerCase().replace('ł', 'l').replace('č', 'c').replace(/\$/g, '-dollar').replace(/\//g, '-slash').replace(/[^a-z0-9-]/g, '').replace(/^-|-$/g, '');
const COIN = { maxW: 10.5, cap: 7, k: 0.62 };
const NOTE = { maxW: 13, cap: 7, k: 0.55 };
const MIN_CAP = 6; // smaller letters stop being readable at 24px with a 2px stroke

export function currencyIcons() {
  const groups = new Map(); // sign or text → { rows }
  for (const row of [...currencies, ...EXTRA]) {
    const key = row[2];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  const icons = [], index = [];
  for (const [key, rows] of groups) {
    const isSign = key in SIGNS;
    const name = isSign ? key : `currency-${slug(key)}`;
    const tags = [...new Set(rows.flatMap(([code, cname, , where]) => [code, cname, ...where.split(', ')]))];
    tags.push('money', 'currency');
    let bare, coin, note;
    if (isSign) {
      bare = SIGNS[key];
      coin = signAt(key, COIN.k);
      note = signAt(key, NOTE.k);
    } else {
      bare = setText(key, 12, 12, 18, 12).d;
      const c = setText(key, 12, 12, COIN.maxW, COIN.cap), b = setText(key, 12, 12, NOTE.maxW, NOTE.cap);
      coin = c.cap >= MIN_CAP ? c.d : null;
      note = b.cap >= MIN_CAP ? b.d : null;
    }
    const P = d => `<path d="${d}"/>`;
    const short = name.replace(/^currency-/, '');
    const coinName = coin ? `coin-${short}` : null, noteName = note ? `banknote-${short}` : null;
    icons.push({ name, cat: 'Currency', tags, s: [P(bare)] });
    if (coin) icons.push({ name: coinName, cat: 'Currency', tags, b: ['<circle cx="12" cy="12" r="9.5"/>'], c: [P(coin)] });
    if (note) icons.push({ name: noteName, cat: 'Currency', tags, b: ['<rect x="2" y="5" width="20" height="14" rx="2"/>'], c: [P(note)] });
    for (const [code, cname] of rows) index.push({ code, name: cname, icon: name, coin: coinName, banknote: noteName });
  }
  index.sort((a, b) => a.code.localeCompare(b.code));
  return { icons, index };
}
