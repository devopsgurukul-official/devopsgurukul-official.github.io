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
| Hero copy, working-session illustration and tool strip | `index.html`, `#top`; `css/styles.css`, hero styles |
| Monthly fee and what's included | `index.html`, `#pricing` section (also the fee in the FAQ) |
| Why tuition benefits and mentor highlight | `index.html`, `#why` section; `css/styles.css`, `.bento` and `.card-feature` styles |
| Footer copy, navigation and contact link | `index.html`, `.site-footer` section; `css/styles.css`, footer styles |
| Guru first names and tech stacks | `index.html`, `#gurus` section |
| WhatsApp destination (not displayed as text) | `js/main.js`, `WHATSAPP_NUMBER`; fallback `wa.me` links in `index.html` |
| Copy protection on/off | `js/protect.js`, `PROTECT` (set `false` while editing locally) |
| Colours and fonts | `css/styles.css`, `:root` (dark) and `:root[data-theme="light"]` (light) variables |
| Logo | `assets/logo-mark.svg` (icon), `assets/logo-square.svg` / `.png` (profile picture / social preview) |

Search for `EDIT:` comments in the code to find the places most likely to change.

## Branches and production releases

- `develop` is the default integration branch. Open feature PRs from `feature/<name>` into `develop`.
- Promote the reviewed changes with a same-repository `develop` -> `main` PR.
- **Publish a GitHub Release with a `release-X.Y.Z` tag and target `main`** to deploy production. Use tags and GitHub Releases, not release branches.
- In GitHub's **Releases -> Draft a new release** screen, explicitly select **Target: main** (the repository default remains `develop`) and create the next tag, for example `release-1.0.1`.
- Only publishing a stable release starts deployment. Branch creation, branch/tag pushes, merges, draft releases and prereleases do not deploy.
- The workflow validates the tag version, the `main` target, the tag's exact commit and that the commit belongs to `main`, then deploys the immutable published snapshot through GitHub Pages Actions.
- `main` and `develop` require PRs, resolved conversations and branch-policy checks. Deletion and force pushes are blocked. No reviewer approval is required for this single-maintainer repository.
- `release-*` tags cannot be moved or deleted. Publish a new version for fixes rather than changing an existing tag.
- The production environment accepts only `release-*` **tags**, not branches.

Example after merging the desired feature PRs:

```sh
gh pr create --base main --head develop --title "Prepare release 1.0.1"
# After the PR is merged, create the tag from main and publish the release:
gh release create release-1.0.1 --target main --title "release-1.0.1" --generate-notes
```

GitHub does not prevent opening a PR from an incorrect branch name; the required branch-policy check rejects the unsupported flow. Bot-created PRs explicitly dispatch this check because `GITHUB_TOKEN` events do not reliably start another workflow.

The repository Actions policy explicitly permits `pull_request_target` and `workflow_dispatch` only for `.github/workflows/branch-policy.yml`. This trusted workflow reads PR metadata without checking out PR code; other workflows retain GitHub's default event restrictions.

## Notes

- **Learning format:** Describe the practical component as working sessions, not labs or lab access.
- **Visual direction:** Original editorial layout inspired by modern developer-product sites: generous spacing, bold typography, a subtle hero dot pattern, flat cards and blue accents. Keep the Gurukul logo and Sanskrit identity; do not copy third-party text or assets.
- **Working-session illustration:** The hero is an illustrative example, not a live dashboard. Keep its caption and avoid fabricated student results, activity or performance claims.
- **Mentor messaging:** Emphasize practical guidance and feedback rather than combined years of experience.
- **Curriculum styling:** Both tracks share the standard card background and blue icon accents in light and dark themes. The Data Engineering learning path uses topic icons, short descriptions and arrows that adapt to desktop, tablet and mobile layouts.
- **Lightweight:** no frameworks, no web fonts (uses each device's system font), inline SVG icons. The redesign adds no third-party runtime dependencies.
- **Themes:** Light / Dark / System switch in the header. The choice is saved in the browser; "System" follows the device setting and updates live when it changes.
- **Benefits layout:** When editing `#why`, check both themes at narrow widths (320px) and with text enlarged to 200%; headings and card labels should wrap without clipping.
- **Navigation:** The menu collapses below 75rem, closes on Escape or an outside click, and remains available without JavaScript. Keep the skip link, visible keyboard focus and labelled theme buttons.
- **Copy protection** (`js/protect.js` + the "Copy protection" block in `css/styles.css`): blocks right-click, text selection/copy, image dragging, printing, save/view-source/dev-tools shortcuts, and blurs the page if developer tools are opened. This deters casual copying only; anything a browser displays can still be captured by a determined person.
