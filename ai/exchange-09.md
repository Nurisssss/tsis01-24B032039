---
id: 9
date: 2026-11-30
tool: Gemini (gemini.google.com web chat, shared at https://share.gemini.google/FAaBZHsKllra)
model: Hydrogen (model name shown in the Gemini app)
stage: review
---

## Prompt summary

Review against the official rules. I uploaded the TSIS #01 Submission Guide and the course template and asked Gemini to check whether everything done so far was correct and what evidence it needed.

## Exact prompt

Copied from the Gemini chat export. Redactions are marked in square brackets.

> Hello, lets forget about other things for now, demo04 and etc, what feedback you need, do you need any prove photos for assignment
>
> Btw, there is some guideline for this TSIS and some example:
>
> Check if everything we've done till now is correct and lets continue our work

Attachments: `TSIS #01 Submission Guide.pdf`, `tsis01-template (1).zip`.

## Complete response

Copied unchanged from the Gemini chat export (source-file chips such as "Lesson 14 ... .pdf" are part of Gemini's answer). Only private data was replaced by the marks in square brackets.

``````text
Thank you for uploading TSIS #01 Submission Guide.pdf and tsis01-template (1).zip—checking this now is a massive save! The submission guide reveals strict automated browser grading hooks (data-testid, data-section) and an exact repository/CSV/JSON template structure that we must align with so your repo passes the automated grader cleanly.

TSIS #01 Submission Guide.pdf

Here is an audit of what is already right, what needs to be adjusted to match the official template, and the exact screenshots/feedback we need from you.

1. Audit: What We Did Right vs. What Must Be Aligned

-   What is already solid:

    -   Your live site [https://nurislam.free.nf](https://nurislam.free.nf) is up over HTTPS.

    -   All 4 languages (EN, ҚАЗ, РУС, TR), semantic HTML, responsive layout, privacy exclusions (no phone/GPA), and core content (KBTU, Qyzylorda BIL, subjects, projects, achievements) are already written and working.

-   Critical Adjustments Required by the Submission Guide:

    1.  Repository Name (tsis01-<StudentID>): The guide requires a public repo named tsis01-<StudentID> (created from the course template or matching its exact case-sensitive folder tree). You can either rename nurislam-portfolio on GitHub (Settings -> Repository name) to tsis01-<YourStudentID> or push to a new repo with that exact name.

TSIS #01 Submission Guide.pdf

2.  Automated Browser Test Markers in src/index.html: The grading script opens your live site in a real browser and specifically looks for:

    -   data-testid="lang-kk", data-testid="lang-ru", data-testid="lang-en" on your language buttons (and data-testid="menu" on your mobile menu toggle button). Right now we used data-lang-btn="kk", so we will add data-testid="lang-kk" etc. alongside it!

    -   data-section="..." on your content blocks using the exact 8 required names: intro, education, subjects, activities, projects, plans, contact, privacy. Right now plans and activities are merged into #about, and privacy is inside <footer> without data-section="privacy". Splitting those cleanly with data-section attributes guarantees 100% pass on the automated script.

TSIS #01 Submission Guide.pdf

3.  Exact Template Files & Folders:

    -   Root files: README.md, AGENTS.md, LICENSES.md, submission.json.

TSIS #01 Submission Guide.pdf+ 1

-   docs/ exact names: 01_requirements.md, 02_content_privacy.md, 03_design.md, 04_testing.md, 05_ai_review.md, 06_deployment.md, 07_reflection.md, 08_checkpoints.md, requirements.csv, tests.csv, plus diagrams/ (.mmd files + wireframes) and evidence/ (screenshots + initial prompt + first output).

TSIS #01 Submission Guide.pdf+ 1

-   ai/ folder: exchange-01.md through exchange-06.md with the exact YAML/Markdown headers specified in the guide.

TSIS #01 Submission Guide.pdf+ 1

-   submission/ folder: 01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx.

TSIS #01 Submission Guide.pdf+ 1

2. What Feedback & Proof Photos We Need From You

To keep everything 100% honest (as required by the Integrity rules—"Report only real tests, real AI exchanges and real checkpoints"), please share these items when ready:

TSIS #01 Submission Guide.pdf

1.  Your Student ID & Group (for tsis01-<StudentID> and submission.json — note: your Student ID goes into the repo name and submission.json, not on the public website itself).

Lesson 14 - Software Engineering - TSIS 01.pdf+ 1

2.  Real Peer Testing Feedback (1 Classmate):

    -   Ask one classmate/friend to open [https://nurislam.free.nf](https://nurislam.free.nf) on their phone or laptop, test switching between EN, ҚАЗ, and РУС, click through the sections/links, and tell you what worked or if they noticed any minor UI/text issue.

    -   Send me a 2–3 sentence summary of what they tested and what they said (we will log this honestly in docs/04_testing.md and docs/tests.csv).

TSIS #01 Submission Guide.pdf

3.  Proof Screenshots to Save in docs/evidence/ (and share here if you want me to verify them):

    -   t01.png / live_desktop_en.png: Live site [https://nurislam.free.nf](https://nurislam.free.nf) open in browser (showing HTTPS URL bar) in English.

TSIS #01 Submission Guide.pdf

-   live_kz_ru.png: Live site switched to Kazakh (ҚАЗ) and/or Russian (РУС).

TSIS #01 Submission Guide.pdf

-   live_mobile.png: Live site on a mobile screen (375px width or real phone screenshot) showing clean layout and mobile menu.

TSIS #01 Submission Guide.pdf

-   peer_test.png: Screenshot or quick photo/message proof of your classmate testing the live URL.

TSIS #01 Submission Guide.pdf

-   (Note: We already have your InfinityFree screenshot from earlier—crop out the password box if you reuse it, or take a clean screenshot of the active domain dashboard without any password visible.)

image_d5e7ba.png+ 1

Next Step: Align src/index.html First

While you grab that peer feedback and screenshots, let's immediately update src/index.html so it has every single data-testid and data-section marker required by the automated browser grader (lang-kk, lang-ru, lang-en, menu, and all 8 data-section blocks: intro, education, subjects, activities, projects, plans, contact, privacy).

TSIS #01 Submission Guide.pdf

Would you like me to send the updated src/index.html right now so you can upload it to InfinityFree htdocs and take your screenshots on the final marker-compliant version?
``````

## Output used

- The gap list: repository name `tsis01-<StudentID>`, exact file names from the template, `data-testid` and `data-section` markers, separate plans/activities/privacy sections, `ai/exchange-NN.md` files, `submission/` folder.
- The honesty point: report only real peer tests, real exchanges and real checkpoints.

## Problems found

- The audit was correct but stopped at a list; it did not notice that its own earlier test table claimed results that were never run, or that the mailto fix it suggested was broken.
- It suggested a screenshot of the InfinityFree dashboard, which must not show account details.

## Changes made

- The repository was renamed to `tsis01-24B032039`.
- The actual alignment work was done in the next exchanges with Claude Code (exchange 10).

## Verification sources

- TSIS #01 Submission Guide (repository structure, file formats, website rules for automated checks, integrity rules).
- The `tsis01-template` folder structure.
