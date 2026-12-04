import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { LESSONS } from '../data/questions';
import { EssayDraft, EssayQuestion } from '../types/quiz';
import { countWords, evaluateEssayAnswer } from '../utils/quizHelpers';

interface EssayModuleProps {
  essays: EssayQuestion[];
  drafts: Record<number, EssayDraft>;
  onUpdateDraft: (essayId: number, draft: EssayDraft) => void;
}

export function EssayModule({
  essays,
  drafts,
  onUpdateDraft,
}: EssayModuleProps) {
  const [selectedId, setSelectedId] = useState<number>(essays[0]?.id ?? 1);
  const [showSampleMap, setShowSampleMap] = useState<Record<number, boolean>>({});

  const currentEssay = essays.find((e) => e.id === selectedId) ?? essays[0];
  if (!currentEssay) return null;

  const currentDraft = drafts[currentEssay.id] ?? {
    text: '',
    updatedAt: '',
  };
  const currentText = currentDraft.text;
  const wordCount = countWords(currentText);
  const evaluation = currentDraft.lastEvaluation;
  const showSample = Boolean(showSampleMap[currentEssay.id]);
  const lesson = LESSONS.find((l) => l.id === currentEssay.lessonId);

  const handleTextChange = (nextText: string) => {
    onUpdateDraft(currentEssay.id, {
      text: nextText,
      updatedAt: new Date().toISOString(),
      lastEvaluation: currentDraft.lastEvaluation,
    });
  };

  const handleCheckAnswer = () => {
    const result = evaluateEssayAnswer(currentEssay, currentText);
    onUpdateDraft(currentEssay.id, {
      text: currentText,
      updatedAt: new Date().toISOString(),
      lastEvaluation: result,
    });
    setShowSampleMap((prev) => ({ ...prev, [currentEssay.id]: true }));
  };

  const handleToggleSample = () => {
    setShowSampleMap((prev) => ({
      ...prev,
      [currentEssay.id]: !prev[currentEssay.id],
    }));
  };

  const handleReset = () => {
    onUpdateDraft(currentEssay.id, {
      text: '',
      updatedAt: new Date().toISOString(),
      lastEvaluation: undefined,
    });
    setShowSampleMap((prev) => ({ ...prev, [currentEssay.id]: false }));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-6">
      {/* Page Title & Selector Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Luyện tập tự luận
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tự trình bày câu trả lời bằng ngôn ngữ của em, hệ thống tự động lưu và đối chiếu các ý trọng tâm.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Danh sách câu tự luận"
          className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
        >
          {essays.map((essay) => {
            const active = essay.id === currentEssay.id;
            const hasContent = (drafts[essay.id]?.text.trim().length ?? 0) > 0;
            return (
              <button
                key={essay.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(essay.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Câu {essay.id}
                {hasContent ? ' · Đã viết' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Essay Workspace */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-blue-600">
            {currentEssay.title}
            {lesson ? ` · ${lesson.code}: ${lesson.title}` : ''}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentEssay.prompt}
          </h2>
        </div>

        {/* Textarea Composer */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <label htmlFor={`essay-input-${currentEssay.id}`} className="font-medium text-slate-700">
              Bài làm của em
            </label>
            <div className="flex items-center gap-3 tabular-nums">
              {currentDraft.updatedAt && (
                <span>
                  Đã lưu tự động lúc{' '}
                  {new Date(currentDraft.updatedAt).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              )}
              <span className="font-semibold text-slate-700">
                Số từ: {wordCount}
              </span>
            </div>
          </div>

          <textarea
            id={`essay-input-${currentEssay.id}`}
            rows={8}
            value={currentText}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="Nhập câu trả lời tự luận của em tại đây (có thể diễn đạt theo cách hiểu của em, nêu rõ các ý chính và ví dụ minh họa)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50/40 p-4 text-sm sm:text-base text-slate-900 leading-relaxed placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-blue-600"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={currentText.trim().length === 0}
              onClick={handleCheckAnswer}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-45 disabled:pointer-events-none transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>Kiểm tra câu trả lời</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSample}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              {showSample ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  <span>Ẩn gợi ý đáp án</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  <span>Xem gợi ý đáp án</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Làm lại</span>
          </button>
        </div>

        {/* Evaluation Feedback Section */}
        {evaluation && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Kết quả đối chiếu ý chính
                </h3>
                <p className="text-sm text-slate-700 mt-1">
                  {evaluation.encouragement}
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0 tabular-nums">
                <p className="text-xs text-slate-500">Mức độ bao quát ý</p>
                <p className="font-display text-2xl font-bold text-blue-600">
                  {evaluation.matchedPoints.length}/{currentEssay.keyPoints.length} ý
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Matched Ideas */}
              <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <h4 className="text-sm font-bold">
                    Những ý em đã đề cập ({evaluation.matchedPoints.length})
                  </h4>
                </div>
                {evaluation.matchedPoints.length > 0 ? (
                  <ul className="space-y-2 text-sm text-slate-700">
                    {evaluation.matchedPoints.map((pt) => (
                      <li key={pt.id} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt.title}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">
                    Hệ thống chưa nhận diện rõ từ khóa thuộc các ý chính. Em có thể xem phần gợi ý bên cạnh để bổ sung.
                  </p>
                )}
              </div>

              {/* Missing Ideas */}
              <div className="rounded-xl border border-amber-200 bg-white p-4 space-y-3">
                <div className="flex items-center gap-2 text-amber-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <h4 className="text-sm font-bold">
                    Nội dung gợi ý bổ sung ({evaluation.missingPoints.length})
                  </h4>
                </div>
                {evaluation.missingPoints.length > 0 ? (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {evaluation.missingPoints.map((pt) => (
                      <li key={pt.id} className="space-y-0.5">
                        <p className="font-semibold text-slate-900">{pt.title}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Gợi ý: {pt.hint}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-emerald-700 font-medium">
                    Tuyệt vời! Bài làm đã đề cập đủ các ý trọng tâm.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-3">
              <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
              <p>
                Lưu ý: Hệ thống sử dụng phương pháp đối chiếu từ khóa và cụm từ tương đương để hỗ trợ tự học. Kết quả này chỉ mang tính tham khảo, không phải điểm chấm chính thức của giáo viên.
              </p>
            </div>
          </div>
        )}

        {/* Reference Sample Answer (only shown after clicking Check or View Hint) */}
        {showSample && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 space-y-2.5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Đáp án tham khảo đầy đủ
            </h3>
            <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {currentEssay.sampleAnswer}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
