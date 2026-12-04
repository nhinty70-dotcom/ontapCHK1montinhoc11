import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flag,
  Send,
} from 'lucide-react';
import { ExamAttempt, ExamAnswerRecord, McqQuestion, OptionLetter } from '../types/quiz';
import {
  buildShuffledMcqItems,
  formatDuration,
  ShuffledMcqItem,
} from '../utils/quizHelpers';
import { ExamResultView } from './ExamResultView';

const EXAM_TIME_LIMIT_SECONDS = 45 * 60;

type ExamStage = 'setup' | 'running' | 'result';

interface MockExamModuleProps {
  mcqs: McqQuestion[];
  onSaveAttempt: (attempt: ExamAttempt) => void;
  onGoToPractice: () => void;
}

export function MockExamModule({
  mcqs,
  onSaveAttempt,
  onGoToPractice,
}: MockExamModuleProps) {
  const [stage, setStage] = useState<ExamStage>('setup');

  // Step 1: Student info
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [timerEnabled, setTimerEnabled] = useState(true);

  // Step 2: Running exam state
  const [examItems, setExamItems] = useState<ShuffledMcqItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptionLetter>>({});
  const [flaggedIds, setFlaggedIds] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_TIME_LIMIT_SECONDS);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Step 3: Submission dialogs & locked flag
  const [missingWarningCount, setMissingWarningCount] = useState<number | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [submittedAttempt, setSubmittedAttempt] = useState<ExamAttempt | null>(null);

  const hasSubmittedRef = useRef(false);

  const isSetupValid =
    studentName.trim().length > 0 && studentClass.trim().length > 0;

  const finalizeAndSubmit = useCallback(
    (autoSubmitted: boolean) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      let correctCount = 0;
      let wrongCount = 0;
      let unansweredCount = 0;

      const records: ExamAnswerRecord[] = examItems.map((item) => {
        const chosenId = answers[item.question.id] ?? null;
        const chosenOpt = item.displayOptions.find((o) => o.originalId === chosenId);
        const correctOpt = item.displayOptions.find(
          (o) => o.originalId === item.question.correctAnswer
        );
        const isCorrect =
          chosenId !== null && chosenId === item.question.correctAnswer;

        if (chosenId === null) {
          unansweredCount += 1;
        } else if (isCorrect) {
          correctCount += 1;
        } else {
          wrongCount += 1;
        }

        return {
          questionId: item.question.id,
          questionText: item.question.question,
          lessonId: item.question.lessonId,
          selectedOptionId: chosenId,
          selectedOptionText: chosenOpt
            ? `${chosenOpt.displayLetter}. ${chosenOpt.text}`
            : null,
          correctOptionId: item.question.correctAnswer,
          correctOptionText: correctOpt
            ? `${correctOpt.displayLetter}. ${correctOpt.text}`
            : item.question.correctAnswer,
          isCorrect,
          explanation: item.question.explanation,
        };
      });

      const total = examItems.length || 35;
      const rawScore = (correctCount / total) * 10;
      const score = Math.round(rawScore * 100) / 100;
      const accuracyPercent = Math.round((correctCount / total) * 100);

      const attempt: ExamAttempt = {
        id: `exam_${Date.now()}`,
        studentName: studentName.trim(),
        studentClass: studentClass.trim(),
        submittedAt: new Date().toISOString(),
        durationSeconds: elapsedSeconds,
        timeLimitSeconds: timerEnabled ? EXAM_TIME_LIMIT_SECONDS : 0,
        score,
        correctCount,
        wrongCount,
        unansweredCount,
        accuracyPercent,
        autoSubmitted,
        records,
      };

      onSaveAttempt(attempt);
      setSubmittedAttempt(attempt);
      setShowConfirmModal(false);
      setMissingWarningCount(null);
      setStage('result');
    },
    [
      answers,
      elapsedSeconds,
      examItems,
      onSaveAttempt,
      studentClass,
      studentName,
      timerEnabled,
    ]
  );

  // Countdown & elapsed timer
  useEffect(() => {
    if (stage !== 'running') return;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timerEnabled) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [stage, timerEnabled]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (stage === 'running' && timerEnabled && secondsLeft === 0 && !hasSubmittedRef.current) {
      finalizeAndSubmit(true);
    }
  }, [stage, timerEnabled, secondsLeft, finalizeAndSubmit]);

  const handleStartExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSetupValid) return;

    hasSubmittedRef.current = false;
    const shuffled = buildShuffledMcqItems(mcqs, true, true);
    setExamItems(shuffled);
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setSecondsLeft(EXAM_TIME_LIMIT_SECONDS);
    setElapsedSeconds(0);
    setMissingWarningCount(null);
    setShowConfirmModal(false);
    setSubmittedAttempt(null);
    setStage('running');
  };

  const answeredCount = useMemo(() => {
    return examItems.filter((item) => answers[item.question.id] !== undefined).length;
  }, [examItems, answers]);

  const totalQuestions = examItems.length;
  const progressPercent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  const handleSelectOption = (questionId: number, originalId: OptionLetter) => {
    if (hasSubmittedRef.current) return;
    setAnswers((prev) => ({ ...prev, [questionId]: originalId }));
    setMissingWarningCount(null);
  };

  const handleToggleFlag = (questionId: number) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleRequestSubmit = () => {
    const missing = totalQuestions - answeredCount;
    if (missing > 0) {
      setMissingWarningCount(missing);
      return;
    }
    setShowConfirmModal(true);
  };

  const jumpToFirstUnanswered = () => {
    const idx = examItems.findIndex((item) => answers[item.question.id] === undefined);
    if (idx !== -1) {
      setCurrentIndex(idx);
    }
    setMissingWarningCount(null);
  };

  const handleResetToSetup = () => {
    hasSubmittedRef.current = false;
    setSubmittedAttempt(null);
    setStage('setup');
  };

  if (stage === 'result' && submittedAttempt) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <ExamResultView
          attempt={submittedAttempt}
          onRetakeExam={handleResetToSetup}
          onGoToPractice={onGoToPractice}
        />
      </div>
    );
  }

  if (stage === 'setup') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-1">
              <ClipboardList className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Kiểm tra thử cuối học kì I
            </h1>
            <p className="text-sm text-slate-600">
              Vui lòng điền đầy đủ thông tin thí sinh trước khi bắt đầu làm bài kiểm tra.
            </p>
          </div>

          {/* Exam Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Số câu hỏi</p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                {mcqs.length} câu
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Thang điểm</p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                10 điểm
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Hình thức</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900">
                Chọn 1 đáp án đúng
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <p className="text-xs text-slate-500">Thời gian gợi ý</p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                45 phút
              </p>
            </div>
          </div>

          {/* Student Info Form */}
          <form onSubmit={handleStartExam} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="student-name"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Họ và tên <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="student-class"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Lớp <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-class"
                  type="text"
                  required
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  placeholder="Ví dụ: 11A1"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-blue-600"
                />
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={timerEnabled}
                onChange={(e) => setTimerEnabled(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              <span className="text-sm text-slate-700">
                <span className="font-semibold text-slate-900">
                  Bật giới hạn thời gian 45 phút
                </span>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Đồng hồ đếm ngược sẽ tự động nộp bài khi hết 45 phút (các câu chưa làm được tính là sai).
                </span>
              </span>
            </label>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Thứ tự câu hỏi và các phương án sẽ được xáo trộn ngẫu nhiên khi bắt đầu.
              </p>
              <button
                type="submit"
                disabled={!isSetupValid}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <span>Bắt đầu kiểm tra</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Running Exam Stage
  const currentItem = examItems[currentIndex];
  const selectedOriginalId = currentItem
    ? answers[currentItem.question.id]
    : undefined;
  const isFlagged = currentItem
    ? flaggedIds.includes(currentItem.question.id)
    : false;
  const isTimeLow = timerEnabled && secondsLeft <= 300;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Top Exam Status Bar (No score, no right/wrong indicators!) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Thí sinh: <span className="font-semibold text-slate-900">{studentName}</span> · Lớp{' '}
              <span className="font-semibold text-slate-900">{studentClass}</span>
            </p>
            <p className="font-display text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
              Đã hoàn thành: {answeredCount}/{totalQuestions} câu ({progressPercent}%)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-mono text-sm sm:text-base font-semibold tabular-nums ${
                isTimeLow
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-slate-50 text-slate-900'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>
                {timerEnabled
                  ? formatDuration(secondsLeft)
                  : `Đã làm: ${formatDuration(elapsedSeconds)}`}
              </span>
            </div>

            <button
              type="button"
              onClick={handleRequestSubmit}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-transform duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Warning Banner if student tries to submit before answering all 35 */}
      {missingWarningCount !== null && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-amber-900">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold">
                Còn {missingWarningCount} câu hỏi chưa trả lời!
              </p>
              <p className="text-amber-800">
                Vui lòng quay lại hoàn thành đủ {totalQuestions}/{totalQuestions} câu trước khi nộp bài.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={jumpToFirstUnanswered}
            className="px-4 py-2 rounded-lg bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 whitespace-nowrap shrink-0 transition-colors"
          >
            Đi tới câu chưa làm
          </button>
        </div>
      )}

      {/* Split Workspace: Question Panel + 35-Cell Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Question Stage */}
        {currentItem && (
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-600 tabular-nums">
                  Câu hỏi {currentIndex + 1} / {totalQuestions}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {currentItem.question.question}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleToggleFlag(currentItem.question.id)}
                aria-pressed={isFlagged}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isFlagged
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{isFlagged ? 'Đã gắn cờ' : 'Xem lại'}</span>
              </button>
            </div>

            <div className="space-y-3" role="radiogroup" aria-label="Chọn một đáp án">
              {currentItem.displayOptions.map((opt) => {
                const isSelected = selectedOriginalId === opt.originalId;
                return (
                  <button
                    key={opt.displayLetter}
                    type="button"
                    onClick={() =>
                      handleSelectOption(currentItem.question.id, opt.originalId)
                    }
                    className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-slate-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-bold shrink-0 ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {opt.displayLetter}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed flex-1 pt-0.5">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Câu trước</span>
              </button>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  <span>Hoàn tất & Nộp bài</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Right: 35-Cell Navigation Board */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              Bảng điều hướng câu hỏi
            </h3>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {answeredCount}/{totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {examItems.map((item, idx) => {
              const isAnswered = answers[item.question.id] !== undefined;
              const isItemFlagged = flaggedIds.includes(item.question.id);
              const isCurrent = idx === currentIndex;

              let cellClass =
                'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200';
              if (isItemFlagged) {
                cellClass =
                  'bg-amber-100 border-amber-400 text-amber-900 hover:bg-amber-200';
              } else if (isAnswered) {
                cellClass =
                  'bg-blue-600 border-blue-600 text-white hover:bg-blue-700';
              }

              return (
                <button
                  key={item.question.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Câu ${idx + 1}${isAnswered ? ', đã trả lời' : ', chưa trả lời'}${
                    isItemFlagged ? ', cần xem lại' : ''
                  }`}
                  className={`relative h-9 rounded-lg border text-xs font-semibold tabular-nums transition-colors ${cellClass} ${
                    isCurrent ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                  {isItemFlagged && (
                    <Flag
                      aria-hidden="true"
                      className="h-2.5 w-2.5 absolute top-0.5 right-0.5 text-amber-700 fill-amber-500"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Color Legend */}
          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-sm bg-slate-200 border border-slate-300 shrink-0" />
              <span>Màu xám: Câu chưa trả lời</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-sm bg-blue-600 shrink-0" />
              <span>Màu xanh dương: Câu đã trả lời</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-sm bg-amber-100 border border-amber-400 flex items-center justify-center shrink-0">
                <Flag className="h-2.5 w-2.5 text-amber-700" />
              </span>
              <span>Màu vàng / lá cờ: Câu cần xem lại</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2
                  id="confirm-submit-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Xác nhận nộp bài kiểm tra
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Bạn đã hoàn thành {answeredCount}/{totalQuestions} câu hỏi. Bạn có chắc chắn muốn nộp bài không?
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Kiểm tra lại
              </button>
              <button
                type="button"
                onClick={() => finalizeAndSubmit(false)}
                className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
