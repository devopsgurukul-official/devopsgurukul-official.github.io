# DevOps Gurukul Website

Source for the DevOps Gurukul website: a single static page (HTML/CSS/JS, no build step).

## Run locally

```sh
python3 -m http.server 5500
# open http://localhost:5500
```

## Where to edit

| What | Where |
|---|---|
| Monthly fee and what's included | `index.html`, `#pricing` section (also the fee in the FAQ) |
| Guru first names and tech stacks | `index.html`, `#gurus` section |
| WhatsApp number | `js/main.js`, `WHATSAPP_NUMBER` |
| Copy protection on/off | `js/protect.js`, `PROTECT` (set `false` while editing locally) |
| Colours and fonts | `css/styles.css`, `:root` (dark) and `:root[data-theme="light"]` (light) variables |
| Logo | `assets/logo-mark.svg` (icon), `assets/logo-square.svg` / `.png` (profile picture / social preview) |

The fee appears in the hero, fee card, FAQ and WhatsApp messages; update all of them together.

## Notes

- **Lightweight:** no frameworks, no web fonts (uses each device's system font), inline SVG icons. About 14 KB gzipped in total.
- **Themes:** Light / Dark / System switch in the header. The choice is saved in the browser; "System" follows the device setting and updates live when it changes.
- **Copy protection** (`js/protect.js` + the "Copy protection" block in `css/styles.css`): blocks right-click, text selection/copy, image dragging, printing, save/view-source/dev-tools shortcuts, and blurs the page if developer tools are opened. This deters casual copying only; anything a browser displays can still be captured by a determined person.
