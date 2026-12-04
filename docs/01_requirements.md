# Requirements baseline

The machine-readable list of all requirements, user stories and acceptance criteria is in [`requirements.csv`](requirements.csv). This page explains the context and the plan.

## Target audience

1. **Recruiters and internship hiring managers** at software companies who want a quick, trustworthy overview of skills and projects.
2. **Master's admissions committees** (Europe) and KBTU faculty who check education, subjects and academic achievements.
3. **Competitive programming peers and mentees**, and the TSIS #01 evaluators.

Visitors speak Kazakh, Russian or English (some Turkish), use both phones and laptops, and spend under a minute on a first visit.

## User goals

- Understand in a few seconds who Nurislam is (KBTU CS student, Codeforces Master, ICPC Northern Eurasia Finals).
- Check education, completed subjects and verified competition results.
- Open real code on GitHub.
- Read the site in their own language.
- Contact him without giving their data to a third-party form service.

## Scope

Single-page static website with eight sections: intro, education, subjects, activities, projects, plans, contact, privacy. Four languages (kk, ru, en required; tr bonus) with a language switcher in the header of every view, a mobile menu, a copy-email button and a `mailto:` message composer.

Functional requirements (details and priorities in the CSV):

| ID | Requirement |
| --- | --- |
| FR-01 | Intro: name, identity line, bio, profile links |
| FR-02 | Language switching kk / ru / en (+ tr) with `<html lang>`, title and persistence |
| FR-03 | Education: KBTU, major, previous high school |
| FR-04 | Six completed subjects with descriptions |
| FR-05 | Activities: competitive programming, hobbies, extracurriculars |
| FR-06 | Three GitHub projects with safe links |
| FR-07 | Future plans |
| FR-08 | Contact (email, copy, validated mailto) and privacy statement |

Non-functional requirements:

| ID | Quality | Measure |
| --- | --- | --- |
| NFR-01 | Responsiveness | 360–1440 px, no horizontal scroll in any language |
| NFR-02 | Usability | any section or language in ≤ 1 click |
| NFR-03 | Accessibility | landmarks, skip link, keyboard, translated aria-labels, WCAG AA contrast |
| NFR-04 | Privacy | no phone, grades, address, IDs, documents; only language stored |
| NFR-05 | Security / dependability | HTTPS everywhere, no secrets, `textContent`, `noopener`, readable without JS |
| NFR-06 | Performance / maintainability | own files < 150 KB, no build step, text separated in `i18n.js`, 0 console errors |

User stories (Given / When / Then criteria in the CSV): US-01 multilingual reading, US-02 education and subjects, US-03 achievements and activities, US-04 projects, US-05 mobile browsing, US-06 safe contact, US-07 future plans, US-08 keyboard use, US-09 privacy statement. 9 user stories, 13 acceptance criteria (AC-01..AC-13).

## Constraints

- Free InfinityFree hosting with a free subdomain (`nurislam.free.nf`), HTTPS. No paid hosting, domain or AI subscription.
- Static files only (HTML, CSS, JS); InfinityFree's File Manager is the deployment channel.
- Kazakh, Russian and English are mandatory and must be complete.
- Only truthful information that the owner chose to publish.
- Individual work; deadline 6 December 2026, 23:59 (UTC+5).

## Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| AI invents facts (stack, places, metrics) | high | high | Facts fixed in the content inventory (`02_content_privacy.md`) before coding; project texts derived from the real READMEs; review of every generated sentence |
| Weak or untranslated Kazakh/Russian text | medium | high | Owner reviews all languages; automated check fails if a tagged string stays identical to English |
| Kazakh letters render wrongly on the host | low | medium | UTF-8 meta, Inter font with Cyrillic extended, check on deployed site |
| InfinityFree account or DNS problems | medium | high | Static site that can be re-uploaded anywhere; source backed up in GitHub (a DNS error at signup was in fact solved by choosing another subdomain, see `ai/exchange-08.md`) |
| Personal data leaks from the CV into the repo | medium | high | Phone and GPA classified "omitted"; repository searched for them; chat text redacted before saving |
| Tailwind CDN unavailable | low | medium | Content and structure remain readable without CSS; documented limitation |

## Exclusions

- No login or protected area (a cosmetic login would earn no credit and there is no private content to protect).
- No backend, database, form service, analytics or cookies.
- No photographs, certificates or documents.
- No phone number, GPA or grades, home address, national ID.

## Backlog and iterations

| ID | Backlog item | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| BL-01 | Requirements, user stories, content inventory and privacy classification | high | 1 | done |
| BL-02 | Sitemap, wireframes, Mermaid sequence and component diagrams | high | 1 | done |
| BL-03 | First vibe-coded prototype: semantic HTML + Tailwind + `i18n.js` in en / kk / ru / tr | high | 1 | done |
| BL-04 | Scope decision on Turkish (dropped, then kept), mobile menu, contact composer | medium | 2 | done |
| BL-05 | Agentic code review, QA log, README, deployment to InfinityFree | high | 2 | done |
| BL-06 | Align with the submission guide: `data-testid` / `data-section` markers, split sections, privacy section, template file structure | high | 3 | done |
| BL-07 | Automated browser checks, defect fixes (RU translation, 768 px overflow, mailto encoding, contrast), CSV traceability | high | 3 | done |
| BL-08 | Redeploy, test the hosted site in all languages on desktop and mobile, peer test, tag `v1.0` | high | 3 | in progress |

**Iteration 1 (28–29 Nov 2026), planning, design and first prototype.** Requirements and content inventory were written first, then the design, then the code. Change during the iteration: the CRM project description was corrected from an AI-assumed Django stack to the real Python standard library + SQLite stack after the README was given to the AI.

**Iteration 2 (29–30 Nov 2026), scope and launch.** Turkish was first removed to keep scope to the three mandatory languages, then kept because it was already complete and reviewed. Review findings (Escape closes the menu, `noopener`, `textContent`) were applied and the site was deployed to `https://nurislam.free.nf`.

**Iteration 3 (4–5 Dec 2026), alignment with the submission guide.** After reading the submission guide and template, sections were split to match the required `data-section` names (plans and activities were previously merged in "About", privacy was only in the footer), grader markers were added, the repository was restructured, and automated tests found and fixed four defects (see `04_testing.md`).

What changed after each teacher supervision checkpoint is recorded in [`08_checkpoints.md`](08_checkpoints.md).
