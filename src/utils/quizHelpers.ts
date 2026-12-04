import {
  EssayEvaluationResult,
  EssayQuestion,
  McqOption,
  McqQuestion,
  OptionLetter,
} from '../types/quiz';

export interface ShuffledMcqItem {
  question: McqQuestion;
  displayOptions: Array<{
    displayLetter: OptionLetter;
    originalId: OptionLetter;
    text: string;
  }>;
}

const LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildShuffledMcqItems(
  questions: McqQuestion[],
  shuffleQuestions: boolean,
  shuffleOptions: boolean
): ShuffledMcqItem[] {
  const orderedQuestions = shuffleQuestions ? shuffleArray(questions) : [...questions];
  return orderedQuestions.map((q) => {
    const orderedOptions: McqOption[] = shuffleOptions
      ? shuffleArray(q.options)
      : [...q.options];
    return {
      question: q,
      displayOptions: orderedOptions.map((opt, idx) => ({
        displayLetter: LETTERS[idx],
        originalId: opt.id,
        text: opt.text,
      })),
    };
  });
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function normalizeVietnamese(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFC')
    .replace(/[.,;:!?()"'“”‘’/\\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripDiacritics(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd');
}

export function evaluateEssayAnswer(
  question: EssayQuestion,
  answerText: string
): EssayEvaluationResult {
  const normalized = normalizeVietnamese(answerText);
  const asciiNormalized = stripDiacritics(normalized);
  const wordCount = countWords(answerText);

  const matchedPoints = [];
  const missingPoints = [];

  for (const point of question.keyPoints) {
    const matched = point.keywords.some((kw) => {
      const nKw = normalizeVietnamese(kw);
      const aKw = stripDiacritics(nKw);
      return normalized.includes(nKw) || asciiNormalized.includes(aKw);
    });
    if (matched) {
      matchedPoints.push(point);
    } else {
      missingPoints.push(point);
    }
  }

  let encouragement = '';
  const total = question.keyPoints.length;
  const hit = matchedPoints.length;

  if (wordCount < 12) {
    encouragement =
      'Bài viết còn hơi ngắn. Em hãy triển khai thêm các ý chi tiết và nêu ví dụ cụ thể để bài làm đầy đủ hơn nhé!';
  } else if (hit === total) {
    encouragement =
      'Rất tốt! Câu trả lời của em đã bao quát đầy đủ các ý trọng tâm của đề cương.';
  } else if (hit >= Math.ceil(total / 2)) {
    encouragement =
      'Khá tốt! Em đã nêu được phần lớn nội dung chính. Hãy bổ sung thêm các gợi ý còn thiếu bên dưới để hoàn thiện bài viết.';
  } else {
    encouragement =
      'Em đã có bước khởi đầu tốt. Hãy tham khảo các ý còn thiếu và đáp án gợi ý để củng cố thêm kiến thức nhé!';
  }

  return {
    matchedPoints,
    missingPoints,
    wordCount,
    evaluatedAt: new Date().toISOString(),
    encouragement,
  };
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationVietnamese(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}

export function getScoreFeedback(score: number): {
  label: string;
  comment: string;
  tone: 'emerald' | 'blue' | 'amber' | 'rose';
} {
  if (score >= 9) {
    return {
      label: 'Xuất sắc',
      comment: 'Xuất sắc! Bạn đã nắm vững kiến thức.',
      tone: 'emerald',
    };
  }
  if (score >= 8) {
    return {
      label: 'Rất tốt',
      comment: 'Rất tốt! Hãy tiếp tục phát huy.',
      tone: 'blue',
    };
  }
  if (score >= 6.5) {
    return {
      label: 'Khá tốt',
      comment: 'Khá tốt! Bạn đã nắm chắc phần lớn nội dung, hãy rà soát lại một vài câu còn sai nhé.',
      tone: 'blue',
    };
  }
  if (score >= 5) {
    return {
      label: 'Đạt yêu cầu',
      comment: 'Đạt yêu cầu! Bạn nên ôn tập kĩ hơn các bài học còn chưa vững để nâng cao điểm số.',
      tone: 'amber',
    };
  }
  return {
    label: 'Cần cố gắng',
    comment: 'Cần cố gắng hơn! Hãy quay lại phần Ôn tập trắc nghiệm để củng cố lại kiến thức cơ bản.',
    tone: 'rose',
  };
}
