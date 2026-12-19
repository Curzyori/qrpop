---
name: qrpop
colors:
  primary: "#161616"      # Ink: text, primary button, logo frame
  secondary: "#5C5A55"    # Muted ink: helper text, captions
  surface: "#FFFFFF"      # Input, QR tile, code block
  background: "#F6F5F1"   # Paper: page canvas
  text: "#161616"         # 16.6:1 on background
  text-muted: "#5C5A55"   # 6.3:1 on background
  border: "#8A867D"       # 3.3:1 on background (UI boundary)
  neutral: "#EBE9E2"      # Ghost button hover fill
  accent: "#D9480F"       # The "pop": logo square and focus ring only. 3.9:1, never used for text
  danger: "#B42318"       # Error text, 6.0:1 on background
typography:
  h1:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "2.25rem"
    lineHeight: "2.5rem"
    fontWeight: "700"
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: "1.5rem"
    fontWeight: "700"
  body-md:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: "1.5rem"
    fontWeight: "400"
  body-sm:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: "1.25rem"
    fontWeight: "400"
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    lineHeight: "1.5rem"
    fontWeight: "400"
  sourceScale: "13/14/16/18/30/36"
  weights: "400, 600, 700"
rounded:
  sm: "2px"
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  sourceScale: "4/8/12/16/24/32/48"
shadows:
  none: "none"
  focus: "0 0 0 2px #D9480F"
---

# qrpop design

Dial: ENERGY 1 / RHYTHM 1 / MOTION 1

## 1. Overview & Visual Thesis

qrpop is a tool, not a landing page: one input, one result, one API snippet. It should feel like a sheet of paper you print a QR on. Calm ink on warm paper, square geometry taken from the QR code itself, and one orange square that "pops" out of the logo.

Design Read: utility page for anyone holding a link, in a calm utilitarian language, ENERGY 1 / RHYTHM 1 / MOTION 1.

## 2. Style Foundations & Token Roles

- **Light only.** A QR scans best dark-on-light, and the downloaded file is dark-on-white. The page shows the QR exactly as it will print, so there is no dark theme.
- **Ink (`primary`)** carries text, the primary button, and the 4px rule above the result.
- **Paper (`background`)** is the canvas. White (`surface`) is reserved for things the user takes away or types into: the input, the QR tile, the code block.
- **Accent (`#D9480F`)** appears in two places only: the logo's popped square and the keyboard focus ring. It is never text and never a fill on buttons. One accent, used at the moment of focus.
- **Typography.** System UI stack: zero font download keeps the page light, and a tool should feel native to the device. Monospace only for the short link and the API snippet, because URLs and commands are read character by character.
- **Elevation.** No shadows. Separation comes from a 1px `border` line or the 4px ink rule. Nothing floats.
- **Radius.** 2px everywhere, 0px in the logo. QR codes are squares; the UI follows them.
- **Identity motif.** The QR finder square (a square inside a square), used in the logo and favicon.

## 3. Component Anatomy & States

| Component | Default | Hover | Active | Focus-visible | Disabled | Loading / error |
|---|---|---|---|---|---|---|
| Primary button | ink fill, paper text, 44px tall | `#2E2E2E` fill | moves 1px down | 2px accent outline, 2px offset | 55% opacity, `not-allowed` cursor | label becomes "Membuat QR...", form `aria-busy` |
| Ghost button | transparent, 1px ink border | `neutral` fill | moves 1px down | same as above | same as above | "Salin link" becomes "Link tersalin" |
| Input | white, 1px `border`, 44px tall, visible label above | border turns ink | none | accent outline | none | error text below in `danger`, `role="alert"` |
| Result | 4px ink rule on top, QR tile left, actions right | none | none | none | none | hidden until a QR exists |
| Stats line | "N link sudah jadi QR" | none | none | none | none | "Menghitung QR..." while loading, "Jumlah QR belum bisa dimuat." on error |

Empty state: before the first QR, a hint under the input explains the 90-day rule and how to revive a QR.

## 4. Accessibility & Layout Constraints

- Contrast: text 16.6:1 and 6.3:1, error 6.0:1, borders 3.3:1, accent ring 3.9:1 (all on `#F6F5F1`).
- Touch targets 44px minimum. Every control is a native `button` or `a[href]` with `cursor: pointer`.
- Single column, max width 32rem. Under 480px the input and button stack, and the result centers under the QR.
- `prefers-reduced-motion` removes the 1px press movement, the only motion on the page.
- Landmarks: `header`, `main`, `footer`; one `h1`; `lang="id"`.

## 5. Prohibited Patterns

- No gradients, glows, shadows, or blurred backgrounds.
- No accent color on text, links, or button fills.
- No dark theme (see section 2).
- No statistics other than the real count from `/api/stats`.
- No sections beyond input, result, API, footer. No feature grid, FAQ, or testimonials.
- No decorative icons or emoji. The logo is the only graphic.
- No em dashes in copy. Copy is short, plain Indonesian.

## 6. QA Checklist

1. Every new color is a token above and passes its contrast target.
2. Every interactive element has hover, active, focus-visible, and disabled states.
3. The page works at 320px wide with no horizontal scroll.
4. Every data view has loading, empty, and error copy that names the next action.
5. No new font downloads or client libraries beyond `qrcode`.
