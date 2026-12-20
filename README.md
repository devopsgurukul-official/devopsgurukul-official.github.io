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

## Branches and production releases

- `develop` is the default integration branch. Open feature PRs from `feature/<name>` into `develop`.
- Create a versioned `release-X.Y.Z` branch from a reviewed commit in `develop`, for example `release-1.0.0`.
- **Creating that release branch triggers the production deployment.** Creating feature branches or tags does not deploy. Subsequent pushes to a release branch and merges to `main` or `develop` do not deploy either.
- The workflow validates the version and that the release commit belongs to `develop`, then deploys the immutable creation-event commit through GitHub Pages Actions.
- Promote `release-X.Y.Z` into `main` with a PR to record the production version. Only same-repository release branches may target `main`; only same-repository `develop` may target release branches.
- `main`, `develop` and `release-*` require PRs, resolved conversations and branch-policy checks. Deletion and force pushes are blocked. No reviewer approval is required for this single-maintainer repository.
- A release fix goes through `feature/*` into `develop`, followed by a **new** release branch/version. Do not expect updating an existing release branch to redeploy.
- GitHub's `create` event cannot filter branch names at the workflow level, so non-release creations can appear as skipped workflow runs; no deployment job runs.

Example after merging the desired feature PRs:

```sh
git fetch origin
git switch --create release-1.0.1 origin/develop
git push --set-upstream origin release-1.0.1
# This creates the branch and starts production deployment.
gh pr create --base main --head release-1.0.1 --title "Release 1.0.1"
```

GitHub does not prevent opening a PR from an incorrect branch name; the required branch-policy check rejects the unsupported flow. Bot-created PRs explicitly dispatch this check because `GITHUB_TOKEN` events do not reliably start another workflow.

## Notes

- **Learning format:** Describe the practical component as working sessions, not labs or lab access.
- **Mentor messaging:** Emphasize practical guidance and feedback rather than combined years of experience.
- **Curriculum styling:** Both tracks share the standard card background and blue icon accents in light and dark themes. The Data Engineering learning path uses topic icons, short descriptions and arrows that adapt to desktop, tablet and mobile layouts.
- **Lightweight:** no frameworks, no web fonts (uses each device's system font), inline SVG icons. About 14 KB gzipped in total.
- **Themes:** Light / Dark / System switch in the header. The choice is saved in the browser; "System" follows the device setting and updates live when it changes.
- **Benefits layout:** When editing `#why`, check both themes at narrow widths (320px) and with text enlarged to 200%; headings and card labels should wrap without clipping.
- **Copy protection** (`js/protect.js` + the "Copy protection" block in `css/styles.css`): blocks right-click, text selection/copy, image dragging, printing, save/view-source/dev-tools shortcuts, and blurs the page if developer tools are opened. This deters casual copying only; anything a browser displays can still be captured by a determined person.
