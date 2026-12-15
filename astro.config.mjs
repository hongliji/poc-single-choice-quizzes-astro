import { defineConfig } from 'astro/config';

// Automatically detect GitHub Pages `site` and `base` in GitHub Actions,
// while still allowing manual overrides via SITE_URL / BASE_PATH env vars.
const githubRepo = process.env.GITHUB_REPOSITORY; // e.g. "username/repo-name"
const githubOwner = process.env.GITHUB_REPOSITORY_OWNER; // e.g. "username"
const repoName = githubRepo?.split('/')[1];

const isUserOrOrgPages =
  Boolean(githubOwner && repoName) &&
  repoName.toLowerCase() === `${githubOwner.toLowerCase()}.github.io`;

const site =
  process.env.SITE_URL ||
  (githubOwner ? `https://${githubOwner}.github.io` : undefined);

const base =
  process.env.BASE_PATH ||
  (repoName ? (isUserOrOrgPages ? '/' : `/${repoName}`) : '/');

export default defineConfig({
  output: 'static',
  site,
  base,
  build: {
    // Emit each quiz route as `<slug>/index.html` (e.g. `dist/quiz-001/index.html`, `dist/quiz-002/index.html`),
    // and inline all CSS so each quiz page is a single self-contained HTML file just like `vocab_mc_quiz_41.html`.
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
