# okgetmad.com

**. . . OK GET MAD**: Grow Effective Teams, Make A Difference! A mantra by
GRAMPS (Dan Barton). Will you get mad . . . or will you G.E.T. M.A.D.?

Static HTML styled with Tailwind CSS (built locally, like the other sites in
the network) and one small script. GitHub Pages serves the files as they are;
the compiled `style.css` is committed.

## Where the content comes from

- **The draft site** Dan sent by iMessage ("OK Get MAD site file, updated.html"):
  structure, sections, the T.I.P.S. cards, the seven settings, resources, FAQ.
- **GRAMPS's locked spec, Dec 2, 2026** ("OKgetmad For David" on meta.ai),
  transcribed in `../_incoming/2026-12-02-okgetmad-spec-from-gramps.md`. Where
  the two differ, the spec wins:
  - **The eight OK statements** are his locked wording, in his order (the draft
    had four). Statement 4 keeps its subline; "may be" is two words on purpose
    (it means optional, not unsure).
  - **No "quick" language anywhere** (quick, quickly, very quick, quick
    turnaround). "It may not be quick at all." Run
    `grep -rni quick index.html 404.html resources js` before any push.
  - **A period after every letter**: G. E. T. M. A. D. / G.E.T. M.A.D.
  - **R.A.P.S.** for Reliable Accountability Partnerships (the draft wrote
    R.A.P.'s).
  - The spec's Reframe, T.I.P.S., expectations and About wording, and "a
    political campaign mantra" in the list of where the mantra travels.
- Kept from the draft though the spec doesn't list it: the **Correctional
  Facilities** setting (the spec says six buttons; the draft has seven).

## Develop & Build

Tailwind is installed locally (no CDN). The CSS compiles from `src/input.css`
to `style.css`.

```bash
npm install        # one time
npm run build      # compile + minify style.css for production
npm run watch      # rebuild style.css on change while developing
npm run serve      # http://localhost:8000
```

Re-run `npm run build` after editing any page (the `.html` files and
`js/main.js` hold the Tailwind classes), `tailwind.config.js` or
`src/input.css`. **A change that isn't rebuilt won't show up.**

Styling lives in the markup as utility classes. `src/input.css` keeps only the
base (body, headings, focus ring) and a few repeated pieces: `.container-page`,
`.section`, `.eyebrow`, `.section-title`, `.lead`, the buttons (`.btn-red`,
`.btn-gold`, `.btn-ghost`), `.card`, `.getmad` / `.get-mad`, `.field`,
`.nav-link`, `.tab`, and `.write` (the write-in lines on the printables).

The interactive parts are driven by state, not by extra CSS:

| Piece                    | State the script sets            | Classes that respond                         |
| ------------------------ | -------------------------------- | -------------------------------------------- |
| Menu (mobile)            | `aria-expanded` on the button, `data-open` on `#site-nav` | `group-aria-expanded:` (icon, Menu/Close), `js:max-xl:data-[open=false]:hidden` |
| Section in view          | `aria-current="true"` on the menu link | `aria-[current=true]:` in `.nav-link`   |
| T.I.P.S. cards           | `aria-expanded` + the `hidden` attribute | `group-aria-expanded:`, `has-[[aria-expanded=true]]:` (gold border) |
| T.I.P.S. chips           | the checkbox itself              | `peer-checked:`                              |
| Apply the Mantra tabs    | `aria-selected` + `hidden` on panels | `aria-selected:` in `.tab`               |
| FAQ                      | `<details open>`                 | `group-open:`                                |

`<html>` starts as `no-js` and an inline script swaps it to `js`; the `js:` and
`no-js:` variants (a small plugin in `tailwind.config.js`) style each case.

## Page

`index.html` is one long page:

| Section (`id`)    | What                                                             |
| ----------------- | ---------------------------------------------------------------- |
| `top`             | Hero: **placeholder** (see below)                                |
| (intro)           | G. Grow … D. Difference, "a mantra that travels", the settings ticker |
| `reframe`         | ". . . OK is not saying it's OK": intro + the eight locked statements |
| `two-directions`  | get mad vs. G.E.T. M.A.D., the invitations quote                 |
| `tips`            | Iceberg, the four T.I.P.S. cards, the four-step sequence, and the diagnostic tool (`#diagnostic`) |
| `expectations`    | Core expectations, R.A.P. / R.A.P.S., S.H.A.R.E., effective vs. ineffective teams |
| `apply`           | Tabs for the seven settings. Each has its own link: `#apply-church`, `#apply-family`, `#apply-corporate`, `#apply-education`, `#apply-workplace`, `#apply-sports`, `#apply-correctional` |
| `resources`       | The three printable tools, video/audio (coming soon), FAQ        |
| `about`           | Why the site exists, contact links, contact form                 |

The T.I.P.S. diagnostic runs entirely in the browser: nothing typed is sent
anywhere. Download saves a `.txt` to the visitor's device; Copy puts it on the
clipboard. Without JavaScript the diagnostic is hidden (otherwise the form would
put what was typed in the URL) and the settings show one after another.

## Hero (placeholder: do not finalize)

GRAMPS is still working the hero alignment and asked that it stay a flexible
placeholder until he approves it. Fixed rules: OK is solid, grounded, **no
slant**; the slant is **only** on GET MAD; GET is white and MAD is red, GET
always before MAD; the ". . ." before and after OK mean something (first:
something happened; second: where the evaluation takes place); G. E. T. M. A. D.
in gold underneath, then GROW EFFECTIVE TEAMS – MAKE A DIFFERENCE! and the
ENTER THE REFRAME button.

The lockup is tuned in two places (then `npm run build`):

| Where                                   | Does                                                  |
| --------------------------------------- | ----------------------------------------------------- |
| `hero-ok` in `tailwind.config.js` → `fontSize` | Size of OK. GRAMPS: keep it as in his draft, no larger or smaller. **Not yet checked against the draft** |
| `hero-getmad` in the same place         | Size of GET and MAD                                   |
| `mr-[0.11em]` on GET, `ml-[0.11em]` on MAD (`index.html`, `#top`) | Space between GET and MAD ("closer together") |
| add `translate-x-[…]` to GET            | Slides GET right so a diagonal from O meets T         |
| add `-translate-x-[…]` to MAD           | Slides MAD left so M starts where the bottom of K ends |
| `-mt-[0.12em]` on the GET MAD row       | How far GET MAD tucks up under OK                     |
| `-skew-x-[11deg]` on GET and MAD        | The slant on GET MAD (never on OK)                    |

## Design system

GRAMPS: "do not change". Black background, white type, fire-engine red accent,
gold accent, set in `tailwind.config.js`: `ink` `#0a0a0a` (with `ink-raised`
`#131313` for the alternate bands), `brand-red` `#ce2029`, `brand-gold`
`#d4af37`, and `brand-gold-deep` `#8a6a1d` for small gold text on the white
printables. Red is for large type, buttons and accents only; small red text on
black is too faint to read, so small labels use gold. Type is Archivo (Google
Fonts), one variable family for everything: wide and heavy for OK
(`[font-stretch:115%]`), true italics for GET MAD.

Shared with the rest of the network: the local Tailwind build, the
`.container-page` / `.section` / `.eyebrow` / `.btn-*` vocabulary, the Shop link
and the DRB monogram in the footer. Its own: the black-red-gold palette, the
OK GET MAD lockup, the settings ticker, the iceberg, and the interactive tools.

## Resources

One-page tools in `resources/`, styled with the same Tailwind build: paper on
screen, US Letter in print (`print:` variants hide the toolbar and drop the
paper frame; `@page` is in `src/input.css`), each with a **Print or save as
PDF** button.

| File                          | What                                                  |
| ----------------------------- | ----------------------------------------------------- |
| `resources/tips-card.html`    | T.I.P.S. Diagnostic Card, plus two cut-out wallet cards (3.5 × 2 in) |
| `resources/team-charter.html` | R.A.P.S. Team Charter: expectations, partner pairs, S.H.A.R.E., signatures |
| `resources/daily-review.html` | Daily Invitation Review: invitations, choices, one T.I.P.S., tomorrow's reset |

Each must stay on one printed page. After changing one, check it in Chrome's
print preview (or `--headless --print-to-pdf`).

The spec also lists **brief video or audio explanations** of the OK reset and the
four-step sequence. There's a "Coming soon" card for them in Resources until
GRAMPS records them.

## Contact

The form opens the visitor's email app with the message addressed to
**drb@DanBarton.me** (as the draft had it): a static site has no server to
send mail. For in-page submissions, point the form at a service such as
Formspree instead.

## Shop link

The **Shop** link (last in the menu and the footer) goes to Dan's Fourthwall
shop, `https://and-satan-laughed-shop.fourthwall.com`, like every site in the
network. See santagramps.com's README for swapping it everywhere at once.

## Images & favicons

| File                          | Size     | Used for                          |
| ----------------------------- | -------- | --------------------------------- |
| `favicon.ico`                 | 16/32/48 | Browsers request `/favicon.ico` by default |
| `images/favicon-32.png`, `favicon-16.png` | 32, 16 | Tab icon                  |
| `images/apple-touch-icon.png` | 180      | iOS home screen                   |
| `images/icon-512.png`         | 512      | Source / any future manifest      |
| `images/og-image.png`         | 1200×630 | Link previews (Facebook, iMessage, X) |
| `images/logo-drb.jpg`         | 48 shown | DRB monogram in the footer (copied from godrepurposesskeletons.com) |

The favicon is a white **OK** on fire-engine red, in the same rounded-square
family as the GRAMPS and GodRepurposesSkeletons icons: the 180/512 sizes carry
the thin gold inner ring, 16/32 drop it. All are generated from SVG with
`rsvg-convert` in Arial Black (the link-preview image too, since Archivo isn't
installed locally); `favicon.ico` is `magick` of the 16/32/48 PNGs.

## Hosting

**GitHub Pages** from `main` (root), repo `andsatanlaughed/okgetmad`, custom
domain via `CNAME` → `okgetmad.com`. `.nojekyll` skips Jekyll; `404.html` is
GitHub's not-found page (it uses root-relative paths, since it's served at
any URL).

The domain is registered at **Namecheap**. Either point its DNS straight at
GitHub Pages:

| Type  | Host  | Value                                   |
| ----- | ----- | --------------------------------------- |
| A     | `@`   | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA  | `@`   | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `andsatanlaughed.github.io`             |

…or move its nameservers to Cloudflare like the rest of the network. Then in
the repo's **Settings → Pages**, set the source to `main` / root, confirm the
custom domain, and tick **Enforce HTTPS** once the certificate is issued.

Every page links its stylesheet and script as `style.css?v=…` / `main.js?v=…`.
After rebuilding or changing one, bump the `?v=` date everywhere it's linked
(`index.html`, `404.html`, `resources/*.html`) so visitors don't get new HTML
with old CSS.

## Preview locally

`npm run serve` (port 8000), or from the `Dan/` folder:

```bash
python3 -m http.server 8766 --directory okgetmad
```

then open <http://localhost:8766>.
