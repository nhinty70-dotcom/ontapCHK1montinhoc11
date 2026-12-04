import { useRef, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileUp,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { LESSONS } from '../data/questions';
import {
  EssayDraft,
  EssayQuestion,
  ExamAttempt,
  McqQuestion,
  PracticeProgress,
} from '../types/quiz';
import { formatDurationVietnamese } from '../utils/quizHelpers';
import { parseDocxToQuestionBank } from '../utils/docxImporter';
import { ExamResultView } from './ExamResultView';

interface HistoryModuleProps {
  mcqs: McqQuestion[];
  essays: EssayQuestion[];
  bankSourceLabel: string;
  practiceProgress: PracticeProgress;
  essayDrafts: Record<number, EssayDraft>;
  examHistory: ExamAttempt[];
  onStartExam: () => void;
  onPracticeLesson: (lessonId: string) => void;
  onImportDocxBank: (mcqs: McqQuestion[], fileName: string) => void;
  onResetDefaultBank: () => void;
  onClearAllData: () => void;
}

export function HistoryModule({
  mcqs,
  essays,
  bankSourceLabel,
  practiceProgress,
  essayDrafts,
  examHistory,
  onStartExam,
  onPracticeLesson,
  onImportDocxBank,
  onResetDefaultBank,
  onClearAllData,
}: HistoryModuleProps) {
  const [selectedAttempt, setSelectedAttempt] = useState<ExamAttempt | null>(null);
  const [importStatus, setImportStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (selectedAttempt) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <ExamResultView
          attempt={selectedAttempt}
          onBackToHistory={() => setSelectedAttempt(null)}
        />
      </div>
    );
  }

  const totalPracticedCorrect = mcqs.filter(
    (q) => practiceProgress.statusByQuestionId[q.id] === 'correct'
  ).length;
  const totalPracticedWrong = mcqs.filter(
    (q) => practiceProgress.statusByQuestionId[q.id] === 'wrong'
  ).length;

  const averageScore =
    examHistory.length > 0
      ? examHistory.reduce((sum, a) => sum + a.score, 0) / examHistory.length
      : null;
  const bestScore =
    examHistory.length > 0
      ? Math.max(...examHistory.map((a) => a.score))
      : null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await parseDocxToQuestionBank(file);
      onImportDocxBank(result.mcqs, result.fileName);
      setImportStatus({
        type: 'success',
        message: `Đã nhập thành công ${result.parsedCount} câu hỏi từ tệp "${result.fileName}".`,
      });
    } catch (err) {
      setImportStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Không thể đọc tệp .docx. Vui lòng kiểm tra lại định dạng tệp.',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Lịch sử học tập
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tổng hợp điểm số các bài kiểm tra thử, tiến độ ôn tập theo bài học và trạng thái bài tự luận.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartExam}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
        >
          <ClipboardCheck className="h-4 w-4" />
          <span>Làm bài kiểm tra mới</span>
        </button>
      </div>

      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Số lượt kiểm tra thử</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {examHistory.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Đã lưu trên trình duyệt</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Điểm cao nhất</p>
          <p className="mt-2 font-display text-3xl font-bold text-blue-600 tabular-nums">
            {bestScore !== null ? bestScore.toFixed(2) : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">Thang điểm 10</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Điểm trung bình</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {averageScore !== null ? averageScore.toFixed(2) : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">Qua các lượt kiểm tra</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Ôn tập trắc nghiệm</p>
          <p className="mt-2 font-display text-3xl font-bold text-emerald-700 tabular-nums">
            {totalPracticedCorrect}/{mcqs.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Đang có {totalPracticedWrong} câu cần ôn lại
          </p>
        </div>
      </div>

      {/* Exam Attempts Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Bảng điểm kiểm tra thử
        </h2>

        {examHistory.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-700">
              Bạn chưa hoàn thành bài kiểm tra thử nào.
            </p>
            <button
              type="button"
              onClick={onStartExam}
              className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Bắt đầu bài kiểm tra đầu tiên
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 pr-4">Học sinh</th>
                  <th className="py-3 px-4">Lớp</th>
                  <th className="py-3 px-4">Thời gian nộp</th>
                  <th className="py-3 px-4">Thời lượng</th>
                  <th className="py-3 px-4">Đúng / Tổng</th>
                  <th className="py-3 px-4">Điểm</th>
                  <th className="py-3 pl-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {examHistory.map((attempt) => (
                  <tr key={attempt.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-semibold text-slate-900">
                      {attempt.studentName}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{attempt.studentClass}</td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {new Date(attempt.submittedAt).toLocaleString('vi-VN', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {formatDurationVietnamese(attempt.durationSeconds)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {attempt.correctCount}/{attempt.records.length} ({attempt.accuracyPercent}%)
                    </td>
                    <td className="py-3.5 px-4 font-bold text-blue-600">
                      {attempt.score.toFixed(2)}/10
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedAttempt(attempt)}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline whitespace-nowrap"
                      >
                        Xem chi tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Progress by Lesson & Essay Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Tiến độ ôn tập theo 11 bài học
          </h2>
          <div className="space-y-3">
            {LESSONS.map((lesson) => {
              const qs = mcqs.filter((q) => q.lessonId === lesson.id);
              const correct = qs.filter(
                (q) => practiceProgress.statusByQuestionId[q.id] === 'correct'
              ).length;
              const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0;

              return (
                <div key={lesson.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <button
                      type="button"
                      onClick={() => onPracticeLesson(lesson.id)}
                      className="font-medium text-slate-800 hover:text-blue-600 text-left truncate"
                    >
                      {lesson.code}. {lesson.title}
                    </button>
                    <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                      {correct}/{qs.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-6">
          {/* Essay Progress */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Trạng thái luyện tự luận
            </h2>
            <div className="space-y-3">
              {essays.map((essay) => {
                const draft = essayDrafts[essay.id];
                const hasText = (draft?.text.trim().length ?? 0) > 0;
                const evalInfo = draft?.lastEvaluation;
                return (
                  <div
                    key={essay.id}
                    className="rounded-xl border border-slate-200 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {essay.title}
                      </p>
                      {hasText ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      ) : (
                        <span className="text-xs text-slate-400 shrink-0">Chưa viết</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {evalInfo
                        ? `Đã đối chiếu: ${evalInfo.matchedPoints.length}/${essay.keyPoints.length} ý · ${evalInfo.wordCount} từ`
                        : hasText
                        ? 'Đã lưu bản nháp'
                        : 'Chưa có bài viết'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bank & Local Data Controls */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Nguồn câu hỏi & Dữ liệu học tập
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Đang sử dụng: <span className="font-medium text-slate-700">{bankSourceLabel}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <FileUp className="h-4 w-4" />
                <span>Nạp đề cương (.docx)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onResetDefaultBank();
                  setImportStatus({
                    type: 'success',
                    message: 'Đã khôi phục ngân hàng câu hỏi mặc định.',
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Mặc định</span>
              </button>
            </div>

            {importStatus && (
              <p
                className={`text-xs rounded-lg p-2.5 border ${
                  importStatus.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                {importStatus.message}
              </p>
            )}

            <div className="pt-3 border-t border-slate-100">
              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 hover:text-rose-800"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Xóa toàn bộ lịch sử & tiến độ học tập</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-700">Xác nhận xóa?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllData();
                      setConfirmClear(false);
                    }}
                    className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
                  >
                    Đồng ý xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Hủy
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
