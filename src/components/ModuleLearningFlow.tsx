import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  MonitorPlay,
  FileText,
  ShieldAlert,
  BookOpen,
  ClipboardCheck,
  Award,
} from 'lucide-react';
import {
  Employee,
  Language,
  ModuleProgress,
  OdooConfig,
  OdooExerciseId,
  TrainingModule,
} from '../types/warehouse';
import { calculateCompetency, getCompetencyLabel, t, UI_STRINGS } from '../data/translations';
import { AudioButton } from './AudioButton';
import { OdooSimulator } from './OdooSimulator';
import { StepVisualDiagram } from './StepVisualDiagram';

type LearningStage = 'show' | 'mistake' | 'practice' | 'quiz' | 'verify';

interface ModuleLearningFlowProps {
  module: TrainingModule;
  employee: Employee;
  progress: ModuleProgress;
  odooConfig: OdooConfig;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onBackHome: () => void;
  onCompleteStep: (stepNumber: number) => void;
  onCompleteMistakeScenario: (hadMistake: boolean) => void;
  onCompleteSimulation: (scoreOutOf30: number, mistakesCount: number) => void;
  onCompleteQuiz: (scoreOutOf20: number, mistakesCount: number) => void;
  onRecordMistake: (source: 'scenario' | 'odoo_sim' | 'quiz', description: string) => void;
  onOpenChecklist: () => void;
}

