# Udit Deval — Portfolio

An evidence-led static portfolio for Udit Deval: Computer Science & AI/ML student, developing toward software and intelligent-systems engineering.

## Architecture

| Area | Implementation |
| --- | --- |
| Frontend | Semantic HTML, responsive CSS, and small vanilla JavaScript. No build step or framework runtime. |
| Content | Curated portfolio copy is static in `index.html`; externally verifiable GitHub information is loaded separately. |
| GitHub explorer | One unauthenticated call to GitHub’s public repositories API; a 30-minute `sessionStorage` cache avoids unnecessary repeat calls. Featured work is excluded from the explorer to prevent repetition. |
| Backend / database | None. There are no secrets, forms, user accounts, API keys, or user-data collection. |
| Contact | Direct `mailto:` link to `uditdeval39@gmail.com`, plus official professional profiles. |
| Hosting | Static-host ready. `_headers` is directly compatible with Netlify and Cloudflare Pages; translate it for other hosts. |

## Verified project evidence

The featured project copy was checked against the repositories on 16 August 2026. It intentionally avoids unverified metrics and capabilities.

- **StudyAI:** static HTML/CSS/Bootstrap/JavaScript study assistant using an in-browser knowledge base and keyword matching; no LLM or backend claim.
- **SkinSafe:** client-side rule-based ingredient prototype; no ML, image recognition, medical, or diagnostic claim.
- **Credit Risk ML App:** Flask application using a saved scaler and serialised Logistic Regression model; positioned as academic exploration, not a lending system.
- **Crypto Price Forecasting:** notebook using yfinance, moving averages, MinMax scaling, and an LSTM workflow; positioned as exploratory work, not investment guidance.
- **Advertising Sales Prediction** and **Customer Churn Analysis:** project cards use only repository-described stack and scope.

## Design system

- **Typography:** Newsreader (editorial display), DM Sans (reading), and DM Mono (technical metadata).
- **Color:** paper `#f4f1e9`, ink `#1d2621`, cobalt `#4568ff`, and acid `#cbef4a`.
- **Layout:** responsive editorial grid with a section-index rail, single-column mobile layout, and legible scan paths.
- **Motion:** small CSS/IntersectionObserver reveals and a keyboard navigation menu. `prefers-reduced-motion` disables optional movement.

## Accessibility, performance, SEO, and security

- Semantic sections, landmarks, headings, keyboard-accessible links/dialog, visible focus, a skip link, touch-friendly controls, and reduced-motion support.
- No images, video, WebGL, analytics, tracking, or dependency bundle. Google Fonts are preconnected and use `display=swap`.
- Person JSON-LD, meaningful title/description, Open Graph basics, `robots.txt`, and a sitemap placeholder ready for the eventual deployed portfolio URL.
- A restrictive CSP and supporting security headers in `_headers`. The CSP permits `api.github.com` solely for the public repository explorer and does not expose a token.

## Deployment checklist

1. Deploy the folder to a static host.
2. Once the actual portfolio URL is known, add it to the `<link rel="canonical">`, Open Graph URL, JSON-LD `url`, `sitemap.xml`, and `robots.txt` sitemap directive. These fields are intentionally omitted until then.
3. Add a real `resume.pdf`, then replace the non-clickable “available soon” label with a real download link.
4. Run Lighthouse on the deployed URL, test keyboard-only navigation and `prefers-reduced-motion`, then perform a screen-reader pass.
5. Re-check every project claim whenever a repository changes.

## Roadmap

- **Near term:** add individual case-study pages only after their screenshots, architecture, outcomes, and constraints are all verifiable.
- **Next:** add the résumé, a deployed portfolio URL, a valid sitemap/canonical configuration, and an Open Graph image.
- **Experimental:** add a useful system/architecture diagram only where it explains an actual project better than static text.
