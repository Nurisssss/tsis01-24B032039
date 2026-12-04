---
id: 8
date: 2026-11-29
tool: Gemini (gemini.google.com web chat, shared at https://share.gemini.google/FAaBZHsKllra)
model: Hydrogen (model name shown in the Gemini app)
stage: debugging
---

## Prompt summary

Deployment debugging. Creating the InfinityFree account with a `.freedev.app` subdomain failed with "A DNS error occurred while trying to create your account". I sent Gemini a screenshot of the error; it explained the cause and workarounds. After switching to another free subdomain I sent the working URL.

## Exact prompt

Copied from the Gemini chat export.

### Turn 1 (Sunday)

> [Screenshot of the InfinityFree sign-up page showing the error "A DNS error occurred while trying to create your account. Please try again later." — the image is not stored because it also showed the hosting account password field.]

### Turn 2 (Sunday)

> url: https://nurislam.free.nf
>
> I will send feedback a little later

## Complete response

Copied unchanged from the Gemini chat export (source-file chips such as "Lesson 14 ... .pdf" are part of Gemini's answer). Only private data was replaced by the marks in square brackets.

### Turn 1 (Sunday)

``````text
That "A DNS error occurred while trying to create your account. Please try again later." message is a known InfinityFree backend hiccup when provisioning certain subdomain extensions (like .freedev.app) or when a subdomain is stuck in an incomplete state.

image_d5e7ba.png

(Also, quick security reminder: your screenshot shows your Account Password field—make sure to click the regenerate button next to it for a fresh password once your account creates, and never include screenshots with visible passwords in your final report or 04_Demo.txt!)

Lesson 14 - Software Engineering - TSIS 01.pdf+ 1

How to Fix the InfinityFree DNS Error

1.  Switch the Free Subdomain Extension: Go back one step to the Subdomain selection screen and try a different free extension from the dropdown (for example, .infinityfreeapp.com, .great-site.net, .lovestoblog.com, or .rf.gd) instead of .freedev.app, or try a slightly more specific prefix like nurislam-syrgabayev or nurislam-kbtu.

2.  Wait 2–3 Minutes & Retry: Sometimes InfinityFree's nameserver API times out briefly on the first request; waiting a couple of minutes and clicking Create Account again usually clears it.

3.  Check Your Accounts Dashboard: Before retrying, open dash.infinityfree.com/accounts in a new tab—occasionally the account actually gets created in the background even though the red DNS banner appeared.

Lesson 14 - Software Engineering - TSIS 01.pdf+ 1

Once your account shows Active, open File Manager → htdocs, upload your src/ contents (index.html, css/, js/), and reply with your live https:// URL!

Lesson 14 - Software Engineering - TSIS 01.pdf
``````

### Turn 2 (Sunday)

``````text
Nice—[https://nurislam.free.nf](https://nurislam.free.nf) is clean and short!

While you collect your classmate's peer-testing feedback (for TC-13) and verify [https://nurislam.free.nf](https://nurislam.free.nf) across desktop and mobile (TC-12), here are the final repository updates you can prepare right now so your GitHub repo is completely launch-ready:

1. Update Live URL in README.md

Replace the placeholder URL at the top of README.md with your live HTTPS link:

Markdown

- **Live HTTPS URL:** https://nurislam.free.nf

2. Create 04_Demo.txt (Required Submission File)

Per TSIS #01 submission guidelines, 04_Demo.txt requires the public HTTPS URL, final commit identifier, test credentials (only if login is required), and known limitations. Once you make your final commit and tag the release, get your commit hash with git rev-parse --short HEAD and save this into 04_Demo.txt:

Plaintext

Public HTTPS URL: https://nurislam.free.nf

GitHub Repository: https://github.com/Nurisssss/nurislam-portfolio

Final Commit Identifier: <PASTE_GIT_COMMIT_HASH_HERE> (Release Tag: v1.0.0)

Authentication / Test Credentials: None required (public static portfolio; no login wall implemented)

Known Limitations:

1. Client-side contact form triggers a mailto: intent rather than sending via a backend SMTP server (chosen intentionally for static InfinityFree hosting security and zero exposed API keys).

2. InfinityFree free-tier hosting enforces a static file environment without server-side SSR or custom server HTTP security headers (.htaccess limits apply).

3. Tailwind CSS is loaded via Play CDN, requiring an active internet connection for full utility styling on first load.

3. Quick Live-Site Verification Checklist (TC-12 & TC-13)

When checking [https://nurislam.free.nf](https://nurislam.free.nf) on your phone/laptop and with a classmate:

1.  HTTPS Padlock: Confirm [https://nurislam.free.nf](https://nurislam.free.nf) loads over HTTPS without mixed-content warnings (if InfinityFree hasn't issued the free SSL certificate yet, enable Free SSL Certificates in your InfinityFree dashboard for nurislam.free.nf).

2.  All 4 Languages (EN, ҚАЗ, РУС, TR): Click each language button on the live URL and verify Kazakh/Russian characters render cleanly.

3.  External Links: Click your GitHub, Codeforces, and LinkedIn buttons to verify none are broken.

4.  Screenshots: Take 3–4 clean screenshots (Desktop EN, Desktop ҚАЗ or РУС, Mobile view, and InfinityFree HTTPS URL bar) for 01_Report.pdf and 05_presentation.pptx.

Whenever you send over your classmate's feedback and confirm everything looks good on [https://nurislam.free.nf](https://nurislam.free.nf), we will finalize docs/04_testing_qa.md, write your 400–600 word launch reflection (docs/06_reflection.md), and assemble the rest of your submission package (01_Report.pdf, 03_AI_Evidence.pdf, and 05_presentation.pptx)!
``````

## Output used

- Workaround: choose a different free subdomain extension instead of `.freedev.app`; this produced `https://nurislam.free.nf`.
- The security reminder: the screenshot showed the account password field; screenshots with credentials must not be stored or submitted.
- The checklist of what to update after launch (README URL, demo file, peer test).

## Problems found

- Gemini presented the cause ("a known InfinityFree backend hiccup") with more certainty than it can have; it could not check InfinityFree's status.
- It used my screenshot, which contained a password field; the lesson is to crop screenshots before sharing them with an AI tool.

## Changes made

- Deployed `src/` to the `nurislam.free.nf` InfinityFree account and updated the README URL (commit `8fade2c`).

## Verification sources

- The site opened at `https://nurislam.free.nf` in my browser with HTTPS.
- InfinityFree client area.
