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
| Why tuition benefits and mentor highlight | `index.html`, `#why` section; `css/styles.css`, `.bento` and `.card-feature` styles |
| Footer copy, navigation and contact link | `index.html`, `.site-footer` section; `css/styles.css`, footer styles |
| Guru first names and tech stacks | `index.html`, `#gurus` section |
| WhatsApp destination (not displayed as text) | `js/main.js`, `WHATSAPP_NUMBER`; fallback `wa.me` links in `index.html` |
| Copy protection on/off | `js/protect.js`, `PROTECT` (set `false` while editing locally) |
| Colours and fonts | `css/styles.css`, `:root` (dark) and `:root[data-theme="light"]` (light) variables |
| Logo | `assets/logo-mark.svg` (icon), `assets/logo-square.svg` / `.png` (profile picture / social preview) |

Search for `EDIT:` comments in the code to find the places most likely to change.

## Notes

- **Learning format:** Describe the practical component as working sessions, not labs or lab access.
- **Mentor messaging:** Emphasize practical guidance and feedback rather than combined years of experience.
- **Curriculum styling:** Both tracks share the standard card background and blue icon accents in light and dark themes. The Data Engineering learning path uses topic icons, short descriptions and arrows that adapt to desktop, tablet and mobile layouts.
- **Lightweight:** no frameworks, no web fonts (uses each device's system font), inline SVG icons. About 14 KB gzipped in total.
- **Themes:** Light / Dark / System switch in the header. The choice is saved in the browser; "System" follows the device setting and updates live when it changes.
- **Benefits layout:** When editing `#why`, check both themes at narrow widths (320px) and with text enlarged to 200%; headings and card labels should wrap without clipping.
- **Copy protection** (`js/protect.js` + the "Copy protection" block in `css/styles.css`): blocks right-click, text selection/copy, image dragging, printing, save/view-source/dev-tools shortcuts, and blurs the page if developer tools are opened. This deters casual copying only; anything a browser displays can still be captured by a determined person.
