# English Vocabulary Single-Choice Quizzes (Astro + GitHub Pages)

An Astro static website for interactive English vocabulary single-choice quizzes designed for students to practice in Chrome.

- **Data-driven**: All quiz questions and quiz page texts (titles, subtitles, hints, explanations, button labels, score messages, footer) live in JSON files under `src/data/quizzes/` (`quiz-001.json`, `quiz-002.json`, ...).
- **Standalone HTML per quiz**: Every quiz builds to its own self-contained HTML file (`dist/quiz-001.html`, `dist/quiz-002.html`, ...) with inline styles and script — just like `vocab_mc_quiz_41.html`.
- **Summary index page**: `src/pages/index.astro` automatically lists every `quiz-*.json` file so students can browse, search, and open any quiz easily, with clear `CUSTOMIZE:` comments for editing the page content.
- **GitHub Pages ready**: Includes `.github/workflows/deploy.yml` for automatic deployment on push to `main`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── astro.config.mjs               # Static build config (standalone .html files + auto GitHub Pages base)
├── src/
│   ├── data/quizzes/
│   │   └── quiz-001.json          # Quiz #1 data & page texts (edit or add quiz-002.json, ...)
│   ├── lib/
│   │   └── quizzes.ts             # Auto-discovers, validates, and sorts quiz-*.json files
│   ├── components/
│   │   └── QuizApp.astro          # Interactive single-choice quiz UI & script
│   └── pages/
│       ├── index.astro            # Summary page listing all quizzes (marked with CUSTOMIZE comments)
│       └── [slug].astro           # Generates one standalone .html page per quiz-*.json
└── vocab_mc_quiz_41.html          # Original reference HTML
```

## Updating or Adding Quizzes

1. **Edit an existing quiz**: Open `src/data/quizzes/quiz-001.json`, update `meta`, `ui`, or `questions`, and rebuild (or commit & push to GitHub).
2. **Add a new quiz**: Copy `src/data/quizzes/quiz-001.json` to `src/data/quizzes/quiz-002.json` (or `quiz-003.json`, etc.) and edit its contents. Astro automatically:
   - Generates `dist/quiz-002.html`
   - Adds a card for it on the summary page (`dist/index.html`)

### JSON Format (`quiz-001.json`)

```json
{
  "meta": {
    "lang": "zh-Hant",
    "pageTitle": "Quiz Browser Tab Title",
    "title": "Quiz Main Heading",
    "subtitle": "Instructions shown under the heading",
    "footer": "Footer text",
    "category": "高一上學期",
    "description": "Short summary shown on the summary page card"
  },
  "ui": {
    "backToHome": "← 返回測驗總覽",
    "progressLabel": "已作答：{answered} / {total}",
    "scoreLabel": "得分：{score} 分（答對 {correct} 題）"
  },
  "questions": [
    {
      "id": 1,
      "target": "triumph",
      "sentence": "The young violinist finally achieved a major musical ______.",
      "options": ["triumph", "concert", "slum", "pursuit"],
      "answerIndex": 0,
      "hint": "名詞「勝利、成功、成就」",
      "explanation": "詳細解析說明"
    }
  ]
}
```

> Note: All fields inside `ui` are optional in new JSON files — any omitted field falls back to sensible defaults in `src/lib/quizzes.ts`. You may also use `{total}` inside `meta.title` or `meta.pageTitle` to auto-insert the question count.

## Customizing the Summary Page

Open `src/pages/index.astro` and look for the `CUSTOMIZE:` comments:
- `SITE_CONFIG` at the top of the file controls the page title, heading, welcome text, teacher notice items, labels, and footer.
- CSS variables in `:root` control colors.
- HTML section comments mark the Hero Banner, Announcement Box, Quiz Directory, and Footer.

## Local Development

Requires Node.js 20+ (Node 22 recommended):

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Build static site into ./dist
npm run preview   # Preview built site locally
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push any change to `main` (for example, editing `src/data/quizzes/quiz-001.json`) — GitHub Actions will automatically rebuild and publish your site to `https://<username>.github.io/<repo-name>/`.
# poc-single-choice-quizzes-astro
