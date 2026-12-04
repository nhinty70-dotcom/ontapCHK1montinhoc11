import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  User,
  XCircle,
} from 'lucide-react';
import { LESSONS } from '../data/questions';
import { ExamAttempt } from '../types/quiz';
import { formatDurationVietnamese, getScoreFeedback } from '../utils/quizHelpers';

interface ExamResultViewProps {
  attempt: ExamAttempt;
  onRetakeExam?: () => void;
  onGoToPractice?: () => void;
  onBackToHistory?: () => void;
}

export function ExamResultView({
  attempt,
  onRetakeExam,
  onGoToPractice,
  onBackToHistory,
}: ExamResultViewProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  const feedback = getScoreFeedback(attempt.score);
  const total = attempt.records.length || 35;
  const wrongAndSkipped = attempt.wrongCount + attempt.unansweredCount;

  // SVG Donut chart geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const correctStroke = total > 0 ? (attempt.correctCount / total) * circumference : 0;

  // Per-lesson accuracy breakdown
  const lessonBreakdown = LESSONS.map((lesson) => {
    const items = attempt.records.filter((r) => r.lessonId === lesson.id);
    const right = items.filter((r) => r.isCorrect).length;
    return {
      lesson,
      total: items.length,
      correct: right,
      percent: items.length > 0 ? Math.round((right / items.length) * 100) : 0,
    };
  }).filter((row) => row.total > 0);

  const filteredRecords = attempt.records.filter((r) => {
    if (reviewFilter === 'wrong') return !r.isCorrect;
    if (reviewFilter === 'correct') return r.isCorrect;
    return true;
  });

  const toneBannerStyles = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    blue: 'border-blue-200 bg-blue-50 text-blue-900',
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    rose: 'border-rose-200 bg-rose-50 text-rose-900',
  }[feedback.tone];

  return (
    <div className="space-y-8">
      {/* Top Score Summary & Student Info */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-blue-600">
              Kết quả bài kiểm tra thử{attempt.autoSubmitted ? ' · Tự động nộp khi hết giờ' : ''}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {attempt.studentName} · Lớp {attempt.studentClass}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span>Thí sinh: {attempt.studentName}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Nộp bài lúc{' '}
                {new Date(attempt.submittedAt).toLocaleString('vi-VN', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>Thời gian làm: {formatDurationVietnamese(attempt.durationSeconds)}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onBackToHistory && (
              <button
                type="button"
                onClick={onBackToHistory}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Quay lại lịch sử
              </button>
            )}
            {onGoToPractice && (
              <button
                type="button"
                onClick={onGoToPractice}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Ôn lại câu sai
              </button>
            )}
            {onRetakeExam && (
              <button
                type="button"
                onClick={onRetakeExam}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Làm bài mới</span>
              </button>
            )}
          </div>
        </div>

        {/* Feedback Banner */}
        <div className={`rounded-xl border p-4 flex items-start gap-3 ${toneBannerStyles}`}>
          <Award className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold">
              Xếp loại: {feedback.label} ({attempt.score.toFixed(2)}/10 điểm)
            </p>
            <p className="text-sm mt-0.5">{feedback.comment}</p>
          </div>
        </div>

        {/* Metrics + Donut Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Donut Chart */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row items-center gap-6 rounded-xl border border-slate-200 bg-slate-50/50 p-5">
            <div className="relative h-36 w-36 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 140 140" className="h-36 w-36 -rotate-90" aria-hidden="true">
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="14"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="14"
                  strokeDasharray={`${circumference} ${circumference}`}
                  strokeDashoffset={0}
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="14"
                  strokeDasharray={`${correctStroke} ${circumference}`}
                  strokeLinecap="butt"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {attempt.score.toFixed(2)}
                </span>
                <span className="text-xs text-slate-500">trên 10</span>
              </div>
            </div>

            <div className="space-y-2.5 text-sm w-full">
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className="h-3 w-3 rounded-sm bg-emerald-600 shrink-0" />
                  <span>Câu trả lời đúng</span>
                </span>
                <span className="font-bold text-emerald-700 tabular-nums">
                  {attempt.correctCount}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className="h-3 w-3 rounded-sm bg-rose-600 shrink-0" />
                  <span>Câu trả lời sai</span>
                </span>
                <span className="font-bold text-rose-700 tabular-nums">
                  {wrongAndSkipped}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-slate-600">Tỉ lệ chính xác</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {attempt.accuracyPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* 4 Numeric KPI Tiles */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Điểm số (thang 10)</p>
              <p className="mt-1 font-display text-3xl font-bold text-blue-600 tabular-nums">
                {attempt.score.toFixed(2)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Công thức: ({attempt.correctCount}/{total}) × 10
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Tỉ lệ chính xác</p>
              <p className="mt-1 font-display text-3xl font-bold text-slate-900 tabular-nums">
                {attempt.accuracyPercent}%
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {attempt.correctCount} trên {total} câu
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Số câu đúng / sai</p>
              <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                <span className="text-emerald-700">{attempt.correctCount}</span>
                <span className="text-slate-400 mx-1">/</span>
                <span className="text-rose-700">{wrongAndSkipped}</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {attempt.unansweredCount > 0
                  ? `Trong đó ${attempt.unansweredCount} câu bỏ trống`
                  : 'Đã trả lời đủ toàn bộ câu hỏi'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Thời gian hoàn thành</p>
              <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                {formatDurationVietnamese(attempt.durationSeconds)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Giới hạn tham chiếu: 45 phút
              </p>
            </div>
          </div>
        </div>

        {/* Lesson Breakdown Bar Chart */}
        <div className="space-y-3 pt-2">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Biểu đồ kết quả theo từng bài học
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {lessonBreakdown.map(({ lesson, total: lTotal, correct: lRight, percent }) => (
              <div
                key={lesson.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 truncate">
                    {lesson.code}. {lesson.title}
                  </span>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums shrink-0">
                    {lRight}/{lTotal} ({percent}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      percent >= 80
                        ? 'bg-emerald-600'
                        : percent >= 50
                        ? 'bg-blue-600'
                        : 'bg-rose-600'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Answer Review */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Chi tiết bài làm đã nộp
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Bài làm đã được khóa và chấm điểm. Xem lại đáp án đúng và giải thích từng câu bên dưới.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                reviewFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả ({attempt.records.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                reviewFilter === 'wrong'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Câu sai ({wrongAndSkipped})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('correct')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                reviewFilter === 'correct'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Câu đúng ({attempt.correctCount})
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {filteredRecords.map((rec, idx) => {
            const lesson = LESSONS.find((l) => l.id === rec.lessonId);
            return (
              <div
                key={`${rec.questionId}-${idx}`}
                className={`rounded-xl border p-4 space-y-2 ${
                  rec.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/30'
                    : 'border-rose-200 bg-rose-50/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">
                      Câu gốc #{rec.questionId}
                      {lesson ? ` · ${lesson.code}: ${lesson.title}` : ''}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      {rec.questionText}
                    </p>
                  </div>
                  {rec.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Đúng</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0">
                      <XCircle className="h-4 w-4" />
                      <span>Sai</span>
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm space-y-1 pt-1">
                  <p className={rec.isCorrect ? 'text-emerald-800' : 'text-rose-800'}>
                    <span className="font-semibold">Bạn đã chọn: </span>
                    {rec.selectedOptionText ?? 'Chưa trả lời'}
                  </p>
                  {!rec.isCorrect && (
                    <p className="text-emerald-800">
                      <span className="font-semibold">Đáp án đúng: </span>
                      {rec.correctOptionText}
                    </p>
                  )}
                  <p className="text-slate-600 pt-0.5">
                    <span className="font-semibold text-slate-700">Giải thích: </span>
                    {rec.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
