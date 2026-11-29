# 01. Requirements Baseline & Agile Plan

## 1. Project Context & Scope
- **Project:** Personal Academic & Software Engineering Portfolio Website
- **Owner:** Nurislam Syrgabayev (KBTU, BSc Computer Science / IT)
- **Target Audience:**
  1. Software engineering recruiters & internship hiring managers at global tech companies.
  2. European Master's program admissions committees and academic faculty.
  3. Competitive programming peers, mentees, and KBTU course evaluators.
- **User Goals:** Quickly verify Nurislam's academic background, competitive programming achievements (ICPC, Codeforces, Olympiads), software engineering projects, technical skills, and contact channels in their preferred language.
- **Constraints:**
  - Must deploy cleanly on **InfinityFree** free static hosting (`htdocs/`) over HTTPS with zero paid domains or servers.
  - Must support **Kazakh (`kk`), Russian (`ru`), English (`en`)**, plus bonus **Turkish (`tr`)**.
  - Must be 100% original, truthful, and privacy-compliant.
- **Exclusions (Out of Scope):**
  - Cosmetic login/authentication pages without real backend security.
  - Server-side database or paid API integrations.
  - Sensitive private data (phone number, GPA, national ID, home address).
- **Key Risks & Mitigations:**
  - *Risk 1 (Encoding/Font issues in Kazakh/Russian):* Enforce `<meta charset="UTF-8">` and Google Fonts (`Inter`) supporting full Cyrillic & Kazakh extended glyphs.
  - *Risk 2 (InfinityFree hosting limits):* Use pure static HTML/CSS/JS with local/CDN assets so there are zero server-side runtime failures.
  - *Risk 3 (Inaccurate AI-generated text):* Lock all factual copy in a reviewed content inventory (`docs/02_content_ethics.md`) before code generation.

---

