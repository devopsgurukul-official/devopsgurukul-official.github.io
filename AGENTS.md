# DevOps Gurukul website: agent guide

## Scope and starting points

This is the public DevOps Gurukul website: plain HTML, CSS and JavaScript, with no framework, package installation or build step required.

- Read [README.md](README.md) for editing locations, local preview and release policy.
- [index.html](index.html) contains the page content, pricing, curriculum cards and fallback WhatsApp links.
- [css/styles.css](css/styles.css) contains shared styles, responsive layouts and light/dark themes.
- [js/main.js](js/main.js) handles WhatsApp messages, themes, navigation and scroll reveals.
- [js/protect.js](js/protect.js) implements the existing copy-protection behavior.
- [assets/](assets/) contains the existing brand assets.

Keep this checkout separate from the private curriculum repository. Treat every file here as potentially public; do not add mentor-only materials, learner submissions, recordings, credentials or personal feedback.

## Product decisions to preserve

- Preserve the existing logo, branding, pricing and layout unless the user explicitly requests changes to them.
- Keep the curriculum cards concise and static. The expandable "View topics" feature was deliberately reverted; do not restore it or introduce flip cards without a new request.
- Preserve the separate DevOps & Cloud and Data Engineering WhatsApp enquiry buttons and their course-specific messages.
- Keep each enquiry link's `data-msg` and URL-encoded fallback `href` equivalent. The shared destination is maintained as `WHATSAPP_NUMBER` in [js/main.js](js/main.js); update HTML fallbacks together if the number changes.
- Use "working sessions" for practical teaching. Describe mentor guidance and feedback rather than combined years of experience.
- Preserve the first-name-and-tech-stack mentor presentation; obtain approval before adding identifying details, employer branding or testimonials.
- Do not invent batch dates, teaching commitments, extra-cost policies, outcomes or certification claims. Curriculum estimates are not approved marketing promises.
- Recommendations are not implementation approval. Proposed course pages, forms, videos or copy-protection changes require their own requested scope.

## Making and checking changes

Reuse the existing CSS variables, inline SVG symbols, responsive patterns and shared JavaScript. Keep a focused change in the relevant files rather than introducing a new framework or redesign.

For a local preview, run this from the repository root:

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

For relevant UI changes:

- Check desktop, tablet and narrow mobile layouts, including 320px width.
- Check light, dark and system theme behavior.
- Check keyboard focus, navigation, text wrapping and reduced-motion behavior. For text/layout changes, also inspect enlarged text.
- Verify WhatsApp destinations and decoded messages without sending actual messages. Check fallback URLs when changing enquiry links.
- Preserve existing FAQ, menu and theme behavior; do not mistake copy protection for access control.
- Run `git diff --check`. If JavaScript changes, syntax-check the affected script with `node --check` and test its browser behavior.

For documentation-only changes, verify referenced paths and instructions; a website deployment is not a validation step. Update the relevant README guidance when behavior or workflow changes.

## GitHub identity and release safeguards

- Confirm the GitHub CLI account and Git SSH identity are both authorised for this repository before remote writes. They can authenticate as different accounts.
- Respect an existing account-specific SSH alias in the repository remote. Avoid changing global SSH settings or using an unrelated corporate Git identity.
- Follow the full release process in [README.md](README.md): `feature/*` -> `develop` -> `main`, through pull requests and required checks.
- [branch-policy.yml](.github/workflows/branch-policy.yml) enforces the branch flow. Do not bypass required checks or protections.
- Obtain explicit approval for the current production deployment. Previous deployment approval does not authorise a later release.
- Production is deployed by [release.yml](.github/workflows/release.yml) when a stable GitHub Release is published with a `release-X.Y.Z` tag targeting `main`. Do not rely on the repository's default branch, which is `develop`.
- Pin the release tag to the reviewed commit on `main`. Existing release tags are immutable; fixes need a new version.
- After an authorised release, wait for the deployment workflow to succeed and verify the public page, changed assets and enquiry links against the released snapshot before reporting success.
