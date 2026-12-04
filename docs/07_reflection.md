# Reflection (400-600 words)

## From first prompt to launch

My first prompt to Gemini on 28 November did not ask for code. I asked it to understand the task, plan the steps and ask me what personal information it needed. That order paid off: by the time Gemini generated the website, the requirements, the content inventory and the design already existed, so the first output was usable after only two changes (my real Codeforces and LinkedIn links).

The biggest changes came from checking the AI's work against real sources. Gemini described my CRM project as a Django app before it had seen the README; once I pasted the README it became a Python standard library and SQLite prototype. It suggested hobby details I never mentioned and a tagline ("ICPC Finalist") that sounds like the World Finals. It also repeated my phone number and GPA from my CV inside the very documents that said they must not be published. Each of these was corrected, and the chat copies in `ai/` are redacted.

The second big change came late. On 30 November I read the submission guide and found that the site had none of the markers the grader looks for and that the repository did not follow the template. In the last iteration I used Claude Code to review the repository against the guide, restructure the page into the eight required sections, move the documents into the template and write an automated browser test.

## What I verified

I ran the automated checks in Chromium on the old and the new version (22 of 33 and 34 of 34 passing) and logged 41 tests in `tests.csv`. Every acceptance criterion has at least one test. The tests found real defects: an untranslated Russian course title, a Russian menu that overflowed at 768 px, text with too little contrast, and a mailto link that broke for most long Kazakh or Russian messages. The last one was a "fix" Gemini had suggested and I had accepted without testing it with Cyrillic text. I also searched the whole repository and its history for my phone number, GPA and secrets, computed the contrast ratios myself and checked every project fact against my CV and repositories. After uploading the final version I checked the hosted site on my laptop and my phone, and another student tested it. He liked the first screen and the concrete project details, but saw English labels in the Russian version. The server files were correct; my laptop had cached the old script, so I added version numbers to the script links (`04_testing.md`, `06_deployment.md`).

## Remaining limitations

The styling depends on the Tailwind Play CDN, which prints a warning and is a third-party script. All languages share one URL, so search engines see only English, and without JavaScript only English is shown. The contact form depends on the visitor's email app and has to shorten long Cyrillic messages. Automated tests covered only Chromium. Finally, no teacher checkpoint took place, so the work was never reviewed by the teacher before submission; the problems with the guide's requirements would have been caught much earlier if it had been.

## Next improvement

The next step is to build the Tailwind CSS once and serve it from the host, removing the CDN dependency and the warning, and to give each language its own URL (`/kk/`, `/ru/`, `/en/`) with `hreflang` links. I would also run the same test script on Firefox and WebKit in CI on every push. In the process itself I would book supervision checkpoints at the start of each iteration and never accept an AI's "accepted" fix without a test that uses real Kazakh and Russian input.
