---
id: 11
date: 2026-12-04
tool: Claude Code (cloud session with access to the GitHub repository)
model: Claude (exact model name not recorded here)
stage: debugging
---
## Prompt summary

After the review (exchange 10) I let Claude Code continue on its own for everything that does not need my personal information, with pushes at least 5 minutes apart. In this part it debugged the contact form, extended the browser test script into a full test suite, ran it against the old and the new version, and produced the testing evidence.

## Exact prompt

> ok, look, if there is some file that needs to be filled(like my personal information or something, ask me before committing). For other things you can push them without my permission for this session only. Have at least 5 mins of difference between github push's

(followed later by "i connected github accound, try pushing now".)

## Complete response

Claude Code worked mostly through tool calls (shell commands, file edits, browser runs). Its text messages and the decisive tool outputs, in order:

``````text
Understood. I'll push the non-personal work to claude/zealous-carson-oykr08 with at least 5 minutes between pushes. I'll ask before committing anything that needs your personal details (group, peer test, checkpoints, Gemini model, and so on).

[after I asked for main and for my own GitHub identity, and after GitHub access was fixed]

The first commit is on GitHub (807e12b..2c6ff63 on main). I'll start a background job that pushes each queued local commit in order, waiting at least 5½ minutes between pushes, while I keep working.

--- debugging the mailto composer ---

Next, the mailto bug fix. It needs no personal info, so it gets its own commit. The old code cut the already-encoded URL at 1,900 characters, which can split a %D0%B0 escape and break Cyrillic messages. The new buildMailtoUrl shortens the message *before* encoding.

$ node tests/site-check.mjs
...
23/23 checks passed

All 23 checks pass. I also raised the success message's colour from emerald-600 (about 3.8:1, below AA) to emerald-700.

$ node -e '<old algorithm: encodeURIComponent(...) then .slice(0,1900), for Cyrillic messages of length 1..1500 step 7>'
old slice(0,1900): 171/215 message lengths produced an undecodable mailto URL

Confirmed. With the old code, 171 of 215 tested Kazakh/Russian message lengths produced a broken mailto link.

--- extending the tests ---

Next, the testing commit. First I'll extend the script with content checks for each acceptance criterion, a visible-focus check, a page-weight check and a no-JavaScript check.
...
32/32 checks passed

32/32 pass. The page-weight figure (46 KB) looks too low, though: the files on disk add up to about 75 KB. My response-body counting is racy, so I'll switch to the browser's own Resource Timing data.
PASS  A-16  Own files (HTML, CSS, JS, icon) under 150 KB  -- 73 KB

Let me also record a "before" run against the original site (commit 807e12b), so the defects the tests found are documented:
FAIL  A-02  All 8 data-section blocks present  -- missing intro,...
page.click: Timeout 30000ms exceeded.  waiting for locator('[data-testid="lang-kk"]')

The script crashed on the old site because the markers didn't exist (the course grader would hit the same wall). I'll make it fall back gracefully and report a missing marker as a failure instead of crashing.

$ node tests/site-check.mjs   (old version)
FAIL  A-02 ...  FAIL  A-03-ru ... same as EN: courses.c1Title
FAIL  A-13 ... no mailto produced   FAIL  A-00 ... missing lang-kk,lang-ru,lang-en,lang-tr,menu
22/33 checks passed

Useful "before" evidence: 11 checks fail on the original site, mostly because the grader markers were missing, plus the untranslated Russian title and the mailto bug. One honest correction: the 768px overflow does not appear on the original. I introduced it myself with the new, longer Russian nav labels and fixed it before committing. The docs will say so.

$ node tests/site-check.mjs   (current version)
33/33 checks passed
``````

## Output used

- `buildMailtoUrl()` in `src/js/main.js` (commit `1b9ef8b`): shortens the message by Unicode code points with a binary search until the encoded URL fits in 1900 characters, then adds "…". Exposed as `window.PortfolioContact.buildMailtoUrl` so the test can call it directly.
- Contrast fix emerald-600 → emerald-700 for status messages (same commit).
- `tests/site-check.mjs` with 33 checks, the before/after outputs and the screenshots in `docs/evidence/` (commit `8a52ee9`).
- The rows T-01..T-31 of `docs/tests.csv`, including the five failures with their fixes.

## Problems found

- The original "accepted" fix from Gemini (exchange 7) looked correct at a glance but broke most long Cyrillic messages; nobody had tested it with non-Latin text.
- Claude Code's first page-weight measurement was wrong (46 KB instead of 73 KB) because it summed response bodies asynchronously; it noticed the mismatch with the file sizes on disk and fixed the measurement before using the number.
- Its first version of the test script crashed on a page without the markers instead of reporting failures.
- Local runs cannot load `cdn.tailwindcss.com` (blocked in the sandbox), so a locally built Tailwind CSS with the same classes was injected for those runs. The deployed site must still be tested with the real CDN (`node tests/site-check.mjs https://nurislam.free.nf/`).
- Only Chromium is available in the sandbox; Firefox and Safari are not covered by the automated runs.

## Changes made

- Kept the fix and the tests after reading the diff and re-running the suite myself.
- Documented the 768 px overflow honestly as a defect introduced and caught during restructuring, not as a defect of the old version.

## Verification sources

- `docs/evidence/site-check-before-807e12b.txt` and `docs/evidence/site-check-local-2026-12-04.txt`.
- RFC 6068 (`mailto:` URI scheme) and the behaviour of `decodeURIComponent` on a cut `%XX` escape (throws `URIError`).
- File sizes on disk (`du -cb src/...` = 75 087 bytes) versus the measured 73 KB.
- WCAG 2.1 contrast formula for the colour changes.
