# Testing, security and quality

All executed tests are listed in [`tests.csv`](tests.csv) (41 tests: 34 PASS, 7 FAIL, each followed by a fix and a passing re-test). Only tests that were really run are reported. An earlier AI-generated test table (in the old `04_testing_qa.md`, see `ai/exchange-07.md`) marked tests as passed before they had been executed; it was removed.

## Traceability: acceptance criteria → tests

| AC | Requirement / story | Tests | Final result |
| --- | --- | --- | --- |
| AC-01 switch KK / RU / EN | FR-02 / US-01 | T-01, T-02 (FAIL), T-03, T-04, T-32 (FAIL, peer), T-33, T-41 (hosted) | PASS |
| AC-02 language persists | FR-02 / US-01 | T-05 | PASS |
| AC-03 education content | FR-03 / US-02 | T-06 | PASS |
| AC-04 six subjects, no grades | FR-04 / US-02 | T-07 | PASS |
| AC-05 achievements and activities | FR-05 / US-03 | T-08 | PASS |
| AC-06 safe project links | FR-06 / US-04 | T-09 | PASS |
| AC-07 375 px, no horizontal scroll | NFR-01 / US-05 | T-10, T-11 (FAIL), T-12, T-34, T-40 (hosted phone) | PASS |
| AC-08 mobile menu, Escape | NFR-01 / US-05 | T-13 | PASS |
| AC-09 empty form → localized error | FR-08 / US-06 | T-14 | PASS |
| AC-10 valid form → encoded mailto | FR-08 / US-06 | T-15 (FAIL), T-16 | PASS |
| AC-11 plans in KK / RU / EN | FR-07 / US-07 | T-17 | PASS |
| AC-12 keyboard and focus, contrast | NFR-03 / US-08 | T-18, T-21 (FAIL), T-22 | PASS |
| AC-13 privacy statement | FR-08 / US-09 | T-19 | PASS |
| (no AC) grader markers | guide rules | T-23 (FAIL), T-24 | PASS |
| (no AC) NFR-04, NFR-05, NFR-06 | privacy, security, performance | T-20, T-25..T-31 | PASS |
| (no AC) redesign regression, target size | NFR-03 | T-36, T-37 (FAIL), T-38 | PASS |

## Automated checks

**Tool:** [`tests/site-check.mjs`](../tests/site-check.mjs), a Playwright script that drives a real Chromium browser (written with Claude Code, see `ai/exchange-11.md`). It starts a small local web server for `src/`, or tests a given URL:

```bash
node tests/site-check.mjs                            # local copy of src/
node tests/site-check.mjs https://nurislam.free.nf/  # deployed site
SHOTS=docs/evidence node tests/site-check.mjs        # also save screenshots
```

It runs 34 checks: grader markers (`data-testid`, 8 `data-section`), `<meta charset>`, viewport, title, language switching with `<html lang>` and comparison of every tagged string against English, Kazakh letters, persistence after reload, anchors, external link safety, `http://` assets, image `alt`, landmarks, skip link, focus outline, contact form validation and mailto encoding, content of each section, console errors and failed requests, page weight, behaviour without JavaScript, and horizontal overflow at 360, 375, 768, 1024 and 1440 px in all four languages, including the mobile menu, and minimum touch-target size at 375 px (A-17).

| Run | Version | Result | Output |
| --- | --- | --- | --- |
| 2026-12-04, before iteration 3 | `src/` of commit `807e12b` | 22 / 33 passed (run before the target-size check A-17 existed) | [`evidence/site-check-before-807e12b.txt`](evidence/site-check-before-807e12b.txt) |
| 2026-12-04, after fixes and the redesign | current `src/` | 34 / 34 passed | [`evidence/site-check-local-2026-12-04.txt`](evidence/site-check-local-2026-12-04.txt) |

Most failures of the old version (C-01..C-06, S-01) only show that the content could not be located by `data-section`; the content itself was there. The real defects are listed below.

