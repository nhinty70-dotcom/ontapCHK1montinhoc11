import { useState } from 'react';
import { EssayModule } from './components/EssayModule';
import { HistoryModule } from './components/HistoryModule';
import { HomePage } from './components/HomePage';
import { MockExamModule } from './components/MockExamModule';
import { PracticeModule } from './components/PracticeModule';
import { TopBar } from './components/TopBar';
import {
  AppView,
  EssayDraft,
  ExamAttempt,
  McqQuestion,
  PracticeProgress,
  QuestionAttemptStatus,
} from './types/quiz';
import {
  loadEssayDrafts,
  loadExamHistory,
  loadPracticeProgress,
  loadQuestionBank,
  QuestionBankBundle,
  resetAllStudyData,
  resetToDefaultQuestionBank,
  saveCustomQuestionBank,
  saveEssayDrafts,
  saveExamAttempt,
  savePracticeProgress,
} from './utils/storage';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [practiceLessonId, setPracticeLessonId] = useState<string | null>(null);

  const [bank, setBank] = useState<QuestionBankBundle>(() => loadQuestionBank());
  const [practiceProgress, setPracticeProgress] = useState<PracticeProgress>(() =>
    loadPracticeProgress()
  );
  const [essayDrafts, setEssayDrafts] = useState<Record<number, EssayDraft>>(() =>
    loadEssayDrafts()
  );
  const [examHistory, setExamHistory] = useState<ExamAttempt[]>(() =>
    loadExamHistory()
  );

  const handleNavigate = (view: AppView) => {
    if (view !== 'practice') {
      setPracticeLessonId(null);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeLesson = (lessonId: string) => {
    setPracticeLessonId(lessonId);
    setCurrentView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordAnswer = (
    questionId: number,
    status: QuestionAttemptStatus
  ) => {
    setPracticeProgress((prev) => {
      const next: PracticeProgress = {
        ...prev,
        statusByQuestionId: {
          ...prev.statusByQuestionId,
          [questionId]: status,
        },
      };
      savePracticeProgress(next);
      return next;
    });
  };

  const handleToggleFlag = (questionId: number) => {
    setPracticeProgress((prev) => {
      const exists = prev.flaggedIds.includes(questionId);
      const nextFlagged = exists
        ? prev.flaggedIds.filter((id) => id !== questionId)
        : [...prev.flaggedIds, questionId];
      const next: PracticeProgress = {
        ...prev,
        flaggedIds: nextFlagged,
      };
      savePracticeProgress(next);
      return next;
    });
  };

  const handleCompleteSession = () => {
    setPracticeProgress((prev) => {
      const next: PracticeProgress = {
        ...prev,
        totalSessionsCompleted: prev.totalSessionsCompleted + 1,
      };
      savePracticeProgress(next);
      return next;
    });
  };

  const handleUpdateEssayDraft = (essayId: number, draft: EssayDraft) => {
    setEssayDrafts((prev) => {
      const next = { ...prev, [essayId]: draft };
      saveEssayDrafts(next);
      return next;
    });
  };

  const handleSaveExamAttempt = (attempt: ExamAttempt) => {
    const updated = saveExamAttempt(attempt);
    setExamHistory(updated);
  };

  const handleImportDocxBank = (mcqs: McqQuestion[], fileName: string) => {
    const nextBundle: QuestionBankBundle = {
      mcqs,
      essays: bank.essays,
      sourceLabel: `Tệp đề cương: ${fileName}`,
    };
    saveCustomQuestionBank(nextBundle);
    setBank(nextBundle);
  };

  const handleResetDefaultBank = () => {
    const defaultBundle = resetToDefaultQuestionBank();
    setBank(defaultBundle);
  };

  const handleClearAllData = () => {
    resetAllStudyData();
    setPracticeProgress({
      statusByQuestionId: {},
      flaggedIds: [],
      totalSessionsCompleted: 0,
    });
    setEssayDrafts({});
    setExamHistory([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopBar currentView={currentView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            mcqs={bank.mcqs}
            essayCount={bank.essays.length}
            practiceProgress={practiceProgress}
            essayDrafts={essayDrafts}
            examHistory={examHistory}
            onNavigate={handleNavigate}
            onPracticeLesson={handlePracticeLesson}
          />
        )}

        {currentView === 'practice' && (
          <PracticeModule
            mcqs={bank.mcqs}
            initialLessonId={practiceLessonId}
            progress={practiceProgress}
            onRecordAnswer={handleRecordAnswer}
            onToggleFlag={handleToggleFlag}
            onCompleteSession={handleCompleteSession}
            onGoToExam={() => handleNavigate('exam')}
          />
        )}

        {currentView === 'essay' && (
          <EssayModule
            essays={bank.essays}
            drafts={essayDrafts}
            onUpdateDraft={handleUpdateEssayDraft}
          />
        )}

        {currentView === 'exam' && (
          <MockExamModule
            mcqs={bank.mcqs}
            onSaveAttempt={handleSaveExamAttempt}
            onGoToPractice={() => handleNavigate('practice')}
          />
        )}

        {currentView === 'history' && (
          <HistoryModule
            mcqs={bank.mcqs}
            essays={bank.essays}
            bankSourceLabel={bank.sourceLabel}
            practiceProgress={practiceProgress}
            essayDrafts={essayDrafts}
            examHistory={examHistory}
            onStartExam={() => handleNavigate('exam')}
            onPracticeLesson={handlePracticeLesson}
            onImportDocxBank={handleImportDocxBank}
            onResetDefaultBank={handleResetDefaultBank}
            onClearAllData={handleClearAllData}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Chinh Phục Tin Học 11 · Ôn tập cuối học kì I – Kết nối tri thức với cuộc sống
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('practice')}
              className="hover:text-slate-900 transition-colors"
            >
              Ôn trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('essay')}
              className="hover:text-slate-900 transition-colors"
            >
              Luyện tự luận
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('exam')}
              className="hover:text-slate-900 transition-colors"
            >
              Kiểm tra thử
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('history')}
              className="hover:text-slate-900 transition-colors"
            >
              Lịch sử
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
