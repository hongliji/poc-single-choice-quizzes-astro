export interface QuizQuestion {
  id: number;
  target: string;
  sentence: string;
  options: string[];
  answerIndex: number;
  hint: string;
  explanation: string;
}

export interface QuizMeta {
  lang: string;
  setLabel: string;
  pageTitle: string;
  title: string;
  subtitle: string;
  footer: string;
  category?: string;
  description?: string;
}

export interface QuizUI {
  backToHome: string;
  progressLabel: string;
  scoreLabel: string;
  showAllHintsBtn: string;
  hideAllHintsBtn: string;
  filterWrongBtn: string;
  submitSummaryBtn: string;
  resetBtn: string;
  summaryTitle: string;
  summaryScoreLabel: string;
  summaryCorrectLabel: string;
  summaryWrongLabel: string;
  summaryUnansweredLabel: string;
  summaryCompleteMsg: string;
  summaryIncompleteMsg: string;
  questionNumberFormat: string;
  showHintBtn: string;
  hideHintBtn: string;
  hintPrefix: string;
  explanationPrefix: string;
  correctStatus: string;
  wrongStatus: string;
  optionLetters: string[];
  blankPlaceholder: string;
  prevQuizLabel: string;
  nextQuizLabel: string;
}

export interface RawQuizFile {
  meta: Partial<QuizMeta> & { title: string };
  ui?: Partial<QuizUI>;
  questions: QuizQuestion[];
}

export interface QuizData {
  slug: string;
  quizNumber: string;
  meta: QuizMeta;
  ui: QuizUI;
  questions: QuizQuestion[];
}

export interface AdjacentQuizLink {
  slug: string;
  setLabel: string;
  title: string;
}

export const DEFAULT_UI: QuizUI = {
  backToHome: '← 返回測驗總覽',
  progressLabel: '已作答：{answered} / {total}',
  scoreLabel: '得分：{score} 分（答對 {correct} 題）',
  showAllHintsBtn: '顯示全部提示',
  hideAllHintsBtn: '隱藏全部提示',
  filterWrongBtn: '只看答錯題 ({wrong})',
  submitSummaryBtn: '結算成績',
  resetBtn: '重新作答',
  summaryTitle: '測驗成績結算',
  summaryScoreLabel: '總分（滿分 100）',
  summaryCorrectLabel: '答對題數',
  summaryWrongLabel: '答錯題數',
  summaryUnansweredLabel: '尚未作答',
  summaryCompleteMsg:
    '你已完成全部 {total} 題作答！共答對 {correct} 題、答錯 {wrong} 題，換算百分制得分為 {score} 分。',
  summaryIncompleteMsg:
    '目前已完成 {answered} / {total} 題（尚有 {unanswered} 題未作答）。答對 {correct} 題，目前得分 {score} 分。',
  questionNumberFormat: '第 {id} 題',
  showHintBtn: '💡 提示',
  hideHintBtn: '隱藏提示',
  hintPrefix: '提示：',
  explanationPrefix: '解析：',
  correctStatus: '✔ 答對了',
  wrongStatus: '✘ 答錯（正解：{letter}. {answer}）',
  optionLetters: ['A', 'B', 'C', 'D'],
  blankPlaceholder: '______',
  prevQuizLabel: '← 上一回 ({setLabel})',
  nextQuizLabel: '下一回 ({setLabel}) →',
};

function resolveTotalPlaceholder(text: string, total: number): string {
  return text.replace(/\{total\}/g, String(total));
}

function validateQuiz(slug: string, raw: RawQuizFile): void {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`[${slug}.json] Invalid JSON root object.`);
  }
  if (!raw.meta || typeof raw.meta.title !== 'string' || !raw.meta.title.trim()) {
    throw new Error(`[${slug}.json] Missing required "meta.title" string.`);
  }
  if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
    throw new Error(`[${slug}.json] "questions" must be a non-empty array.`);
  }

  raw.questions.forEach((q, idx) => {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      throw new Error(
        `[${slug}.json] Question #${idx + 1} (id=${q.id}) must have at least 2 options.`
      );
    }
    if (
      typeof q.answerIndex !== 'number' ||
      q.answerIndex < 0 ||
      q.answerIndex >= q.options.length
    ) {
      throw new Error(
        `[${slug}.json] Question #${idx + 1} (id=${q.id}) has out-of-range answerIndex=${q.answerIndex}.`
      );
    }
  });
}

function extractSortNumber(slug: string): number {
  const match = slug.match(/quiz-(\d+)/i);
  return match ? Number.parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
}

function extractDisplayNumber(slug: string): string {
  const match = slug.match(/quiz-(\d+)/i);
  return match ? match[1] : slug;
}

function defaultSetLabel(slug: string): string {
  const num = extractSortNumber(slug);
  if (Number.isFinite(num) && num !== Number.MAX_SAFE_INTEGER) {
    return `Set ${String(num).padStart(2, '0')}`;
  }
  return slug;
}

const quizModules = import.meta.glob<{ default: RawQuizFile }>(
  '../data/quizzes/quiz-*.json',
  { eager: true }
);

export function loadAllQuizzes(): QuizData[] {
  const quizzes: QuizData[] = Object.entries(quizModules).map(([filePath, mod]) => {
    const fileName = filePath.split('/').pop() ?? '';
    const slug = fileName.replace(/\.json$/i, '');
    const raw = mod.default;

    validateQuiz(slug, raw);

    const total = raw.questions.length;
    const title = resolveTotalPlaceholder(raw.meta.title, total);
    const pageTitle = resolveTotalPlaceholder(raw.meta.pageTitle ?? raw.meta.title, total);
    const setLabel = raw.meta.setLabel?.trim() || defaultSetLabel(slug);

    const meta: QuizMeta = {
      lang: raw.meta.lang ?? 'zh-Hant',
      setLabel,
      pageTitle,
      title,
      subtitle: raw.meta.subtitle ?? '',
      footer: raw.meta.footer ?? '',
      category: raw.meta.category,
      description: raw.meta.description,
    };

    const ui: QuizUI = {
      ...DEFAULT_UI,
      ...(raw.ui ?? {}),
      optionLetters: raw.ui?.optionLetters ?? DEFAULT_UI.optionLetters,
    };

    return {
      slug,
      quizNumber: extractDisplayNumber(slug),
      meta,
      ui,
      questions: raw.questions,
    };
  });

  quizzes.sort((a, b) => {
    const numDiff = extractSortNumber(a.slug) - extractSortNumber(b.slug);
    if (numDiff !== 0) return numDiff;
    return a.slug.localeCompare(b.slug);
  });

  return quizzes;
}

/**
 * Link from the root summary page (`dist/index.html`) to a quiz page (`dist/<slug>/index.html`).
 */
export function getQuizHref(slug: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  if (import.meta.env.DEV) {
    return `${base}${slug}/`;
  }
  return `./${slug}/`;
}

/**
 * Link from inside a quiz page (`dist/<slug>/index.html`) to another quiz page (`dist/<targetSlug>/index.html`).
 */
export function getSiblingQuizHref(targetSlug: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  if (import.meta.env.DEV) {
    return `${base}${targetSlug}/`;
  }
  return `../${targetSlug}/`;
}

/**
 * Link from inside a quiz page (`dist/<slug>/index.html`) back to the summary page (`dist/index.html`).
 */
export function getHomeHref(): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  if (import.meta.env.DEV) {
    return base;
  }
  return '../';
}