**Limitation of the local runs:** the test sandbox blocks `cdn.tailwindcss.com`, so for local runs the script serves a Tailwind build of the same classes (`TAILWIND_CSS=...`). The page itself is unchanged. The run against the deployed site uses the real CDN and is recorded in [`06_deployment.md`](06_deployment.md).

Screenshots from the local run: `evidence/local_desktop_en.png`, `local_desktop_kk.png`, `local_desktop_ru.png`, `local_mobile_375_en.png`, `local_mobile_375_kk.png`, `local_mobile_375_menu.png`.

**Other automated / tool-based checks**

- Translation key parity: a Node one-liner loads `i18n.js` and confirms `kk`, `ru` and `tr` have exactly the same keys as `en`, and that every `data-i18n*` key in `index.html` exists in all four.
- Contrast ratios computed with the WCAG 2.1 relative-luminance formula:

| Text | Colours | Ratio | AA (4.5:1) |
| --- | --- | --- | --- |
| "Direct Email" label (before) | slate-400 on white | 2.56:1 | fail → fixed |
| "Direct Email" label, tool label (after) | slate-500 on white | 4.76:1 | pass |
| Success / copied message (before) | emerald-600 on white | 3.77:1 | fail → fixed |
| Success / copied message (after) | emerald-700 on white | 5.48:1 | pass |
| Validation error | rose-600 on white | 4.70:1 | pass |
| Body text | slate-600 on slate-50 | 7.24:1 | pass |
| Links, tagline | indigo-600 on white | 6.29:1 | pass |
| Badges | amber-700 / emerald-700 / indigo-700 on their 50 tints | 4.84 / 5.21 / 7.07 | pass |

## Manual user testing

**Tester:** Almas Zh., KBTU student from another group (a friend), not involved in the project.
**Date and device:** 4 December 2026, 18:15 (UTC+5), on my laptop, deployed site `https://nurislam.free.nf`.
**Tasks:** open the site, read the first screen, scroll through education, subjects, achievements and projects, switch languages.

**Feedback (summarized faithfully):**

- *Strong first impression above the fold:* the badge (Almaty, Kazakhstan · Open to SWE Internships), the name, the "Codeforces Master & ICPC Northern Eurasia Finalist" tagline and the row of buttons (GitHub, Codeforces (Master · 2179), LinkedIn, Get in Touch) tell a recruiter who I am and what I am looking for without scrolling.
- *Scannable hierarchy and real proof:* the education timeline, the subjects grid, the achievement cards (max 2179, ICPC 36th place, IZhO, Eurasian Team Olympiad) and the project descriptions with specific contributions (`app.py` atomic purchase transaction, session expiry, lockout) "read like a crisp, authentic engineering portfolio rather than generic filler".
- **Problem:** "When changing the language, some words are not translated. For example, in the Russian site there are still words like 'Subjects', 'Achievements' and etc."

**Result and investigation:** T-32 FAIL. A screenshot from the same laptop confirmed it (`evidence/hosted_desktop_ru_before_fix.png`): the navigation labels *Subjects, Achievements, Plans* and the old tagline ("финалист ICPC") come from the **old `js/i18n.js`** of the first upload, running together with the **new `index.html`**. The files on the server were correct: in an incognito window and on other devices the Russian version was complete (T-33, `evidence/hosted_desktop_ru.png`). The laptop's browser had **cached the old script**. Any returning visitor could have hit the same problem, so the script and stylesheet links now carry a version parameter (`js/i18n.js?v=1.0`); the parameter changes with each release, which forces browsers to load the new files (D-9).

**Other hosted checks by me on 4 December 2026:** desktop English (T-35), desktop Russian in incognito (T-33), Android phone (T-34); after the redesign was uploaded the same checks were repeated on the final design (T-39 desktop English, T-40 phone, T-41 Russian). The screenshots in `evidence/hosted_*.png` are of the final design.

## Defects and corrections

