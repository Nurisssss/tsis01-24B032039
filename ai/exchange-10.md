---
id: 10
date: 2026-12-04
tool: Claude Code (cloud session with access to the GitHub repository)
model: Claude (exact model name not recorded here)
stage: review
---
## Prompt summary

Agentic review of the whole repository. I attached the lesson slides, the Submission Guide, the template ZIP and the exported Gemini chat, and asked Claude Code to check the repository against the guide and template, correct it step by step in about 10 commits, fill every document, and ask me before committing and pushing. Claude Code read every file, ran the website in a real browser (Playwright/Chromium), and answered with a gap list, a commit plan, the defects its first test run found, and questions only I can answer.

## Exact prompt

Typed in the Claude Code session. The four attachments were uploaded files: `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`, `TSIS_01_Submission_Guide.pdf`, `tsis01-template.zip`, `Gemini_chat.docx`.

> Hello, everything you see in the tsis01-24B02039 repositoory in github is this TSIS's current progress. But the thing is, it needs to be corrected(check the tsis sumbission guide and template). I want you to correct those things, commit and push the changes step by step(around 10 commits) to my repository. But, dont forget to ask before committing and pushing to github. For ai exchange at the start I used Gemini(i will send you all text from chat). Fill every reflection and things like that, we have full ai permission, if there is something you need to know ask me

## Complete response

Before answering, Claude Code read the guide, the template, all repository files and the chat export, restructured `src/index.html` and `src/js/i18n.js` in the working copy (not committed), wrote a Playwright test script and ran it. Tool calls and their outputs are summarized in "Output used"; the text answer was:

``````text
Commit 1 is ready locally. Before I commit anything, I need your go-ahead and some facts only you know.

## What's wrong with the repo now (compared with the guide and template)

- Wrong file names. Several docs don't match the template (02_content_ethics.md, 03_design_uml.md, 04_testing_qa.md, 05_ai_workflow.md). These are missing entirely: 06/07/08, requirements.csv, tests.csv, diagrams/, evidence/, ai/exchange-*.md, LICENSES.md, submission.json and submission/.
- The site is missing the markers the grading script looks for. There is no data-testid="lang-kk/ru/en", no data-testid="menu" and no data-section blocks. "plans" and "activities" were merged into one section, and the privacy text was only in the footer.
- The README links to the wrong repo (personal-website).

## Proposed commits (I'll ask before each one)

1. Website: grader markers and accessibility (ready now)
2. Website: fix a mailto bug and content accuracy (questions below)
3. Rename docs to the template names; add LICENSES.md, submission.json; rewrite README and AGENTS
4. Requirements and requirements.csv
5. Content/privacy, design, and diagrams/ sources
6. ai/exchange-01…08 from the Gemini chat, plus the initial prompt and first output in evidence/
7. Automated test script, tests.csv, 04_testing.md, screenshots
8. 05_ai_review.md (agentic review table) and an exchange for this Claude session
9. 06_deployment, 07_reflection, 08_checkpoints
10. submission/ files: 02_Source.txt, 04_Demo.txt, and the generated 01_Report.pdf, 03_AI_Evidence.pdf, 05_presentation.pptx

After that, you re-upload the site and we tag v1.0.

What's in commit 1:
- The page is now split into the 8 required sections: intro, education, subjects, activities, projects, plans, contact, privacy.
- Added all the data-testid markers and translated ARIA labels.
- Added a favicon, which stops a 404 error on /favicon.ico.
- Fixed the low-contrast email label.

My browser test script (Playwright) found three real defects, now fixed:
- The Russian course title "AI-Powered Software Engineering" was never translated.
- At 768px the Russian navigation overflowed sideways.
- The email label failed the WCAG AA contrast check.

22 of 23 checks pass. The one failure is the mailto bug, which commit 2 fixes. Note that the live site is blocked from this sandbox, so I can only test locally.

