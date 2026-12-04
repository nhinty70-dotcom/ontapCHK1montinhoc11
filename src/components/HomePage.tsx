import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  FilePenLine,
  History,
  Layers,
} from 'lucide-react';
import { LESSONS } from '../data/questions';
import {
  AppView,
  EssayDraft,
  ExamAttempt,
  McqQuestion,
  PracticeProgress,
} from '../types/quiz';

interface HomePageProps {
  mcqs: McqQuestion[];
  essayCount: number;
  practiceProgress: PracticeProgress;
  essayDrafts: Record<number, EssayDraft>;
  examHistory: ExamAttempt[];
  onNavigate: (view: AppView) => void;
  onPracticeLesson: (lessonId: string) => void;
}

export function HomePage({
  mcqs,
  essayCount,
  practiceProgress,
  essayDrafts,
  examHistory,
  onNavigate,
  onPracticeLesson,
}: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const answeredCount = mcqs.filter(
    (q) =>
      practiceProgress.statusByQuestionId[q.id] === 'correct' ||
      practiceProgress.statusByQuestionId[q.id] === 'wrong'
  ).length;
  const correctCount = mcqs.filter(
    (q) => practiceProgress.statusByQuestionId[q.id] === 'correct'
  ).length;
  const wrongCount = mcqs.filter(
    (q) => practiceProgress.statusByQuestionId[q.id] === 'wrong'
  ).length;

  const masteryPercent = mcqs.length > 0 ? Math.round((correctCount / mcqs.length) * 100) : 0;
  const essaysPracticed = Object.values(essayDrafts).filter(
    (d) => d.text.trim().length > 0
  ).length;

  const latestScore = examHistory.length > 0 ? examHistory[0].score : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-12">
      {/* 2-Column Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-blue-600">
              Ôn tập cuối học kì I · Kết nối tri thức với cuộc sống
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
              CHINH PHỤC TIN HỌC 11
            </h1>
            <p className="text-lg font-medium text-slate-700">
              Vững kiến thức, tự tin về đích
            </p>
            <p className="text-base text-slate-600 max-w-xl leading-relaxed">
              Học chủ động – Luyện tự tin – Thi đạt điểm cao! Hệ thống ôn luyện toàn diện gồm ngân hàng 35 câu hỏi trắc nghiệm có giải thích chi tiết, 3 câu tự luận trọng tâm và bài kiểm tra thử chuẩn cấu trúc đề thi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm sm:text-base hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Làm bài kiểm tra thử</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Ôn tập trắc nghiệm</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_informatics_study_1796367517065.jpg"
                alt="Minh họa kiến thức Tin học 11: phần cứng máy tính, điện toán đám mây và chỉnh sửa ảnh số"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex flex-col items-center justify-center p-8 text-center">
                <Layers className="h-12 w-12 text-blue-600 mb-3" />
                <p className="font-display text-lg font-semibold text-slate-900">
                  Tin học 11 – Học kì I
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Hệ điều hành · Mạng & Lưu trữ · Chỉnh sửa ảnh số
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Overview Strip */}
      <section aria-label="Tổng quan nội dung ôn tập">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Ngân hàng trắc nghiệm</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {mcqs.length} câu
            </p>
            <p className="mt-1 text-xs text-slate-500">4 phương án A, B, C, D kèm giải thích</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Luyện tập tự luận</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {essayCount} câu
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              Đã soạn thảo {essaysPracticed}/{essayCount} câu
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Phạm vi kiến thức</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {LESSONS.length} bài học
            </p>
            <p className="mt-1 text-xs text-slate-500">Bài 1–9 và Bài 25–26 theo PPCT</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">Tiến độ ôn tập</p>
              <span className="text-xs font-semibold text-blue-600 tabular-nums">
                {masteryPercent}%
              </span>
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {correctCount}/{mcqs.length}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-transform duration-300"
                style={{ width: `${masteryPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Main Feature Cards */}
      <section aria-labelledby="modules-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 id="modules-heading" className="font-display text-2xl font-bold text-slate-900">
              Chức năng ôn luyện chính
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Chọn chế độ phù hợp với mục tiêu học tập hiện tại của bạn.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Ôn tập trắc nghiệm */}
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:bg-slate-50/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BookOpenCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Ôn tập trắc nghiệm
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Luyện 35 câu theo toàn bộ đề cương, từng bài học hoặc ôn lại các câu từng trả lời sai. Xem đáp án và giải thích ngay sau mỗi lượt chọn.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500 tabular-nums">
              <span>Đã làm {answeredCount}/{mcqs.length}</span>
              <span aria-hidden="true">·</span>
              <span>Đúng {correctCount}</span>
              <span aria-hidden="true">·</span>
              <span>Cần ôn lại {wrongCount}</span>
            </div>
          </button>

          {/* Card 2: Luyện tập tự luận */}
          <button
            type="button"
            onClick={() => onNavigate('essay')}
            className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:bg-slate-50/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <FilePenLine className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Luyện tập tự luận
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thực hành 3 câu hỏi tự luận trọng tâm với bộ đếm từ, tự động lưu bài viết và đối chiếu các ý chính với gợi ý đáp án chuẩn.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500 tabular-nums">
              <span>{essayCount} câu trọng tâm</span>
              <span aria-hidden="true">·</span>
              <span>Đã lưu nháp {essaysPracticed}/{essayCount}</span>
            </div>
          </button>

          {/* Card 3: Kiểm tra thử */}
          <button
            type="button"
            onClick={() => onNavigate('exam')}
            className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:bg-slate-50/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Kiểm tra thử
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thi thử 35 câu trắc nghiệm trong 45 phút với đề xáo trộn, bảng điều hướng câu hỏi, đồng hồ đếm ngược và chấm điểm thang 10.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500 tabular-nums">
              <span>35 câu · Thang điểm 10</span>
              <span aria-hidden="true">·</span>
              <span>45 phút</span>
            </div>
          </button>

          {/* Card 4: Lịch sử học tập */}
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:bg-slate-50/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <History className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Lịch sử học tập
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Theo dõi bảng điểm các lượt kiểm tra thử, tiến độ nắm vững theo từng bài học và xem lại chi tiết bài làm đã nộp.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500 tabular-nums">
              <span>{examHistory.length} lượt kiểm tra</span>
              <span aria-hidden="true">·</span>
              <span>
                {latestScore !== null ? `Điểm gần nhất: ${latestScore.toFixed(2)}/10` : 'Chưa có bài nộp'}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 11-Lesson Curriculum Breakdown */}
      <section aria-labelledby="lessons-heading" className="space-y-5">
        <div>
          <h2 id="lessons-heading" className="font-display text-2xl font-bold text-slate-900">
            Nội dung ôn tập theo 11 bài học
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Nhấn vào từng bài để luyện tập trực tiếp các câu hỏi thuộc bài học đó.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LESSONS.map((lesson) => {
            const lessonQs = mcqs.filter((q) => q.lessonId === lesson.id);
            const lessonCorrect = lessonQs.filter(
              (q) => practiceProgress.statusByQuestionId[q.id] === 'correct'
            ).length;
            const isMastered = lessonQs.length > 0 && lessonCorrect === lessonQs.length;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onPracticeLesson(lesson.id)}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left hover:border-blue-300 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-blue-600">{lesson.code}</p>
                  <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                    {lesson.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {lessonCorrect}/{lessonQs.length} câu đã đúng
                  </p>
                </div>
                {isMastered ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-label="Đã hoàn thành" />
                ) : (
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
