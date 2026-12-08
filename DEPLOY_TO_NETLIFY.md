# Portfolio development and Netlify deployment

This repository serves two purposes:

1. The root **README.md** is the GitHub profile README for \`zulqarnain-saeed\`.
2. The React + TypeScript + Vite app in \`src/\` is the personal portfolio published on Netlify.

The existing site URL is **https://zulqarnain-saeed.netlify.app/**. Keep that site and its connected repository; there is no need to create a second Netlify project.

## Local development

Requires **Node.js 22** and npm:

\`\`\`bash
npm ci
npm run dev
\`\`\`

Open the local Vite URL. To validate and preview the production build:

\`\`\`bash
node scripts/verify-portfolio.mjs
npm run build
npm run preview
\`\`\`

The GitHub Actions workflows also check the production build and run Chromium browser smoke tests.

## Maintaining content

- **Profile, education, experience, projects, certificates, skills:** \`src/data/portfolio.ts\`
- **Page sections and interactions:** \`src/components/site/\`
- **Main layout:** \`src/App.tsx\`
- **Design tokens and global styles:** \`src/styles.css\`
- **Portrait and project preview images:** \`public/me.jpg\` and \`public/projects/\`
- **Up-to-date printable résumé:** \`public/resume.html\`
- **Social metadata and SEO:** \`index.html\`, \`public/robots.txt\`, \`public/sitemap.xml\`

The portfolio's **View CV** links open \`/resume.html\`. Its **Print / Save as PDF** button uses the browser's built-in print dialog. An older PDF binary still exists at \`public/Zulqarnain_Saeed_Resume.pdf\` but is intentionally **not linked** because it has outdated academic details. Replace that binary with the latest approved CV before using a direct-PDF download link.

## How interactions work

- The menu scrolls to real page sections; on mobile it opens and closes as an overlay.
- Project filters and quick-view dialogs run in the browser; each project has a GitHub link.
- Live demo links point to external deployments provided by the respective repositories.
- The certifications section expands to show all listed entries; some records link to a general LinkedIn profile rather than a specific public issuer verification page.
- The contact form opens a prepared \`mailto:\` message. **It does not submit data to a backend.** Users can copy the message or email address if they do not have an email client configured.
- Buttons and navigation are covered by \`tests/portfolio.spec.ts\` using Playwright in GitHub Actions.

## Deploying with Netlify

The \`netlify.toml\` file defines:

- Build command: \`npm run build\`
- Publish directory: \`dist\`
- Node.js version: \`22\`
- SPA fallback: \`/*\` to \`/index.html\` for client-side routing

Confirm in Netlify that the project is connected to this **same** GitHub repository and that its production branch is **\`main\`**. Merging into main should start a new build if automatic deploys are enabled.

After deployment, check the homepage, mobile navigation, all-projects gallery, certificate expansion, contact copy action, \`/resume.html\` and project demo links.

## Troubleshooting

- **Old website remains visible:** review Netlify's deploy history and confirm \`main\` is the production branch.
- **Build fails:** run \`npm ci && npm run build\` locally and review the GitHub Actions workflow logs.
- **Missing image:** verify that the \`public/\` file exists and its path is correct in \`src/data/portfolio.ts\`.
- **External demo unavailable:** validate the URL in the target project's GitHub repository and update the portfolio data.
- **Mail form doesn't send:** this is intentional; the form prepares a message for the visitor's email client rather than silently sending it.