Privacy: your Gemini chat contains your phone number, your GPA, and the CRM demo logins. I'll redact all of them in the exchange files.

## Questions

1. May I commit and push commit 1? Should I push to main (what you'll tag and submit) or to the branch claude/zealous-carson-oykr08?
2. Your group, for submission.json.
3. Gemini details:
   - Which model name did it show (for example "Gemini 3 Pro")?
   - Do you have a share link for the chat? I'd use it as vibe_project_url.
   - Were the chat days Sat 28, Sun 29 and Mon 30 Nov 2026?
4. Peer test: has a classmate tested the site? If yes, tell me their first name (or "a classmate"), the device, and what they said. If not, please do it after you re-upload. I won't invent one.
5. Teacher checkpoints: did any of the 5 happen? If so, when, and what feedback did you get? If none happened, I'll say so honestly.
6. Content accuracy (for commit 2):
   - The tagline says "ICPC Finalist". Can I change it to "ICPC Northern Eurasia Finalist"? Otherwise it reads like the World Finals.
   - The hobby lines "campus matches" and "friendly campus tournaments" were invented by Gemini. Can I make them neutral?
   - What is room-checker built with? Gemini guessed "Python · Web".
   - Can I label CRM as a team project and say which part was yours (app.py security and transactions)?
   - Are Angular/Django and "40 penalty minutes from World Finals" from your CV and true?
7. Old test claims: did you actually run any of these yourself: the Firefox/Safari test (TC-10), keyboard testing, the 1,500-character mailto test? If not, I'll report only the tests I really ran.
8. Submission files: are you OK with me generating 01_Report.pdf, 03_AI_Evidence.pdf and 05_presentation.pptx from the docs?
``````

## Output used

- **Gap list** against the guide and template: renamed docs, missing files and folders, missing grader markers, wrong README link. All fixed in commits `26c85c6` (website), `689840b` (template structure), `0154c60`, `5dd936f`, `c0ba1f9`, `8a52ee9` and later ones.
- **Website restructuring** (commit `26c85c6`): 8 `data-section` blocks, `data-testid` markers, separate privacy section, translated `aria-label`s, favicon, contrast fix, Russian translation fix, navigation breakpoint 1024 px.
- **The test script** `tests/site-check.mjs`, extended in exchange 11.
- **The privacy warning** about the chat export, which led to redacting the phone number, GPA, demo logins and teammates' names in `ai/` and `docs/evidence/`.
- Review decisions R-01, R-02, R-03, R-05, R-07, R-10, R-11 in `docs/05_ai_review.md`.

## Problems found

- Claude Code first planned to push to its own working branch; I wanted the work on `main`, so I had to say so explicitly.
- The first commit was signed automatically with the cloud session's key, which is not on my GitHub account, so GitHub showed it as "Unverified". At my request, signing was turned off for this repository and the commit was replaced by an unsigned one (same content) with a force-push.
- The first push failed with HTTP 403 because the Claude GitHub connection was not set up for the repository; I reconnected GitHub and the push worked.
- The live site could not be opened from the cloud sandbox (network policy), so the deployed-site check has to be run by me.
- One defect in its list (768 px overflow) was introduced by its own restructuring and caught by its own test before committing; it said so when re-checking against the old version.

## Changes made

- Accepted the commit plan; pushes go to `main` under my name, at least 5 minutes apart; anything containing personal information is shown to me before committing.
- The questions about personal data and content (group, Gemini details, peer test, checkpoints, wording of claims) are answered by me before the commits that need them; nothing is filled in on my behalf.

## Verification sources

- TSIS #01 Submission Guide (structure, file formats, website rules for automated checks).
- `tsis01-template` folder.
- Test output `docs/evidence/site-check-before-807e12b.txt` (22 / 33 on the old version) and `docs/evidence/site-check-local-2026-12-04.txt` (33 / 33).
- GitHub commit verification status read through the GitHub API (`verification.reason`: `unknown_key` before, `unsigned` after).