export function ModuleLearningFlow({
  module,
  employee,
  progress,
  odooConfig,
  language,
  onChangeLanguage,
  onBackHome,
  onCompleteStep,
  onCompleteMistakeScenario,
  onCompleteSimulation,
  onCompleteQuiz,
  onRecordMistake,
  onOpenChecklist,
}: ModuleLearningFlowProps) {
  const [stage, setStage] = useState<LearningStage>('show');
  const [stepIdx, setStepIdx] = useState(0);

  // Mistake scenario state
  const [selectedScenarioOpt, setSelectedScenarioOpt] = useState<string | null>(null);
  const [scenarioHadError, setScenarioHadError] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizEarnedScore, setQuizEarnedScore] = useState<number | null>(progress.theoryScore);

  const currentStep = module.steps[stepIdx];

  const handleNextStep = () => {
    onCompleteStep(currentStep.stepNumber);
    if (stepIdx < module.steps.length - 1) {
      setStepIdx((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStage('mistake');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (stepIdx > 0) {
      setStepIdx((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleScenarioPick = (optId: string) => {
    setSelectedScenarioOpt(optId);
    const chosen = module.mistakeScenario.options.find((o) => o.id === optId);
    if (chosen) {
      if (!chosen.isCorrect) {
        setScenarioHadError(true);
        onRecordMistake(
          'scenario',
          `${module.code} scenario wrong choice: ${chosen.label.en}`
        );
      } else {
        onCompleteMistakeScenario(scenarioHadError);
      }
    }
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    let wrongCount = 0;
    for (const q of module.quiz) {
      if (quizAnswers[q.id] === q.correctOptionId) {
        correct++;
      } else {
        wrongCount++;
        onRecordMistake('quiz', `${module.code} quiz missed: ${q.question.en}`);
      }
    }
    const scoreOutOf20 = Math.round((correct / module.quiz.length) * 20);
    setQuizEarnedScore(scoreOutOf20);
    setQuizSubmitted(true);
    onCompleteQuiz(scoreOutOf20, wrongCount);
  };

  const handleRetakeQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const { total, level } = calculateCompetency(
    progress.theoryScore,
    progress.simulationScore,
    progress.physicalScore,
    progress.supervisorVerified
  );

  const stages: { id: LearningStage; label: string; done: boolean }[] = [
    {
      id: 'show',
      label: t(UI_STRINGS.stageShowExplain, language),
      done: progress.completedStepNumbers.length >= module.steps.length,
    },
    {
      id: 'mistake',
      label: t(UI_STRINGS.stageMistake, language),
      done: progress.mistakeScenarioCompleted,
    },
    {
      id: 'practice',
      label: t(UI_STRINGS.stagePractice, language),
      done: progress.simulationScore !== null,
    },
    {
      id: 'quiz',
      label: t(UI_STRINGS.stageQuiz, language),
      done: progress.theoryScore !== null,
    },
    {
      id: 'verify',
      label: t(UI_STRINGS.stageVerify, language),
      done: progress.supervisorVerified,
    },
  ];

  const allQuizAnswered = module.quiz.every((q) => Boolean(quizAnswers[q.id]));

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-slate-900 pb-16">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>{t(UI_STRINGS.backHome, language)}</span>
          </button>

          <div className="font-extrabold text-sm sm:text-base text-slate-900 truncate">
            {t(module.shortTitle, language)}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            {(['gu', 'hi', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onChangeLanguage(l)}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-bold rounded-md whitespace-nowrap ${
                  language === l ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {l === 'gu' ? 'ગુ' : l === 'hi' ? 'हि' : 'EN'}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
        {/* 5-Stage SHOW -> EXPLAIN -> PRACTICE -> TEST -> VERIFY Bar */}
        <nav
          aria-label="Training Stages"
          className="bg-white border border-slate-200 rounded-2xl p-2 flex items-center gap-1.5 overflow-x-auto"
        >
          {stages.map((st) => {
            const active = stage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStage(st.id)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-orange-600 text-white'
                    : st.done
                      ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {st.done && !active && <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />}
                <span>{st.label}</span>
              </button>
            );
          })}
        </nav>

        {/* STAGE 1: SHOW & EXPLAIN */}
        {stage === 'show' && (
          <div className="space-y-5">
            {/* Key Safety/Process Rule */}
            <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <ShieldAlert className="h-6 w-6 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base font-bold text-amber-950 leading-snug">
                  {t(module.keyRule, language)}
                </p>
              </div>
              <AudioButton text={t(module.keyRule, language)} lang={language} compact />
            </div>

            {/* Two-Column Visual + Step Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Step-Specific Warehouse Photo, Visual Diagram & Step Selector */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] bg-slate-200">
                  <img
                    src={currentStep.imageUrl || module.imageUrl}
                    alt={currentStep.title.en}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <div className="text-xs font-semibold text-orange-300 tabular-nums">
                      Step {stepIdx + 1} of {module.steps.length} · {module.code}
                    </div>
                    <div className="text-lg font-extrabold leading-snug">
                      {t(currentStep.title, language)}
                    </div>
                  </div>
                </div>

                {currentStep.visualKey && (
                  <StepVisualDiagram visualKey={currentStep.visualKey} lang={language} />
                )}

                {/* Quick Step Selector Strip */}
                <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center gap-2">
                  {module.steps.map((s, idx) => {
                    const isCurrent = idx === stepIdx;
                    const isDone = progress.completedStepNumbers.includes(s.stepNumber);
                    return (
                      <button
                        key={s.stepNumber}
                        type="button"
                        onClick={() => setStepIdx(idx)}
                        className={`min-h-[40px] min-w-[40px] px-3 rounded-xl font-mono text-sm font-bold transition-colors ${
                          isCurrent
                            ? 'bg-slate-900 text-white'
                            : isDone
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {s.stepNumber}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Clear Step Explanation + DO / DON'T + Odoo Note */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-orange-700 tabular-nums">
                        {language === 'gu'
                          ? `પગલું ${stepIdx + 1} / ${module.steps.length}`
                          : language === 'hi'
                            ? `कदम ${stepIdx + 1} / ${module.steps.length}`
                            : `Step ${stepIdx + 1} of ${module.steps.length}`}
                      </div>
                      <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                        {t(currentStep.title, language)}
                      </h2>
                    </div>

                    <AudioButton
                      lang={language}
                      text={`${t(currentStep.title, language)}. ${t(currentStep.explanation, language)}. ${t(UI_STRINGS.doThis, language)}: ${t(currentStep.doAction, language)}. ${t(UI_STRINGS.dontDoThis, language)}: ${t(currentStep.dontAction, language)}`}
                    />
                  </div>

                  <p className="text-lg text-slate-800 leading-relaxed">
                    {t(currentStep.explanation, language)}
                  </p>

                  {/* DO vs DON'T Visual Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                      <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span>{t(UI_STRINGS.doThis, language)}</span>
                      </div>
                      <p className="text-base text-emerald-950 font-medium leading-snug">
                        {t(currentStep.doAction, language)}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-1.5">
                      <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                        <XCircle className="h-5 w-5 shrink-0" />
                        <span>{t(UI_STRINGS.dontDoThis, language)}</span>
                      </div>
                      <p className="text-base text-red-950 font-medium leading-snug">
                        {t(currentStep.dontAction, language)}
                      </p>
                    </div>
                  </div>

                  {/* Odoo Connection Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="text-xs font-bold text-[#714B67] flex items-center gap-1.5">
                      <MonitorPlay className="h-4 w-4 shrink-0" />
                      <span>{t(UI_STRINGS.odooRuleLabel, language)}</span>
                    </div>
                    <p className="text-sm sm:text-base text-slate-800 font-medium">
                      {t(currentStep.odooNote, language)}
                    </p>
                  </div>
                </div>

                {/* Big Bottom Step Navigation */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={stepIdx === 0}
                    className="min-h-[52px] px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-800 font-bold text-base inline-flex items-center gap-2"
                  >
                    <ArrowLeft className="h-5 w-5" />
                    <span>{t(UI_STRINGS.prevStep, language)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="min-h-[52px] px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base inline-flex items-center gap-2"
                  >
                    <span>
                      {stepIdx < module.steps.length - 1
                        ? t(UI_STRINGS.nextStep, language)
                        : t(UI_STRINGS.stageMistake, language)}
                    </span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: SPOT THE MISTAKE */}
        {stage === 'mistake' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-amber-700 flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" />
                  <span>{t(UI_STRINGS.stageMistake, language)}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {t(module.mistakeScenario.title, language)}
                </h2>
              </div>
              <AudioButton
                lang={language}
                text={`${t(module.mistakeScenario.situation, language)} ${t(module.mistakeScenario.question, language)}`}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-slate-200">
                <img
                  src={
                    module.id === 'inward'
                      ? '/src/assets/images/inward_damaged_leak_1797470597862.jpg'
                      : module.id === 'qc'
                        ? '/src/assets/images/qc_three_tags_1797470598946.jpg'
                        : module.id === 'putaway'
                          ? '/src/assets/images/putaway_rack_labels_1797470598443.jpg'
                          : module.id === 'issue'
                            ? '/src/assets/images/issue_label_batch_check_1797470599958.jpg'
                            : module.id === 'stock'
                              ? '/src/assets/images/stock_mismatch_recount_1797470599779.jpg'
                              : module.imageUrl
                  }
                  alt={module.mistakeScenario.title.en}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-5 flex items-center text-lg text-slate-900 leading-relaxed font-medium">
                {t(module.mistakeScenario.situation, language)}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900">
                {t(module.mistakeScenario.question, language)}
              </h3>

              <div className="space-y-3">
                {module.mistakeScenario.options.map((opt) => {
                  const isSelected = selectedScenarioOpt === opt.id;
                  const showCorrect = isSelected && opt.isCorrect;
                  const showWrong = isSelected && !opt.isCorrect;

                  return (
                    <div key={opt.id} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => handleScenarioPick(opt.id)}
                        className={`w-full min-h-[60px] p-4 rounded-xl border-2 text-left text-base sm:text-lg font-semibold transition-colors flex items-center justify-between gap-3 ${
                          showCorrect
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                            : showWrong
                              ? 'bg-red-50 border-red-600 text-red-950'
                              : 'bg-white border-slate-200 hover:border-slate-400 text-slate-900'
                        }`}
                      >
                        <span>{t(opt.label, language)}</span>
                        {showCorrect && <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0" />}
                        {showWrong && <XCircle className="h-6 w-6 text-red-700 shrink-0" />}
                      </button>

                      {isSelected && (
                        <div
                          className={`p-4 rounded-xl text-base font-medium flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            opt.isCorrect
                              ? 'bg-emerald-100/80 text-emerald-950'
                              : 'bg-red-100/80 text-red-950'
                          }`}
                        >
                          <span>{t(opt.feedback, language)}</span>
                          <AudioButton text={t(opt.feedback, language)} lang={language} compact />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStage('show')}
                className="min-h-[52px] px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-bold"
              >
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft className="h-5 w-5" />
                  {t(UI_STRINGS.stageShowExplain, language)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStage('practice');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[52px] px-6 py-3 rounded-xl bg-[#714B67] hover:bg-[#5E3D56] text-white font-bold inline-flex items-center gap-2"
              >
                <MonitorPlay className="h-5 w-5" />
                <span>{t(UI_STRINGS.stagePractice, language)}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </section>
        )}

        {/* STAGE 3: INTERACTIVE ODOO 19 PRACTICE SIMULATION */}
        {stage === 'practice' && (
          <div className="space-y-4">
            <OdooSimulator
              initialExercise={module.odooExerciseId as OdooExerciseId}
              odooConfig={odooConfig}
              language={language}
              embedded
              onCompleteExercise={(score30, mistakes) => {
                onCompleteSimulation(score30, mistakes);
              }}
              onRecordMistake={(desc) => onRecordMistake('odoo_sim', desc)}
              onContinueNext={() => {
                setStage('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {/* STAGE 4: SHORT THEORY QUIZ (20 MARKS) */}
        {stage === 'quiz' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <div className="text-sm font-semibold text-slate-500 flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  <span>{module.code} · 4 Questions · 20 Marks</span>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  {t(UI_STRINGS.stageQuiz, language)}
                </h2>
              </div>

              {quizEarnedScore !== null && (
                <div className="text-right">
                  <div className="text-xs text-slate-500 font-semibold">
                    {t(UI_STRINGS.theoryMarks, language)}
                  </div>
                  <div className="text-2xl font-mono font-extrabold text-emerald-700 tabular-nums">
                    {quizEarnedScore} / 20
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {module.quiz.map((q, qIndex) => {
                const chosenId = quizAnswers[q.id];
                const isCorrect = chosenId === q.correctOptionId;

                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {qIndex + 1}. {t(q.question, language)}
                      </h3>
                      <AudioButton text={t(q.question, language)} lang={language} compact />
                    </div>

                    <div className="space-y-2.5">
                      {q.options.map((opt) => {
                        const selected = chosenId === opt.id;
                        const isRightOpt = opt.id === q.correctOptionId;

                        let style = 'bg-white border-slate-200 text-slate-900 hover:border-slate-400';
                        if (quizSubmitted) {
                          if (isRightOpt) {
                            style = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                          } else if (selected && !isRightOpt) {
                            style = 'bg-red-50 border-red-600 text-red-950';
                          }
                        } else if (selected) {
                          style = 'bg-orange-50 border-orange-600 text-slate-900 ring-2 ring-orange-600/20';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                            className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 text-left text-base font-semibold transition-colors flex items-center justify-between gap-3 ${style}`}
                          >
                            <span>{t(opt.text, language)}</span>
                            {quizSubmitted && isRightOpt && (
                              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                            )}
                            {quizSubmitted && selected && !isRightOpt && (
                              <XCircle className="h-5 w-5 text-red-700 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div
                        className={`p-3.5 rounded-xl text-sm font-semibold ${
                          isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-amber-100 text-amber-950'
                        }`}
                      >
                        {t(q.explanation, language)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={!allQuizAnswered}
                  onClick={handleSubmitQuiz}
                  className="w-full sm:w-auto min-h-[54px] px-8 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-lg"
                >
                  {language === 'gu'
                    ? 'જવાબ સબમિટ કરો'
                    : language === 'hi'
                      ? 'जवाब सबमिट करें'
                      : 'Submit Quiz Answers'}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleRetakeQuiz}
                    className="min-h-[52px] px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-bold"
                  >
                    {language === 'gu'
                      ? 'ફરીથી ટેસ્ટ આપો'
                      : language === 'hi'
                        ? 'फिर से टेस्ट दें'
                        : 'Retake Quiz'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStage('verify');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[52px] px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold inline-flex items-center gap-2"
                  >
                    <ClipboardCheck className="h-5 w-5" />
                    <span>{t(UI_STRINGS.stageVerify, language)}</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {/* STAGE 5: PRACTICAL ASSESSMENT & SUPERVISOR VERIFICATION */}
        {stage === 'verify' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-500">
                  {employee.name} · {employee.empCode} · {employee.department} Store
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {t(UI_STRINGS.stageVerify, language)} — {module.code}
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenChecklist}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                <span>{t(UI_STRINGS.printChecklist, language)}</span>
              </button>
            </div>

            {/* 100-Mark Assessment Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-sm font-semibold text-slate-600">
                  {t(UI_STRINGS.theoryMarks, language)}
                </div>
                <div className="text-3xl font-mono font-extrabold text-slate-900 mt-1 tabular-nums">
                  {progress.theoryScore !== null ? progress.theoryScore : '--'} / 20
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-sm font-semibold text-slate-600">
                  {t(UI_STRINGS.simMarks, language)}
                </div>
                <div className="text-3xl font-mono font-extrabold text-slate-900 mt-1 tabular-nums">
                  {progress.simulationScore !== null ? progress.simulationScore : '--'} / 30
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-sm font-semibold text-slate-600">
                  {t(UI_STRINGS.physicalMarks, language)}
                </div>
                <div className="text-3xl font-mono font-extrabold text-slate-900 mt-1 tabular-nums">
                  {progress.physicalScore !== null ? progress.physicalScore : '--'} / 50
                </div>
              </div>
            </div>

            {/* Competency Result Box */}
            <div
              className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                progress.supervisorVerified
                  ? level === 'Retraining Required'
                    ? 'bg-red-50 border-red-200'
                    : level === 'Needs Improvement'
                      ? 'bg-amber-50 border-amber-200'
                      : 'bg-emerald-50 border-emerald-200'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <Award className="h-7 w-7 text-slate-800 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-slate-600">
                    {t(UI_STRINGS.totalScore, language)}:{' '}
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {total !== null ? `${total} / 100` : 'Pending Supervisor Physical Check'}
                    </span>
                  </div>
                  <div className="text-xl font-extrabold text-slate-900 mt-0.5">
                    {getCompetencyLabel(level, language)}
                  </div>
                  {progress.supervisorRemarks && (
                    <p className="text-sm text-slate-700 mt-1.5">
                      <strong>Supervisor Remarks:</strong> {progress.supervisorRemarks}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Mandatory Business Rule Notice */}
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-sm sm:text-base text-slate-800 font-medium">
              {t(UI_STRINGS.supervisorVerificationRequired, language)}
            </div>

            {/* Practical Demonstration Items Preview */}
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900">
                {language === 'gu'
                  ? 'સુપરવાઇઝર આ પ્રેક્ટિકલ કામ તપાસશે:'
                  : language === 'hi'
                    ? 'सुपरवाइज़र ये प्रैक्टिकल काम जांचेंगे:'
                    : 'Physical Practical Steps Checked by Supervisor:'}
              </h3>
              <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {module.practicalChecklistItems.map((item, idx) => {
                  const check = progress.practicalChecks[idx];
                  return (
                    <li key={idx} className="px-4 py-3 bg-white flex items-center justify-between gap-3">
                      <span className="text-sm sm:text-base text-slate-800 font-medium">
                        {idx + 1}. {t(item, language)}
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap shrink-0">
                        {check?.demonstrated ? (
                          <span className="text-emerald-700 inline-flex items-center gap-1">
                            <CheckCircle2 className="h-4 w-4" /> Verified
                          </span>
                        ) : (
                          <span className="text-slate-400">Pending</span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={onBackHome}
                className="min-h-[52px] px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base"
              >
                {t(UI_STRINGS.backHome, language)}
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
