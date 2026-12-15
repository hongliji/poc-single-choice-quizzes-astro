# English Vocabulary Single-Choice Quizzes (Astro + GitHub Pages)

An Astro static website for interactive English vocabulary single-choice quizzes designed for students to practice in Chrome.

- **Data-driven**: All quiz questions and quiz page texts (set labels, titles, subtitles, hints, explanations, button labels, score messages, footer) live in JSON files under `src/data/quizzes/` (`quiz-001.json`, `quiz-002.json`, ...).
- **Standalone HTML per quiz**: Every quiz builds to its own self-contained HTML page under its own directory (`dist/quiz-001/index.html`, `dist/quiz-002/index.html`, ...) with inline styles and script — just like `vocab_mc_quiz_41.html`.
- **Clear Set labels**: Every quiz page displays its set label (e.g. `(Set 01)`, `(Set 02)`) prominently in the header and title, plus quick links to adjacent sets.
- **Summary index page**: `src/pages/index.astro` automatically lists every `quiz-*.json` file so students can browse, search, and open any quiz easily, with clear `CUSTOMIZE:` comments for editing the page content.
- **GitHub Pages ready**: Includes `.github/workflows/deploy.yml` for automatic deployment on push to `main`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── astro.config.mjs               # Static build config (<slug>/index.html + auto GitHub Pages base)
├── src/
│   ├── data/quizzes/
│   │   ├── quiz-001.json          # Set 01 (21 questions, original #1–21)
│   │   └── quiz-002.json          # Set 02 (20 questions, original #22–41)
│   ├── lib/
│   │   └── quizzes.ts             # Auto-discovers, validates, and sorts quiz-*.json files
│   ├── components/
│   │   └── QuizApp.astro          # Interactive single-choice quiz UI & script
│   └── pages/
│       ├── index.astro            # Summary page listing all quizzes (marked with CUSTOMIZE comments)
│       └── [slug].astro           # Generates dist/<slug>/index.html per quiz-*.json
└── vocab_mc_quiz_41.html          # Original reference HTML
```

## Updating or Adding Quizzes

1. **Edit an existing quiz**: Open `src/data/quizzes/quiz-001.json` (or `quiz-002.json`), update `meta`, `ui`, or `questions`, and rebuild (or commit & push to GitHub).
2. **Add a new quiz**: Copy `src/data/quizzes/quiz-001.json` to `src/data/quizzes/quiz-003.json` and edit its contents (including `"setLabel": "Set 03"`). Astro automatically:
   - Generates `dist/quiz-003/index.html`
   - Adds a card for it on the summary page (`dist/index.html`)
   - Links it as the next set from `quiz-002`

### JSON Format (`quiz-001.json`)

```json
{
  "meta": {
    "lang": "zh-Hant",
    "setLabel": "Set 01",
    "pageTitle": "Quiz Browser Tab Title (Set 01)",
    "title": "Quiz Main Heading (Set 01)",
    "subtitle": "Instructions shown under the heading",
    "footer": "Footer text",
    "category": "高一上學期",
    "description": "Short summary shown on the summary page card"
  },
  "ui": {
    "backToHome": "← 返回測驗總覽",
    "prevQuizLabel": "← 上一回 ({setLabel})",
    "nextQuizLabel": "下一回 ({setLabel}) →",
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

> Note: All fields inside `ui` (and `meta.setLabel`, which defaults to `Set 01`, `Set 02`, … based on filename) are optional in new JSON files — omitted fields fall back to sensible defaults in `src/lib/quizzes.ts`. You may also use `{total}` inside `meta.title` or `meta.pageTitle` to auto-insert the question count.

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
npm run build     # Build static site into ./dist (dist/index.html, dist/quiz-001/index.html, dist/quiz-002/index.html)
npm run preview   # Preview built site locally
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push any change to `main` (for example, editing `src/data/quizzes/quiz-001.json`) — GitHub Actions will automatically rebuild and publish your site to `https://<username>.github.io/<repo-name>/`.
