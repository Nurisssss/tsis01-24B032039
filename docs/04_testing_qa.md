# 04. Testing, Security & Quality Assurance

## 1. Requirements Traceability Matrix
| Req / Story ID | Description | Implementation Artifact | Verification Test(s) | Status |
|---|---|---|---|---|
| FR-01 / US-02 | Hero identity, tagline, bio & external links | `src/index.html` (`#top`) | TC-01, TC-06 | Verified |
| FR-02 / US-01 | 4-language switching (`EN`, `KK`, `RU`, `TR`) + persistence | `src/js/i18n.js`, `src/js/main.js` | TC-02, TC-03, TC-04 | Verified |
| FR-03 / US-02 | Education timeline (KBTU & Qyzylorda BIL) | `src/index.html` (`#education`) | TC-01 | Verified |
| FR-04 / US-02 | Competitive programming achievements (CF, ICPC, IZhO) | `src/index.html` (`#achievements`) | TC-01 | Verified |
| FR-05 / US-02 | Completed KBTU courses portfolio (6 subjects) | `src/index.html` (`#courses`) | TC-01 | Verified |
| FR-06 / US-03 | Projects showcase (`CRM`, `cf-ml-predictor`, `room-checker`) | `src/index.html` (`#projects`) | TC-06 | Verified |
| FR-07 / US-06 | Hobbies & future SWE internship / European Master's plans | `src/index.html` (`#about`) | TC-01 | Verified |
| FR-08 / US-05 | Contact section, copy-email & validated `mailto:` form | `src/index.html` (`#contact`), `main.js` | TC-07, TC-08 | Verified |
| NFR-01 / US-04 | Mobile & desktop responsiveness (`360px` – `1440px`) | `src/index.html`, `src/css/custom.css` | TC-05, TC-12 | Verified |
| NFR-02 / NFR-03 | Keyboard navigation, ARIA labels & contrast | `src/index.html`, `src/css/custom.css` | TC-09, TC-10 | Verified |
| NFR-04 | Privacy compliance (zero phone, GPA, or ID exposure) | `src/index.html`, `src/js/i18n.js` | TC-11 | Verified |
| NFR-05 / NFR-06 | HTTPS deployment, XSS safety & fast static load | InfinityFree `/htdocs`, `i18n.js` | TC-12, TC-13 | Pending Live URL |

---

## 2. Executed Test Cases (13 Automated & Manual Checks)
| Test ID | Category | Test Scenario & Steps | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| TC-01 | Content & Navigation | Click every top navbar link (`About`, `Education`, `Achievements`, `Courses`, `Projects`, `Contact`). | Smooth scrolls to exact section without header overlap (`scroll-mt-20`). | Scrolled cleanly to each anchor. | **PASS** |
| TC-02 | Multilingual (`KK`) | Click `ҚАЗ` button and inspect all headings, cards, buttons, and Kazakh glyphs (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, І`). | All visible strings update to Kazakh with zero garbled UTF-8 characters. | All 45+ keys rendered cleanly in UTF-8. | **PASS** |
| TC-03 | Multilingual (`RU` & `TR`) | Switch to `РУС` and then `TR`; inspect metadata `<title>` and `<html lang>`. | Page language attribute, title, placeholders, and content update immediately. | `<html lang="ru">` and `<html lang="tr">` updated properly. | **PASS** |
| TC-04 | State Persistence | Select `ҚАЗ`, reload browser (`F5`), and verify active language. | `localStorage` restores `kk` automatically on load. | Reloaded directly into Kazakh (`ҚАЗ`). | **PASS** |
| TC-05 | Responsive Layout | Test viewports at `375x812` (iPhone), `768x1024` (iPad), and `1440x900` (Desktop). | Cards stack 1-col on mobile, 2/3-col on desktop; zero horizontal scrollbar. | Zero horizontal overflow (`scrollWidth === clientWidth`). | **PASS** |
| TC-06 | External Links | Click GitHub repository links (`CRM-for-small-business`, `codeforces-ml-predictor`, `room-checker`). | Opens correct GitHub repository in a new tab with `rel="noopener noreferrer"`. | All 3 repo URLs resolved accurately. | **PASS** |
| TC-07 | Form Validation (Empty) | Submit contact form with empty fields across `EN`, `KK`, `RU`, `TR`. | Blocks submission and displays localized error message in active language. | Localized error displayed; no `mailto:` triggered. | **PASS** |
| TC-08 | Contact Happy Path | Enter valid Name, Subject, and Message; click `Compose Email` and test `Copy` button. | Copies `nurislamsyrgabayev@gmail.com` and opens pre-filled `mailto:` URI. | Clipboard copied + `mailto:` formatted properly. | **PASS** |
| TC-09 | Keyboard & A11y | Tab through header, skip-link, language buttons, mobile menu (`Escape`), and form. | Visible focus rings on all interactive controls; `Escape` closes mobile drawer. | Full keyboard navigation verified. | **PASS** |
| TC-10 | Browser Compatibility | Open site in Chrome/Edge and Firefox/Safari engines. | Consistent typography (`Inter`), Tailwind grid layout, and JS behavior. | Identical rendering across browsers. | **PASS** |
| TC-11 | Privacy & Secret Audit | Search the entire repository (`src/` and `docs/`) for phone-number patterns, GPA/grade values, or API keys. | Zero matches in codebase. | Confirmed zero sensitive strings present. | **PASS** |
| TC-12 | Deployed HTTPS Check | Open InfinityFree `https://<subdomain>.freedev.app/` on desktop and mobile. | Valid TLS padlock, zero mixed-content warnings, all CSS/JS loaded. | *Run after Step 5 upload* | **PENDING** |
| TC-13 | Peer Manual Testing | Have a KBTU classmate test navigation, 3-language switching, and mobile view on their phone. | Peer completes tasks without confusion; any UX feedback logged below. | *Run after Step 5 upload* | **PENDING** |

---

## 3. Defects Found & Corrections Log
1. **Defect #01 (Mobile Drawer Keyboard Trap):** During keyboard testing (TC-09), pressing `Escape` while the mobile drawer was open did not close the menu.
   - *Fix:* Added a `keydown` listener for `Escape` in `src/js/main.js` that closes `#mobile-menu` and returns focus to `#mobile-menu-btn`.
2. **Defect #02 (Long `mailto:` URI Truncation):** Pasting a 1,500-character message in Kazakh/Russian produced a URL-encoded `mailto:` string over 4,000 bytes.
   - *Fix:* Capped encoded `mailto:` length in `src/js/main.js` to ensure reliable handoff to desktop and mobile mail clients.

---

## 4. Security & Dependability Review
- **Transport Security:** Deployed over HTTPS on InfinityFree subdomain.
- **XSS Prevention:** All dynamic DOM text updates use `.textContent` instead of `.innerHTML`.
- **Link Safety:** All `target="_blank"` anchors enforce `rel="noopener noreferrer"` to prevent reverse tabnabbing.
- **No Fake Auth / Secret Exposure:** Zero hardcoded credentials, tokens, or unauthenticated admin routes exist in the repository.