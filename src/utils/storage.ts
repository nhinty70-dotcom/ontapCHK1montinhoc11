import {
  DEFAULT_ESSAY_QUESTIONS,
  DEFAULT_MCQ_QUESTIONS,
} from '../data/questions';
import {
  EssayDraft,
  EssayQuestion,
  ExamAttempt,
  McqQuestion,
  PracticeProgress,
} from '../types/quiz';

const KEYS = {
  practice: 'tin11_practice_progress_v1',
  essays: 'tin11_essay_drafts_v1',
  exams: 'tin11_exam_history_v1',
  customBank: 'tin11_custom_bank_v1',
};

const DEFAULT_PRACTICE: PracticeProgress = {
  statusByQuestionId: {},
  flaggedIds: [],
  totalSessionsCompleted: 0,
};

export function loadPracticeProgress(): PracticeProgress {
  try {
    const raw = localStorage.getItem(KEYS.practice);
    if (!raw) return { ...DEFAULT_PRACTICE };
    const parsed = JSON.parse(raw) as Partial<PracticeProgress>;
    return {
      statusByQuestionId: parsed.statusByQuestionId ?? {},
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      totalSessionsCompleted: parsed.totalSessionsCompleted ?? 0,
    };
  } catch {
    return { ...DEFAULT_PRACTICE };
  }
}

export function savePracticeProgress(progress: PracticeProgress): void {
  try {
    localStorage.setItem(KEYS.practice, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadEssayDrafts(): Record<number, EssayDraft> {
  try {
    const raw = localStorage.getItem(KEYS.essays);
    if (!raw) return {};
    return JSON.parse(raw) as Record<number, EssayDraft>;
  } catch {
    return {};
  }
}

export function saveEssayDrafts(drafts: Record<number, EssayDraft>): void {
  try {
    localStorage.setItem(KEYS.essays, JSON.stringify(drafts));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadExamHistory(): ExamAttempt[] {
  try {
    const raw = localStorage.getItem(KEYS.exams);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExamAttempt(attempt: ExamAttempt): ExamAttempt[] {
  const existing = loadExamHistory();
  const updated = [attempt, ...existing];
  try {
    localStorage.setItem(KEYS.exams, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearExamHistory(): void {
  try {
    localStorage.removeItem(KEYS.exams);
  } catch {
    // Ignore
  }
}

export interface QuestionBankBundle {
  mcqs: McqQuestion[];
  essays: EssayQuestion[];
  sourceLabel: string;
}

export function loadQuestionBank(): QuestionBankBundle {
  try {
    const raw = localStorage.getItem(KEYS.customBank);
    if (!raw) {
      return {
        mcqs: DEFAULT_MCQ_QUESTIONS,
        essays: DEFAULT_ESSAY_QUESTIONS,
        sourceLabel: 'Đề cương Tin học 11 HKI – Kết nối tri thức (Chính thức)',
      };
    }
    const parsed = JSON.parse(raw) as Partial<QuestionBankBundle>;
    if (Array.isArray(parsed.mcqs) && parsed.mcqs.length > 0) {
      return {
        mcqs: parsed.mcqs,
        essays:
          Array.isArray(parsed.essays) && parsed.essays.length > 0
            ? parsed.essays
            : DEFAULT_ESSAY_QUESTIONS,
        sourceLabel: parsed.sourceLabel || 'Đề cương đã nhập',
      };
    }
  } catch {
    // Fall back to default
  }
  return {
    mcqs: DEFAULT_MCQ_QUESTIONS,
    essays: DEFAULT_ESSAY_QUESTIONS,
    sourceLabel: 'Đề cương Tin học 11 HKI – Kết nối tri thức (Chính thức)',
  };
}

export function saveCustomQuestionBank(bundle: QuestionBankBundle): void {
  try {
    localStorage.setItem(KEYS.customBank, JSON.stringify(bundle));
  } catch {
    // Ignore
  }
}

export function resetToDefaultQuestionBank(): QuestionBankBundle {
  try {
    localStorage.removeItem(KEYS.customBank);
  } catch {
    // Ignore
  }
  return {
    mcqs: DEFAULT_MCQ_QUESTIONS,
    essays: DEFAULT_ESSAY_QUESTIONS,
    sourceLabel: 'Đề cương Tin học 11 HKI – Kết nối tri thức (Chính thức)',
  };
}

export function resetAllStudyData(): void {
  try {
    localStorage.removeItem(KEYS.practice);
    localStorage.removeItem(KEYS.essays);
    localStorage.removeItem(KEYS.exams);
  } catch {
    // Ignore
  }
}
