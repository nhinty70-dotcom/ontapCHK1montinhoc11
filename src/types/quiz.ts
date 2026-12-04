export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface LessonInfo {
  id: string;
  code: string;
  title: string;
}

export interface McqOption {
  id: OptionLetter;
  text: string;
}

export interface McqQuestion {
  id: number;
  lessonId: string;
  question: string;
  options: McqOption[];
  correctAnswer: OptionLetter;
  explanation: string;
}

export interface EssayKeyPoint {
  id: string;
  title: string;
  keywords: string[];
  hint: string;
}

export interface EssayQuestion {
  id: number;
  lessonId: string;
  title: string;
  prompt: string;
  keyPoints: EssayKeyPoint[];
  sampleAnswer: string;
}

export type QuestionAttemptStatus = 'correct' | 'wrong' | 'unanswered';

export interface PracticeProgress {
  statusByQuestionId: Record<number, QuestionAttemptStatus>;
  flaggedIds: number[];
  totalSessionsCompleted: number;
}

export interface EssayEvaluationResult {
  matchedPoints: EssayKeyPoint[];
  missingPoints: EssayKeyPoint[];
  wordCount: number;
  evaluatedAt: string;
  encouragement: string;
}

export interface EssayDraft {
  text: string;
  updatedAt: string;
  lastEvaluation?: EssayEvaluationResult;
}

export interface ExamAnswerRecord {
  questionId: number;
  questionText: string;
  lessonId: string;
  selectedOptionId: OptionLetter | null;
  selectedOptionText: string | null;
  correctOptionId: OptionLetter;
  correctOptionText: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ExamAttempt {
  id: string;
  studentName: string;
  studentClass: string;
  submittedAt: string;
  durationSeconds: number;
  timeLimitSeconds: number;
  score: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  autoSubmitted: boolean;
  records: ExamAnswerRecord[];
}

export type AppView = 'home' | 'practice' | 'essay' | 'exam' | 'history';
