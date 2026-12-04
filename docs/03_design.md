# Design

## Sitemap and wireframes

The site is **one page with eight sections**, a sticky header and a footer.

| File | Content |
| --- | --- |
| [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) ([png](diagrams/sitemap.png)) | sitemap (Mermaid) |
| [`diagrams/wireframe-desktop.md`](diagrams/wireframe-desktop.md) | low-fidelity desktop wireframe (≥ 1024 px) |
| [`diagrams/wireframe-mobile.md`](diagrams/wireframe-mobile.md) | low-fidelity mobile wireframe (360–428 px), closed and open menu |

```text
https://nurislam.free.nf/  (index.html)
├── header: logo · nav (Education, Subjects, Achievements, Projects, Plans, Contact) · EN | ҚАЗ | РУС | TR · menu button (< 1024 px)
├── #top         data-section="intro"       name, identity line, bio, GitHub / Codeforces / LinkedIn
├── #education   data-section="education"   KBTU (BSc CS / IT, 2024–present), Qyzylorda Bilim-Innovation Lyceum
├── #subjects    data-section="subjects"    6 completed subjects
├── #activities  data-section="activities"  Codeforces, ICPC NERC 2024/2025, olympiads, mentorship, football, table tennis
├── #projects    data-section="projects"    tools + CRM-for-small-business, codeforces-ml-predictor, room-checker
├── #plans       data-section="plans"       internships → Master's in Europe
├── #contact     data-section="contact"     email + copy, mailto: composer
├── #privacy     data-section="privacy"     what is (not) published or stored
└── footer: copyright, link to #privacy
```

The first wireframes (iteration 1) had an "About" block that mixed hobbies and plans and kept the privacy notice in the footer. In iteration 3 they were changed to match the eight section names required by the submission guide.

## UML diagrams

Editable Mermaid sources (rendered PNGs next to them, GitHub also renders `.mmd` in Markdown):

| Diagram | Source |
| --- | --- |
| Sequence diagram: load, language switch, contact | [`diagrams/sequence-language-contact.mmd`](diagrams/sequence-language-contact.mmd) |
| Use-case diagram | [`diagrams/use-case.mmd`](diagrams/use-case.mmd) |
| Component diagram | [`diagrams/component.mmd`](diagrams/component.mmd) |

```mermaid
sequenceDiagram
    actor Visitor
    participant UI as index.html
    participant I18N as i18n.js
    participant Storage as localStorage
    participant Main as main.js
    Visitor->>UI: open page
    Main->>I18N: setLanguage(getCurrentLanguage())
    I18N->>Storage: getItem("preferred_lang")
    I18N->>UI: textContent, placeholders, aria-labels, title, html lang
    Visitor->>UI: click data-testid="lang-kk"
    Main->>I18N: setLanguage("kk")
    I18N->>Storage: setItem("preferred_lang","kk")
    Visitor->>UI: submit contact form
    alt empty field
        Main->>UI: localized error
    else valid
        Main->>Visitor: open mailto: draft in own email app
    end
```

```mermaid
flowchart TB
    subgraph Browser
        HTML[index.html] --> CSS[Tailwind CDN + custom.css]
        HTML --> I18N[i18n.js]
        HTML --> MAIN[main.js]
        MAIN --> I18N
        I18N <--> LS[(localStorage)]
    end
    HOST[InfinityFree htdocs, HTTPS] --> Browser
    HTML --> EXT[GitHub / Codeforces / LinkedIn]
    MAIN --> MAIL[visitor's email app]
```

## Architecture and page structure

- **Static client-only architecture.** InfinityFree serves four kinds of files from `htdocs/`: `index.html`, `favicon.svg`, `css/custom.css`, `js/i18n.js`, `js/main.js`. There is no server code, database or API.
- **`index.html`**: semantic structure only: `header` → `nav`, `main` → eight `section`s with `h2` headings, `footer`. English text is present in the HTML so the page is readable if JavaScript fails. Elements carry `data-i18n` keys, sections carry `data-section`, language buttons and the menu button carry `data-testid`.
- **`js/i18n.js`**: `TRANSLATIONS = { en, kk, ru, tr }`, each with the same nested keys (`meta`, `a11y`, `nav`, `hero`, `edu`, `courses`, `ach`, `activities`, `projects`, `plans`, `contact`, `privacy`, `footer`), plus `setLanguage()`, `getCurrentLanguage()`, `getNestedValue()`.
- **`js/main.js`**: wires up the language buttons, the mobile menu (toggle, Escape, close on link), the copy-email button and the contact form (`buildMailtoUrl()`).
- **`css/custom.css`**: focus rings, active language pill, reduced-motion-aware fade-in. Layout and colours come from Tailwind utility classes.

