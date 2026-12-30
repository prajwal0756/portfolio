# Prajwal Subedi Portfolio

Personal portfolio and project case-study site for **Prajwal Subedi**, a final-year Computer Engineering student at IOE Purwanchal Campus, Dharan, Nepal. Live at [prajwalsubedi07.com.np](https://prajwalsubedi07.com.np/).

The site is a lightweight static front-end (HTML, CSS, vanilla JS) served by a small Node.js/Express server that also exposes a read-only JSON API and a rate-limited contact form powered by [Resend](https://resend.com/).

## Highlights

- Six project case studies with problem, methodology, results and figures
- Currently exploring section (Ghumantey, deep learning, final-year major project, Inflectaa content creation), single Medium article, Journey timeline and Inflectaa section
- Content lives in one file: `public/js/config/portfolioData.js`
- Accessible markup: skip link, landmarks, labelled sections, 44px touch targets, reduced-motion support
- SEO ready: canonical URLs, Open Graph + Twitter cards, JSON-LD (Person, WebSite, per-project CreativeWork), sitemap and 404 page
- Hardened Express server: CSP and security headers, JSON body limit, contact-form validation + rate limiting, JSON 404s for unknown API routes, real 404 page for unknown paths

## Project structure

```
.
├── server.js                     # Express server + JSON API + contact form
├── package.json
├── .env.example                  # Environment variable template
├── public/
│   ├── index.html                # Home (single page)
│   ├── project.html              # Case-study shell, filled by main.js?id=N
│   ├── 404.html                  # Not-found page
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── Prajwal_Subedi_CV.pdf     # Downloadable CV
│   ├── css/style.css
│   ├── js/
│   │   ├── config/portfolioData.js   # ALL site content lives here
│   │   └── main.js                   # Rendering, navigation, form, case studies
│   └── img/                      # Portrait, OG cover, favicons, case-study figures
└── README.md
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
cp .env.example .env     # fill in RESEND_API_KEY and MAIL_FROM
npm start                # http://localhost:3000
# or: npm run dev (nodemon)
```

Without a `.env` file the site and read-only API still work; only `POST /api/contact` is disabled (it returns `503` with a "please email me directly" message).

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No (default `3000`) | Server port. Render sets this automatically. |
| `RESEND_API_KEY` | For contact form | API key from Resend. |
| `EMAIL_USER` | Recommended | Destination inbox for contact messages. |
| `MAIL_FROM` | Recommended | Sender on a domain verified in Resend. |

Never commit `.env`; it is git-ignored.

## Editing content

Open `public/js/config/portfolioData.js`. It exports one plain object:

- `profile`: name, email, location, degree, college, year, status, resume path
- `social`: GitHub, LinkedIn, Medium, Substack, Instagram, YouTube URLs
- `skillTiles`: home-page tile grid. Each tile has `name` plus either `icon` (local SVG in `public/img/skills/`) or `glyph` (`database | eda | statistics | regression | classification | features | pca | evaluation | network | writing | video | story`) with `tone` (`data | ml | creative`)
- `skills`: four grouped skill summaries (`icon`: `chart | spark | code | pen`), used by the API
- `projects`: ordered list shown as uniform cards. Each project has `title`, `subtitle`, `category`, `description`, `stack`, `art` (0 to 5), `github`, `demo` (or `null`), optional `article`, `metrics` (`[value, label]`, shown on the case-study page), `figures` (`{ after, src, alt, caption }`) and `study` (sections keyed by heading; blank lines separate paragraphs, lines starting with `- ` become bullets)
- `exploring`: `{ title, status, text, link?, linkText? }` cards under "Currently exploring"
- `articles`: `{ category, title, description, date, readingTime, platform, url }`
- `journey`: `{ date, title, text }` timeline steps

Only facts and measured results belong in `study` text; figures in `public/img/cases/` were generated from the actual notebooks and datasets.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service status and uptime |
| `GET` | `/api/portfolio` | All portfolio content |
| `GET` | `/api/portfolio/projects?category=ml` | Projects, optionally filtered by category substring |
| `GET` | `/api/portfolio/skills` | Skill groups |
| `POST` | `/api/contact` | Contact form: JSON `{ name, email, subject?, message, website? }` |

`POST /api/contact` is limited to 5 submissions per 15 minutes per IP. Unknown `/api/*` routes return a JSON 404; unknown pages return `public/404.html` with status 404.

## Deploying (Render)

The production service auto-deploys from the `main` branch of [`prajwal0756/portfolio`](https://github.com/prajwal0756/portfolio). A push to `main` is all that is needed. If auto-deploy does not trigger, use **Manual Deploy** in the Render dashboard.

## License

Content and images © Prajwal Subedi. Code may be referenced for learning; please don't republish the written content or CV as your own.
