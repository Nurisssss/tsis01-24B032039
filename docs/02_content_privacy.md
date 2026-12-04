# Content, privacy and ethics

All visible text is stored once per language in [`src/js/i18n.js`](../src/js/i18n.js) (keys `en`, `kk`, `ru`, `tr`). The tables below are the inventory of what is published and where each fact comes from.

## Content inventory (kk, ru, en)

| Section (`data-section`) | Content item | Source of the fact | en | kk | ru | tr |
| --- | --- | --- | --- | --- | --- | --- |
| intro | Name, identity line, short bio | owner (CV, chat answers) | ✔ | ✔ | ✔ | ✔ |
| intro | Links: GitHub `github.com/Nurisssss`, Codeforces `codeforces.com/profile/Nuris`, LinkedIn `linkedin.com/in/nuriss` | owner's public profiles | ✔ (labels) | ✔ | ✔ | ✔ |
| education | KBTU, BSc Computer Science / IT, 2024–present, Almaty | owner (CV) | ✔ | ✔ | ✔ | ✔ |
| education | Qyzylorda Bilim-Innovation Lyceum (previous high school) | owner (chat answer) | ✔ | ✔ | ✔ | ✔ |
| subjects | AI-Powered Software Engineering, Introduction to Machine Learning, Linear Algebra, Calculus 1 & 2, Statistics, Discrete Structures, with one-line descriptions | owner (subject list); descriptions drafted by AI from the subject titles and reviewed by owner | ✔ | ✔ | ✔ | ✔ |
| activities | Codeforces Master, max rating 2179 | public Codeforces profile, CV | ✔ | ✔ | ✔ | ✔ |
| activities | ICPC Northern Eurasia Finals 2025 (36th place, 1st degree diploma, 40 penalty minutes from World Finals qualification) and 2024 (61st, 3rd degree); identity line "ICPC Northern Eurasia Finalist" | owner (CV, confirmed) | ✔ | ✔ | ✔ | ✔ |
| activities | IZhO silver 2024 / bronze 2023; Eurasian Team Olympiad gold and 1st place 2024 / silver 2023; VKOSHP 18th place | owner (CV) | ✔ | ✔ | ✔ | ✔ |
| activities | Mentorship, football, table tennis | owner (chat answer) | ✔ | ✔ | ✔ | ✔ |
| projects | CRM-for-small-business (team course project, only my part described), codeforces-ml-predictor, room-checker (built with Bolt.new, JavaScript): descriptions, tech labels, links | the CRM README and the owner's descriptions of the other two | ✔ | ✔ | ✔ | ✔ |
| projects | Languages and tools: C++, Python, Java, JavaScript, Git; "also used (basic level)": Angular, Django | owner (CV, confirmed level) | labels translated, technology names not | ✔ | ✔ | ✔ |
| plans | SWE internships at international companies, then a Master's degree in Europe | owner (chat answer) | ✔ | ✔ | ✔ | ✔ |
| contact | Public email, copy button, form labels, placeholders, validation and status messages | owner approved publishing the email | ✔ | ✔ | ✔ | ✔ |
| privacy | Privacy statement | written for this site | ✔ | ✔ | ✔ | ✔ |
| (all) | Page title, meta description, navigation, skip link, aria-labels | written for this site | ✔ | ✔ | ✔ | ✔ |

Terminology is kept consistent across languages:

| Term | en | kk | ru | tr |
| --- | --- | --- | --- | --- |
| University | Kazakh-British Technical University (KBTU) | Қазақ-Британ Техникалық Университеті (ҚБТУ) | Казахстанско-Британский Технический Университет (КБТУ) | Kazak-İngiliz Teknik Üniversitesi (KBTÜ) |
| High school | Qyzylorda Bilim-Innovation Lyceum | Қызылорда «Білім-Инновация» лицей-интернаты | Кызылординский лицей-интернат «Білім-Инновация» | Kızılorda Bilim-İnovasyon Lisesi |
| Nav: Subjects | Subjects | Пәндер | Дисциплины | Dersler |
| Nav: Achievements (activities) | Achievements | Жетістіктер | Достижения | Başarılar |
| Nav: Plans | Plans | Жоспарлар | Планы | Planlar |
| Nav: Contact | Contact | Байланыс | Контакт | İletişim |
| Privacy | Privacy | Құпиялылық | Конфиденциальность | Gizlilik |

**Photographs, icons, certificates, external items:** the site has no photographs and no certificates. Icons and external components (GitHub mark, menu icon, Tailwind CSS, Inter, JetBrains Mono) are listed with source, owner and license in [`LICENSES.md`](../LICENSES.md).

## Public / private / omitted

| Personal detail | Classification | Where | Reason |
| --- | --- | --- | --- |
| Full name | public | intro, title | professional identity |
| University, major, years, city (Almaty) | public | education | required by the brief |
| Previous high school | public | education | required by the brief |
| Subject names | public | subjects | required; titles only |
| Competition results, Codeforces rating | public | activities | publicly verifiable results |
| Hobbies (mentorship, football, table tennis) | public | activities | non-sensitive |
| GitHub, Codeforces, LinkedIn profiles | public | intro | already public, professional |
| Email address | public | contact | owner chose to publish it because he wants to keep using the site after the course |
| Future plans | public | plans | professional statement |
| Student ID | private | `README.md`, `submission.json` only (required by the course), not on the website | needed for grading, not for visitors |
| Group | private | `submission.json` only | needed for grading |
| CV file | private | not in the repository | contains phone and grades |
| Phone number | omitted | nowhere (redacted from saved AI chats) | personal identifier, forbidden by the brief |
| GPA and grades | omitted | nowhere (redacted from saved AI chats) | forbidden by the brief |
| Home address, national ID, documents, photos | omitted | nowhere | sensitive, not needed |
| InfinityFree login and password | omitted | nowhere (screenshots must not show them) | account security |

## Permissions

- No other person is named or pictured on the website, so no third-party permission was needed.
- The CRM project is a team project. Teammates are not named on the website; the project card describes only the owner's own part. Team member names that appeared in the README pasted into the AI chat were redacted in `ai/`.
- Third-party components are used under their licenses (see `LICENSES.md`); brand names are used only as text.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | Mitigation in this project |
| --- | --- | --- |
| Oversharing | The CV given to the AI contains the phone number and GPA; the AI repeated both in its answers | Both classified *omitted*; removed from all docs and commit history; redacted in every saved AI exchange; repository searched (test T-20) |
| Copyright | Using icons, fonts or code without a license | Only MIT / OFL components, all listed in `LICENSES.md`; no photos or copied text |
| False claims | AI invented a Django stack for the CRM, "campus matches" style details, and a vague "ICPC Finalist" title | Project texts rewritten from the real READMEs; every claim checked against the CV or public profile; corrections recorded in `05_ai_review.md` |
| Bias in generated text | Machine-translated Kazakh/Turkish can sound unnatural or exaggerate (marketing tone) | Owner reviewed all languages; superlatives toned down; automated test flags strings left in English |
| Account security | Hosting password visible in a screenshot shared with the AI | The AI flagged the visible password and advised regenerating it; no screenshot with credentials is stored in the repository; no credentials in the repository; GitHub and InfinityFree use separate passwords |

## Contact method

- A **public email address** with a copy button, and a form that only builds a `mailto:` link and opens the visitor's own email app. Nothing is sent to a server or third-party form service, so visitors' data is not collected.
- Professional profiles (GitHub, Codeforces, LinkedIn) as alternative channels.
- No phone number, messenger number or address is published.