## Navigation

- Sticky header on every screen size. At ≥ 1024 px the six section links are shown inline; below 1024 px they move into a drawer opened by the menu button (`data-testid="menu"`, `aria-expanded`, `aria-controls`). Escape or tapping a link closes it and focus returns to the button.
- In-page anchors with `scroll-mt-20` so headings are not hidden under the sticky header; smooth scrolling unless the user prefers reduced motion.
- A skip link ("Skip to main content", translated) is the first focusable element.
- The breakpoint was moved from 768 px to 1024 px after the automated test found that the Russian navigation overflowed at 768 px.

## Language switching

1. The language buttons (`EN`, `ҚАЗ`, `РУС`, `TR`) are always visible in the header, including on mobile, so a visitor never has to open a menu to change language.
2. A click calls `setLanguage(code)`, which:
   - sets `document.documentElement.lang` (`en`, `kk`, `ru`, `tr`);
   - sets `document.title` and `<meta name="description">`;
   - replaces `textContent` of every `[data-i18n]`, the `placeholder` of every `[data-i18n-placeholder]` and the `aria-label` of every `[data-i18n-aria-label]`;
   - marks the active button (`.active`, `aria-pressed="true"`);
   - saves the code in `localStorage`.
3. Validation and status messages of the contact form are read from the active dictionary when they are shown.
4. `textContent` is used instead of `innerHTML`, so translation strings cannot inject markup.

## Storage

- **Browser:** only `localStorage["preferred_lang"]`. Wrapped in `try/catch` so private browsing modes that block storage simply fall back to English.
- **Server:** none. The contact form builds a `mailto:` URL in the browser; no message is stored or sent anywhere by the site.
- **Source and backup:** the Git repository on GitHub is the source of truth and the backup; the hosted copy can be re-created from `src/` at any time.

## Design decisions and trade-offs

| # | Decision | Alternatives | Trade-off accepted |
| --- | --- | --- | --- |
| D-01 | Static HTML + Tailwind CDN + vanilla JS | React / Next.js, PHP on InfinityFree | No components or templating, some repeated markup; in exchange no build step, no `node_modules`, nothing that can break on free hosting, and every line is easy to explain. The Tailwind Play CDN prints a "not for production" console warning and needs a third-party script; accepted to keep the no-build constraint (see R-07 in `05_ai_review.md`). |
| D-02 | One page with anchor sections | One HTML file per section / per language | All content loads at once (~70 KB of own files), but language switching is instant without reloads and there is one place to keep the grader markers. Separate language URLs (`/kk/`) would be better for search engines; not needed for this site. |
| D-03 | Client-side dictionary (`i18n.js`) instead of duplicated HTML per language | 4 copies of `index.html` | One structure, four dictionaries: no drift in layout between languages and a test can compare keys. Without JavaScript only English is shown. |
| D-04 | `mailto:` composer instead of a form backend (Formspree etc.) | third-party form service, PHP mail on InfinityFree | Visitors need an email app and long messages must be shortened to fit URL limits; but no API key in public code, no third party receives visitor data, nothing to maintain on the host. |
| D-05 | Language buttons always visible instead of hidden in the menu | language select inside the mobile drawer | Takes header space on 360 px screens (tested: still no overflow), but switching language is one tap from anywhere, which is the most important feature of the brief. |

## Reused components

| Component | How it is used | License |
| --- | --- | --- |
| Tailwind CSS (Play CDN) | utility classes for layout, colours, responsive grid | MIT |
| Inter, JetBrains Mono (Google Fonts) | text with Kazakh/Cyrillic coverage, code-style labels | SIL OFL 1.1 |
| GitHub mark (inline SVG) | icon in the GitHub link | GitHub logo guidelines |
| Menu icon (inline SVG, Heroicons style) | mobile menu button | MIT |

Full list with owners and sources: [`LICENSES.md`](../LICENSES.md).
