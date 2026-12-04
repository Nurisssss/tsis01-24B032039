# Agent instructions

Instructions for any AI coding agent (Gemini, Claude, Bolt.new, Copilot) working in this repository.

## Scope

Build and maintain a static, multilingual personal academic and engineering website for **Nurislam Syrgabayev** (Computer Science student at KBTU, Codeforces Master, ICPC Northern Eurasia Finals participant) for **TSIS #01**.

- **Hosting:** InfinityFree free hosting, free subdomain, HTTPS only. The contents of `src/` are uploaded unchanged into `htdocs/`.
- **Stack:** static HTML5, Tailwind CSS (Play CDN), vanilla JavaScript (`src/js/i18n.js`, `src/js/main.js`). No backend, no database, no login, no build step.
- **Languages:** `kk`, `ru`, `en` (required) and `tr` (bonus).
- **Required content:** introduction, education (KBTU, major, previous high school), completed subjects, achievements, hobbies and extracurricular activities, projects, future plans, contact links and a privacy statement.
- **Out of scope:** authentication, server-side code, analytics, paid services, custom domains.

## Commands

No install step is needed to view or deploy the site.

| Task | Command |
| --- | --- |
| Preview locally | open `src/index.html` in a browser, or `python3 -m http.server 8000 --directory src` and open `http://localhost:8000` |
| Run automated browser checks (local copy) | `npm install --no-save playwright && npx playwright install chromium && node tests/site-check.mjs` |
| Run automated checks on the live site | `node tests/site-check.mjs https://nurislam.free.nf/` |
| Save screenshots while testing | `SHOTS=docs/evidence node tests/site-check.mjs` |
| Deploy | upload the contents of `src/` to InfinityFree `htdocs/` (File Manager or FTP) |
| Rebuild submission PDFs and slides | `python3 tools/build_submission.py && python3 tools/build_presentation.py` |
| Release | `git tag v1.0 && git push origin v1.0` |

## Conventions

- `src/` holds only the deployable website. Engineering artifacts live in `docs/`, AI exchanges in `ai/`, submission files in `submission/`.
- All visible text, page titles, meta descriptions, validation messages and `aria-label`s live in `src/js/i18n.js` and are bound with `data-i18n`, `data-i18n-placeholder` or `data-i18n-aria-label`. Every key must exist in all four languages.
- Translations are set with `textContent` / `setAttribute`, never `innerHTML`.
- Grader markers must stay: `data-testid="lang-kk|lang-ru|lang-en"` on language buttons, `data-testid="menu"` on the mobile menu button, and `data-section` = `intro, education, subjects, activities, projects, plans, contact, privacy`.
- Switching language must update `<html lang>`.
- External links use `https://`, `target="_blank"` and `rel="noopener noreferrer"`. No `http://` assets.
- Facts must come from the content inventory in `docs/02_content_privacy.md`. Do not invent internships, companies, metrics or grades.
- Never commit phone numbers, grades, home address, ID numbers, documents, passwords, API keys, hosting credentials or test logins, in files or commit messages.
- IDs are stable: `FR-xx`, `NFR-xx`, `US-xx`, `AC-xx` (`docs/requirements.csv`), `T-xx` (`docs/tests.csv`), `R-xx` (`docs/05_ai_review.md`).
- Commit in small steps with meaningful messages. Save every meaningful AI exchange as `ai/exchange-NN.md`.

## Acceptance criteria

- [ ] All functional requirements `FR-01`..`FR-08` and non-functional requirements `NFR-01`..`NFR-06` in `docs/requirements.csv` are implemented, and every `AC-xx` has at least one test in `docs/tests.csv`.
- [ ] `node tests/site-check.mjs` passes with zero failures (markers, language switching, persistence, links, no console errors, no horizontal scroll at 360–1440 px).
- [ ] Kazakh, Russian and English (and Turkish) are complete; no tagged string stays in English after switching.
- [ ] Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), keyboard navigation with visible focus, WCAG AA text contrast.
- [ ] The deployed site opens over HTTPS with no broken links or missing files and was checked in all languages on desktop and mobile.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