## 2. Functional Requirements (FR)
- **FR-01 (Hero & Professional Identity):** The Home section shall display the owner's full name, tagline (*"CS Student at KBTU | Codeforces Master & ICPC Finalist | Algorithms & Software Engineering"*), short bio, and quick links to GitHub, Codeforces, and LinkedIn.
- **FR-02 (Four-Language Switching):** The header navigation shall provide an accessible language switcher (`EN | ҚАЗ | РУС | TR`) on every view that updates all visible UI labels, content sections, form messages, and `<html lang="...">` attributes without losing scroll context.
- **FR-03 (Education Timeline):** The website shall present a chronological education section covering Kazakh-British Technical University (KBTU, BSc CS/IT, 2024–Present) and Qyzylorda Bilim-Innovation Lyceum.
- **FR-04 (Competitive Programming & Achievements):** The website shall showcase verified competitive programming milestones (Codeforces Master max rating 2179, ICPC Northern Eurasia Finals 2024 & 2025 diplomas, IZhO Silver/Bronze, Eurasian Team Olympiad Gold/Silver, VKOSHP).
- **FR-05 (Completed Subjects Portfolio):** The website shall display selected KBTU courses (*AI-Powered Software Engineering, Introduction to Machine Learning, Linear Algebra, Calculus 1 & 2, Statistics, Discrete Structures*) with concise descriptions of acquired competencies.
- **FR-06 (Software Projects Showcase):** The website shall present featured GitHub repositories (`CRM-for-small-business`, `codeforces-ml-predictor`, `room-checker`) with descriptions, tech stacks, and direct repository links.
- **FR-07 (Hobbies, Extracurriculars & Future Plans):** The website shall present personal interests (*Mentorship, Football, Table Tennis*) and future academic/career goals (international SWE internships and pursuing a Master's degree in Europe).
- **FR-08 (Contact & Privacy Notice):** The website shall provide safe contact options (public email `nurislamsyrgabayev@gmail.com`, social links, and a client-side validated mailto/message composer) alongside a clear privacy statement.

---

## 3. Non-Functional Requirements (NFR)
- **NFR-01 (Responsiveness):** Layout shall adapt smoothly across mobile (`360px`), tablet (`768px`), and desktop (`1280px+`) viewports with zero horizontal overflow.
- **NFR-02 (Usability):** Visitors shall be able to reach any section or switch languages within 1 click from the sticky navigation bar (or mobile drawer).
- **NFR-03 (Accessibility):** All pages shall use semantic HTML5 landmarks, keyboard-focusable controls, `aria-label` attributes, descriptive `alt` text, and WCAG 2.1 AA color contrast ($\ge 4.5:1$).
- **NFR-04 (Privacy & Ethics):** Zero private identifiers (phone number, GPA, physical address) shall exist in the DOM, source code, or git history.
- **NFR-05 (Security & Dependability):** Site shall enforce HTTPS on InfinityFree, validate/sanitize any contact form inputs against XSS, include `rel="noopener noreferrer"` on external links, and degrade gracefully if JS fails.
- **NFR-06 (Performance & Maintainability):** Total initial page weight (excluding external fonts) shall stay under `300 KB`, load in under `2 seconds`, and separate translations (`i18n.js`) from structure (`index.html`).

---

## 4. User Stories & Acceptance Criteria
- **US-01 (Multilingual Reading):** As an international recruiter or Kazakh-speaking visitor, I want to switch the site between English, Kazakh, Russian, and Turkish so I can read all details in my preferred language.
  - **AC-01:** *Given* the user is on any section of the site, *When* they select `ҚАЗ`, `РУС`, `EN`, or `TR` in the navbar, *Then* all navigation items, headings, descriptions, and metadata update immediately in that language, `<html lang>` updates accordingly, and the selection persists across page reloads via `localStorage`.
- **US-02 (Academic & Olympiad Verification):** As a European Master's admissions reviewer, I want to view Nurislam's KBTU degree, high school background, completed courses, and international olympiad records so I can evaluate his academic rigor.
  - **AC-02:** *Given* a visitor navigates to Education & Achievements, *When* they inspect the entries, *Then* KBTU, Qyzylorda Bilim-Innovation Lyceum, the 6 core subjects, and verified ICPC/IZhO/Codeforces records are displayed clearly with zero private GPA or ID exposure.
- **US-03 (Project Inspection):** As a technical hiring manager, I want to inspect Nurislam's software engineering projects and tech stacks with direct GitHub links so I can review his code.
  - **AC-03:** *Given* a visitor scrolls to the Projects section, *When* they view the project cards, *Then* `CRM-for-small-business`, `codeforces-ml-predictor`, and `room-checker` display accurate descriptions, technology tags, and working HTTPS links to `github.com/Nurisssss/...` opening safely in a new tab.
- **US-04 (Mobile Navigation):** As a mobile user on a `375px` screen, I want a collapsible mobile menu and stacked layout so I can browse comfortably without zooming or horizontal scrolling.
  - **AC-04:** *Given* the viewport width is `< 768px`, *When* the user taps the mobile menu button, *Then* navigation links and language options open cleanly, remain keyboard/touch accessible, and cause zero horizontal scroll.
- **US-05 (Safe Contact):** As a collaborator or recruiter, I want to copy Nurislam's public email or compose a validated message without exposing unnecessary personal data.
  - **AC-05:** *Given* a visitor is in the Contact section, *When* they submit the message form with empty or invalid fields, *Then* localized validation feedback appears in the active language; *When* valid inputs are submitted, *Then* a pre-filled `mailto:` action triggers safely without backend data leakage.
- **US-06 (Future Plans & Holistic Profile):** As a mentor or peer, I want to learn about Nurislam's extracurriculars and future goals so I understand his direction beyond coursework.
  - **AC-06:** *Given* a visitor opens the About/Future section, *When* they read the content, *Then* his mentorship, football, and table tennis interests along with his SWE internship and European Master's plans are clearly presented in all 4 languages.

---

## 5. Prioritized Agile Backlog & Iterations
| ID | Backlog Item | Priority | Iteration | Status |
|---|---|---|---|---|
| BL-01 | Define requirements, user stories, and privacy/ethics baseline | High | Iteration 1 | Done |
| BL-02 | Create sitemap, wireframes, and Mermaid UML diagrams | High | Iteration 1 | Planned |
| BL-03 | Generate semantic HTML5 + Tailwind layout (`EN` baseline) | High | Iteration 2 | Planned |
| BL-04 | Implement 4-language `i18n.js` engine (`EN`, `KK`, `RU`, `TR`) | High | Iteration 2 | Planned |
| BL-05 | Add responsive mobile menu, subtle animations, and contact form validation | Medium | Iteration 2 | Planned |
| BL-06 | Execute 12+ QA tests, agentic code review, and InfinityFree HTTPS launch | High | Iteration 3 | Planned |