| # | Defect | Found by | Fix | Commit | Re-test |
| --- | --- | --- | --- | --- | --- |
| D-1 | No grader markers (`data-testid`, `data-section`); plans and activities merged in "About"; privacy only in footer | reading the submission guide (ai/exchange-09) and T-23 | Markers added, page split into the 8 required sections, separate privacy section | `26c85c6` | T-24 PASS |
| D-2 | Russian title of "AI-Powered Software Engineering" left in English | automated test T-02 | Translated | `26c85c6` | T-03 PASS |
| D-3 | Russian navigation overflowed at 768 px (introduced while restructuring, caught before commit) | automated test T-11 | Inline nav from 1024 px, menu below | `26c85c6` | T-12 PASS |
| D-4 | `mailto:` link broken for long Kazakh/Russian messages: `slice(0, 1900)` cut a `%XX` escape in half (171 / 215 tested lengths) | code review by Claude Code (R-04) and T-15 | `buildMailtoUrl()` shortens the text before encoding | `1b9ef8b` | T-16 PASS |
| D-5 | Low text contrast: email label 2.56:1, success message 3.77:1 | contrast calculation T-21 | slate-500 and emerald-700 | `26c85c6`, `1b9ef8b` | T-22 PASS |
| D-6 | `aria-label`s only in English ("Toggle navigation menu", "Language selector") | code review (R-03) | `data-i18n-aria-label` + translations in 4 languages | `26c85c6` | T-01..T-04 |
| D-7 | No favicon: every visit requested a missing `/favicon.ico` on the host | code review | `favicon.svg` + `<link rel="icon">` | `26c85c6` | T-27 PASS |
| D-8 | Escape did not close the mobile menu (iteration 2) | Gemini review (ai/exchange-07) | `keydown` handler, focus returns to button | `4048493` | T-13 PASS |
| D-9 | Returning visitors could run a cached old `js/i18n.js` with the new `index.html`, so RU/KK navigation showed English labels and the old tagline | **peer tester** (T-32), cause found by testing in incognito and on other devices | `?v=1.0` version parameters on CSS/JS links | `e84cc11` | T-33 PASS |
| D-10 | Email link only 20 px tall on phones (below the 24 px WCAG 2.2 target size) | new automated check A-17 during the redesign | `inline-flex min-h-10` | `319c7a6` | T-38 PASS |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** InfinityFree serves `https://nurislam.free.nf`; every external asset (Tailwind CDN, Google Fonts) and every link is `https://` (T-09, T-26). The only `http://` string in `src/` is the SVG XML namespace `http://www.w3.org/2000/svg` inside `favicon.svg`, which is an identifier and is never requested.
- **Input validation:** the contact form trims all three fields, rejects empty ones with a localized message (T-14), limits length with `maxlength` (100 / 140 / 1500), encodes everything with `encodeURIComponent`, and keeps the URL under 2000 characters without breaking escapes (T-16). Nothing typed by a visitor is inserted into the page; all dynamic text uses `textContent`.
- **Secrets:** the site has no API keys or credentials. Search of the working tree and the full history (T-20):
  ```bash
  grep -rIn -E "\+7 ?7[0-9]{2}|705 ?172|3\.5 ?/ ?4" --exclude-dir=.git .
  git log --all -p | grep -c -E "705 ?172 ?09|3\.5 ?/ ?4\.0"
  grep -rIn -i -E "(api[_-]?key|secret|token|password)\s*[:=]\s*['\"][^'\"]{6,}" --exclude-dir=.git .
  ```
  All return no matches. Hosting and GitHub passwords are not stored anywhere in the repository, and the AI chat copies are redacted.
- **Authentication:** none, on purpose. There is no private content to protect, and a cosmetic login would add risk without value (see Exclusions in `01_requirements.md`).
- **Failure handling:** without JavaScript the English content is fully readable (T-28); if `localStorage` is blocked the site falls back to English; if the clipboard API is refused the email address is shown instead; if Tailwind's CDN fails, the semantic HTML remains readable but unstyled (accepted limitation).
- **External links:** `target="_blank"` with `rel="noopener noreferrer"` (T-09).
- **Backup:** the full source and history are on GitHub (`Nurisssss/tsis01-24B032039`); the hosted copy can be rebuilt by uploading `src/` again. The release is tagged `v1.0`.
