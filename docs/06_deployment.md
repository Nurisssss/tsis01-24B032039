# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Used for | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free hosting, free subdomain) | the website, files in `htdocs/` | https://nurislam.free.nf | yes |
| GitHub | public repository, history, release tag | https://github.com/Nurisssss/tsis01-24B032039 | yes |
| Gemini (shared chat) | vibe-coding conversation | https://share.gemini.google/FAaBZHsKllra | yes |
| Tailwind CSS Play CDN | styles loaded by the page | https://cdn.tailwindcss.com | yes |
| Google Fonts | Inter and JetBrains Mono | https://fonts.googleapis.com, https://fonts.gstatic.com | yes |

No paid hosting, domain or subscription was bought.

**How the release is deployed:** InfinityFree client area → account for `nurislam.free.nf` → File Manager → `htdocs/` → upload `index.html`, `favicon.svg`, `css/custom.css`, `js/i18n.js`, `js/main.js` (overwrite). `src/` in the repository is exactly what is in `htdocs/`.

## Public URL

**https://nurislam.free.nf**

The first time a browser visits, InfinityFree may add `?i=1` to the address (its bot-protection check); the page is the same.

## Release tag

`v1.0` on `main` in `Nurisssss/tsis01-24B032039`. The full 40-character SHA is obtained with `git rev-parse v1.0` and entered in the submission form.

## Launch date

- **First launch:** 29 November 2026 (iteration 2 version; URL recorded in commit `8fade2c`). The first attempt to create the account with a `.freedev.app` subdomain failed with "A DNS error occurred while trying to create your account" (see `ai/exchange-08.md`); another free subdomain, `nurislam.free.nf`, worked.
- **Iteration 3 version deployed:** 4 December 2026, afternoon (grader markers, eight sections, fixes and corrected content).
- **Release v1.0 deployed:** 4 December 2026, about 19:10 (UTC+5): the same version with the final visual redesign; the CSS/JS links use `?v=1.1` so returning visitors load the new files.

## Screenshots

All screenshots are of the hosted site; browser bookmarks and the desktop taskbar were cropped out for privacy. No screenshot shows the InfinityFree client area or any password.

| File | What it shows |
| --- | --- |
| [`evidence/hosted_desktop_en.png`](evidence/hosted_desktop_en.png) | laptop, incognito, English, `https://nurislam.free.nf` in the address bar, final design |
| [`evidence/hosted_desktop_ru.png`](evidence/hosted_desktop_ru.png) | laptop, incognito, Russian: navigation, tagline and the "Коротко" panel translated |
| [`evidence/hosted_mobile_en.png`](evidence/hosted_mobile_en.png) | Android phone, English: header with language buttons and menu button |
| [`evidence/hosted_mobile_en_scrolled.png`](evidence/hosted_mobile_en_scrolled.png) | Android phone, scrolled: buttons and at-a-glance panel stacked, no horizontal scroll |
| [`evidence/hosted_desktop_ru_before_fix.png`](evidence/hosted_desktop_ru_before_fix.png) | the peer test finding (earlier design): Russian page with English navigation labels caused by a cached old `i18n.js` |

## Checks on hosted site

| Check | Result | Test |
| --- | --- | --- |
| Site opens over HTTPS with the new version | pass | T-35, T-39 (final design) |
| Russian: all labels, headings and tagline translated (incognito and other devices) | pass | T-33, T-41 (final design) |
| Phone: layout, language buttons, menu button, no sideways scrolling | pass | T-34, T-40 (final design) |
| Peer test on a laptop that had visited the first version | fail → cause: cached old script → fixed with `?v=1.0` | T-32, D-9 |
| Automated suite `tests/site-check.mjs` against the hosted URL | **not run by the cloud test environment** (its network blocks `nurislam.free.nf`); the same 33 checks pass on the identical files locally (`evidence/site-check-local-2026-12-04.txt`). Command for the hosted run: `node tests/site-check.mjs https://nurislam.free.nf/` | — |

## Hosting limitations

- **No uptime guarantee.** On 4 December 2026 the InfinityFree client area (`dash.infinityfree.com`) was unavailable for a while (Cloudflare error 504) while the site itself stayed online; uploads had to wait.
- **Bot protection:** the first request from a new browser may be redirected through a JavaScript check (`?i=1`), which can confuse simple HTTP tools and crawlers.
- **Caching:** browsers keep old JS/CSS; each release changes the `?v=` parameter in `index.html` (`?v=1.0` → `?v=1.1` for the redesign; found by the peer test, D-9).
- **Free subdomain** under `free.nf`; a custom domain would have to be bought separately (not allowed for this task).
- **Static only:** no server-side code is used, so the contact form relies on `mailto:`.
- **Third-party CDNs:** styling and fonts depend on `cdn.tailwindcss.com` and Google Fonts being reachable.
