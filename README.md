# المعتمدون: Website Prototype

Clickable Arabic (RTL) prototype for **المعتمدون لصيانة الأجهزة المنزلية**: a home-appliance repair centre covering six Delta governorates.

Open `index.html` in a browser. It is a single self-contained file (fonts, images and scripts inlined) with hash routing.

## Pages
| Route | Page |
|---|---|
| `#home` | Homepage |
| `#service` | Device page (washing machines) |
| `#brand` | Brand page (Kiriazi) |
| `#match` | Device × brand × city page (Kiriazi washers in Mansoura) |
| `#about` / `#team` / `#certs` / `#warranty` | Trust pages |
| `#blog` / `#article` | Blog listing (filter + pagination) and article |
| `#track` | Order tracking by mobile number |

## Notes
- All numbers, names, prices, certificates and reviews are **placeholder content** and must be replaced with real client data.
- Forms and order tracking are front-end demos only; no data is sent.

## Source
`src/` holds the generator (`build.mjs` assembles `index.html` from the page modules). `qa/` holds the Playwright checks used for overflow, tap-target and interaction testing.
