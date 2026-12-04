import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Trophy,
  XCircle,
} from 'lucide-react';
import { LESSONS } from '../data/questions';
import {
  McqQuestion,
  OptionLetter,
  PracticeProgress,
  QuestionAttemptStatus,
} from '../types/quiz';
import { buildShuffledMcqItems, ShuffledMcqItem } from '../utils/quizHelpers';

type PracticeMode = 'all' | 'lesson' | 'wrong' | 'flagged';

interface PracticeModuleProps {
  mcqs: McqQuestion[];
  initialLessonId?: string | null;
  progress: PracticeProgress;
  onRecordAnswer: (questionId: number, status: QuestionAttemptStatus) => void;
  onToggleFlag: (questionId: number) => void;
  onCompleteSession: () => void;
  onGoToExam: () => void;
}

export function PracticeModule({
  mcqs,
  initialLessonId,
  progress,
  onRecordAnswer,
  onToggleFlag,
  onCompleteSession,
  onGoToExam,
}: PracticeModuleProps) {
  const [mode, setMode] = useState<PracticeMode>(initialLessonId ? 'lesson' : 'all');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId || LESSONS[0].id
  );
  const [shuffleEnabled, setShuffleEnabled] = useState<boolean>(false);
  const [sessionNonce, setSessionNonce] = useState<number>(0);

  // Sync if parent navigates directly to a specific lesson
  useEffect(() => {
    if (initialLessonId) {
      setMode('lesson');
      setSelectedLessonId(initialLessonId);
      setSessionNonce((n) => n + 1);
    }
  }, [initialLessonId]);

  // Snapshot wrong / flagged question ids at session start so answering doesn't yank items mid-session
  const filteredSourceQuestions = useMemo(() => {
    if (mode === 'lesson') {
      return mcqs.filter((q) => q.lessonId === selectedLessonId);
    }
    if (mode === 'wrong') {
      return mcqs.filter((q) => progress.statusByQuestionId[q.id] === 'wrong');
    }
    if (mode === 'flagged') {
      return mcqs.filter((q) => progress.flaggedIds.includes(q.id));
    }
    return mcqs;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mcqs, mode, selectedLessonId, sessionNonce]);

  const sessionItems: ShuffledMcqItem[] = useMemo(() => {
    return buildShuffledMcqItems(
      filteredSourceQuestions,
      shuffleEnabled,
      shuffleEnabled
    );
  }, [filteredSourceQuestions, shuffleEnabled]);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [sessionAnswers, setSessionAnswers] = useState<
    Record<number, OptionLetter>
  >({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  // Reset session state whenever source deck changes
  useEffect(() => {
    setCurrentIndex(0);
    setSessionAnswers({});
    setShowSummary(false);
  }, [sessionItems]);

  const currentItem = sessionItems[currentIndex];
  const currentSelectedOriginalId = currentItem
    ? sessionAnswers[currentItem.question.id]
    : undefined;
  const isAnswered = currentSelectedOriginalId !== undefined;

  const sessionStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const item of sessionItems) {
      const chosen = sessionAnswers[item.question.id];
      if (!chosen) {
        unanswered += 1;
      } else if (chosen === item.question.correctAnswer) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }
    return {
      total: sessionItems.length,
      correct,
      wrong,
      unanswered,
      answered: correct + wrong,
    };
  }, [sessionItems, sessionAnswers]);

  const progressPercent =
    sessionStats.total > 0
      ? Math.round((sessionStats.answered / sessionStats.total) * 100)
      : 0;

  const handleSelectOption = (originalId: OptionLetter) => {
    if (!currentItem || isAnswered) return;
    const qId = currentItem.question.id;
    const isCorrect = originalId === currentItem.question.correctAnswer;
    const nextAnswers = { ...sessionAnswers, [qId]: originalId };
    setSessionAnswers(nextAnswers);
    onRecordAnswer(qId, isCorrect ? 'correct' : 'wrong');

    if (Object.keys(nextAnswers).length === sessionItems.length) {
      onCompleteSession();
    }
  };

  const handleStartMode = (nextMode: PracticeMode) => {
    setMode(nextMode);
    setSessionNonce((n) => n + 1);
  };

  const handleRestartWrong = () => {
    setMode('wrong');
    setSessionNonce((n) => n + 1);
  };

  const handleRestartCurrent = () => {
    setSessionNonce((n) => n + 1);
  };

  const totalWrongOverall = mcqs.filter(
    (q) => progress.statusByQuestionId[q.id] === 'wrong'
  ).length;
  const totalFlaggedOverall = progress.flaggedIds.length;

  const currentLesson = currentItem
    ? LESSONS.find((l) => l.id === currentItem.question.lessonId)
    : undefined;

  const correctDisplayOption = currentItem?.displayOptions.find(
    (opt) => opt.originalId === currentItem.question.correctAnswer
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header & Mode Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Ôn tập trắc nghiệm
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Chọn phương án để kiểm tra kết quả và xem lời giải thích kiến thức ngay lập tức.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Chế độ ôn tập"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'all'}
              onClick={() => handleStartMode('all')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                mode === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả ({mcqs.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'lesson'}
              onClick={() => handleStartMode('lesson')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                mode === 'lesson'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Theo bài học
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'wrong'}
              onClick={() => handleStartMode('wrong')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors tabular-nums ${
                mode === 'wrong'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Câu sai ({totalWrongOverall})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'flagged'}
              onClick={() => handleStartMode('flagged')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors tabular-nums ${
                mode === 'flagged'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Đánh dấu ({totalFlaggedOverall})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShuffleEnabled((prev) => !prev)}
            aria-pressed={shuffleEnabled}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              shuffleEnabled
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Shuffle className="h-4 w-4" />
            <span>Xáo trộn đề & đáp án</span>
          </button>
        </div>
      </div>

      {/* Lesson Filter Bar when mode === 'lesson' */}
      {mode === 'lesson' && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <label
            htmlFor="lesson-select"
            className="text-sm font-semibold text-slate-800 whitespace-nowrap"
          >
            Chọn bài học:
          </label>
          <select
            id="lesson-select"
            value={selectedLessonId}
            onChange={(e) => {
              setSelectedLessonId(e.target.value);
              setSessionNonce((n) => n + 1);
            }}
            className="w-full sm:max-w-lg rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-2 focus:outline-blue-600"
          >
            {LESSONS.map((lesson) => {
              const count = mcqs.filter((q) => q.lessonId === lesson.id).length;
              return (
                <option key={lesson.id} value={lesson.id}>
                  {lesson.code}. {lesson.title} ({count} câu)
                </option>
              );
            })}
          </select>
        </div>
      )}

      {/* Empty State for Wrong / Flagged Mode */}
      {sessionItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-4">
          <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {mode === 'wrong'
                ? 'Hiện chưa có câu trả lời sai nào!'
                : 'Chưa có câu hỏi nào được đánh dấu xem lại.'}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {mode === 'wrong'
                ? 'Bạn đang làm rất tốt! Hãy ôn tập toàn bộ 35 câu hoặc thử sức với bài kiểm tra thử 45 phút.'
                : 'Trong lúc ôn tập, nhấn nút Đánh dấu xem lại ở mỗi câu hỏi để lưu nhanh tại đây.'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleStartMode('all')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Ôn tập toàn bộ 35 câu
            </button>
            <button
              type="button"
              onClick={onGoToExam}
              className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              Làm bài kiểm tra thử
            </button>
          </div>
        </div>
      ) : showSummary ? (
        /* Session Summary Panel */
        <div className="rounded-2xl border border-slate-200 bg-white p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Trophy className="h-7 w-7" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Hoàn thành lượt ôn tập!
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {sessionStats.correct === sessionStats.total
                    ? 'Tuyệt vời! Bạn đã trả lời chính xác 100% các câu hỏi trong phiên này.'
                    : 'Bạn đã hoàn thành tất cả câu hỏi. Hãy rà soát lại các câu sai để ghi nhớ thật chắc nhé!'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500">Số câu đúng</p>
              <p className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
                {sessionStats.correct}/{sessionStats.total}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500">Số câu sai</p>
              <p className="mt-1 font-display text-2xl font-bold text-rose-700 tabular-nums">
                {sessionStats.wrong}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500">Tỉ lệ chính xác</p>
              <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                {sessionStats.total > 0
                  ? Math.round((sessionStats.correct / sessionStats.total) * 100)
                  : 0}
                %
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {sessionStats.wrong > 0 && (
              <button
                type="button"
                onClick={handleRestartWrong}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Làm lại các câu sai ({totalWrongOverall})</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleRestartCurrent}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ôn lại lượt này</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSummary(false)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              Xem lại từng câu
            </button>
            <button
              type="button"
              onClick={onGoToExam}
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Thử sức Kiểm tra thử
            </button>
          </div>
        </div>
      ) : (
        /* Main Split Workspace: Question Stage + Side Navigator */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Active Question */}
          <div className="lg:col-span-8 space-y-5">
            {/* Progress & Counters Strip */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm tabular-nums">
                <span className="font-semibold text-slate-900">
                  Tiến độ: {sessionStats.answered}/{sessionStats.total} câu ({progressPercent}%)
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-emerald-700 font-medium">
                    Đúng: {sessionStats.correct}
                  </span>
                  <span className="text-rose-700 font-medium">
                    Sai: {sessionStats.wrong}
                  </span>
                  <span className="text-slate-500">
                    Chưa làm: {sessionStats.unanswered}
                  </span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-transform duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            {currentItem && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">
                      Câu {currentIndex + 1}/{sessionItems.length}
                      {shuffleEnabled ? ` (Câu gốc số ${currentItem.question.id})` : ''}
                      {' · '}
                      {currentLesson ? `${currentLesson.code}: ${currentLesson.title}` : ''}
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {currentItem.question.question}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFlag(currentItem.question.id)}
                    aria-pressed={progress.flaggedIds.includes(currentItem.question.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      progress.flaggedIds.includes(currentItem.question.id)
                        ? 'border-amber-400 bg-amber-50 text-amber-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>
                      {progress.flaggedIds.includes(currentItem.question.id)
                        ? 'Đã đánh dấu'
                        : 'Xem lại'}
                    </span>
                  </button>
                </div>

                {/* 4 Options */}
                <div className="space-y-3" role="radiogroup" aria-label="Các phương án trả lời">
                  {currentItem.displayOptions.map((opt) => {
                    const isSelected = currentSelectedOriginalId === opt.originalId;
                    const isCorrectOption =
                      opt.originalId === currentItem.question.correctAnswer;

                    let cardStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                    let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-950';
                        badgeStyle =
                          'bg-emerald-600 text-white border-emerald-600';
                      } else if (isSelected && !isCorrectOption) {
                        cardStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                        badgeStyle = 'bg-rose-600 text-white border-rose-600';
                      } else {
                        cardStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
                        badgeStyle = 'bg-slate-100 text-slate-400 border-slate-200';
                      }
                    }

                    return (
                      <button
                        key={opt.displayLetter}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(opt.originalId)}
                        className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${cardStyle} ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-bold shrink-0 ${badgeStyle}`}
                        >
                          {opt.displayLetter}
                        </span>
                        <span className="text-sm sm:text-base leading-relaxed flex-1 pt-0.5">
                          {opt.text}
                        </span>
                        {isAnswered && isCorrectOption && (
                          <CheckCircle2
                            className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                            aria-label="Đáp án đúng"
                          />
                        )}
                        {isAnswered && isSelected && !isCorrectOption && (
                          <XCircle
                            className="h-5 w-5 text-rose-600 shrink-0 mt-0.5"
                            aria-label="Phương án sai"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback & Explanation */}
                {isAnswered && (
                  <div
                    className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
                      currentSelectedOriginalId === currentItem.question.correctAnswer
                        ? 'border-emerald-200 bg-emerald-50/70'
                        : 'border-rose-200 bg-rose-50/70'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {currentSelectedOriginalId ===
                      currentItem.question.correctAnswer ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                          <p className="text-sm font-bold text-emerald-800">
                            Chính xác! Bạn làm rất tốt!
                          </p>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-rose-700 shrink-0" />
                          <p className="text-sm font-bold text-rose-800">
                            Chưa chính xác. Đáp án đúng là:{' '}
                            {correctDisplayOption?.displayLetter}.{' '}
                            {correctDisplayOption?.text}
                          </p>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      <span className="font-semibold">Giải thích: </span>
                      {currentItem.question.explanation}
                    </p>
                  </div>
                )}

                {/* Prev / Next Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Câu trước</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {sessionStats.answered === sessionStats.total && (
                      <button
                        type="button"
                        onClick={() => setShowSummary(true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
                      >
                        Xem tổng kết
                      </button>
                    )}

                    {currentIndex < sessionItems.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentIndex((i) =>
                            Math.min(sessionItems.length - 1, i + 1)
                          )
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                      >
                        <span>Câu tiếp theo</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowSummary(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                      >
                        <span>Tổng kết phiên ôn</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Deck: Question Grid & Actions */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Danh sách câu hỏi
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {sessionItems.length} câu
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {sessionItems.map((item, idx) => {
                  const chosen = sessionAnswers[item.question.id];
                  const isCurrent = idx === currentIndex;
                  const isFlagged = progress.flaggedIds.includes(item.question.id);
                  const isRight =
                    chosen !== undefined && chosen === item.question.correctAnswer;
                  const isWrong =
                    chosen !== undefined && chosen !== item.question.correctAnswer;

                  let btnClass =
                    'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
                  if (isRight) {
                    btnClass = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (isWrong) {
                    btnClass = 'bg-rose-600 text-white border-rose-600';
                  } else if (isFlagged) {
                    btnClass = 'bg-amber-100 text-amber-900 border-amber-400';
                  }

                  return (
                    <button
                      key={item.question.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Chuyển đến câu ${idx + 1}`}
                      className={`relative h-9 rounded-lg border text-xs font-semibold tabular-nums transition-colors ${btnClass} ${
                        isCurrent ? 'ring-2 ring-blue-600 ring-offset-1' : ''
                      }`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-500 border border-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-emerald-600 shrink-0" />
                  <span>Trả lời đúng</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-rose-600 shrink-0" />
                  <span>Trả lời sai</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-slate-200 shrink-0" />
                  <span>Chưa trả lời</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-amber-400 shrink-0" />
                  <span>Cần xem lại</span>
                </div>
              </div>

              {totalWrongOverall > 0 && mode !== 'wrong' && (
                <button
                  type="button"
                  onClick={handleRestartWrong}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Làm lại các câu sai ({totalWrongOverall})</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
