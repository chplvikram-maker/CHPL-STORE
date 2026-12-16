import { useState } from 'react';
import {
  Play,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MonitorPlay,
  LogOut,
  FileText,
  Warehouse,
} from 'lucide-react';
import { Employee, Language, ModuleId, ModuleProgress, OdooExerciseId } from '../types/warehouse';
import { TRAINING_MODULES } from '../data/modulesData';
import { calculateCompetency, getCompetencyLabel, t, UI_STRINGS } from '../data/translations';
import { AudioButton } from './AudioButton';

interface EmployeeHomeProps {
  employee: Employee;
  progressMap: Record<ModuleId, ModuleProgress>;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onStartModule: (moduleId: ModuleId) => void;
  onOpenOdooLab: (exerciseId?: OdooExerciseId) => void;
  onOpenChecklist: (moduleId: ModuleId) => void;
  onLogout: () => void;
}

export function EmployeeHome({
  employee,
  progressMap,
  language,
  onChangeLanguage,
  onStartModule,
  onOpenOdooLab,
  onOpenChecklist,
  onLogout,
}: EmployeeHomeProps) {
  const [viewFilter, setViewFilter] = useState<'all' | 'assigned'>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleModules =
    viewFilter === 'assigned'
      ? TRAINING_MODULES.filter((m) => employee.assignedModules.includes(m.id))
      : TRAINING_MODULES;

  const assignedCount = employee.assignedModules.length;
  const verifiedCount = employee.assignedModules.filter(
    (mId) => progressMap[mId]?.supervisorVerified
  ).length;
  const appCompletedCount = employee.assignedModules.filter(
    (mId) =>
      progressMap[mId]?.theoryScore !== null && progressMap[mId]?.simulationScore !== null
  ).length;

  const getModuleCompletionPercent = (moduleId: ModuleId, totalSteps: number) => {
    const p = progressMap[moduleId];
    if (!p) return 0;
    let pts = 0;
    if (totalSteps > 0) {
      pts += Math.round((p.completedStepNumbers.length / totalSteps) * 35);
    }
    if (p.mistakeScenarioCompleted) pts += 15;
    if (p.simulationScore !== null) pts += 25;
    if (p.theoryScore !== null) pts += 15;
    if (p.supervisorVerified) pts += 10;
    return Math.min(100, pts);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-slate-900 pb-12">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            CHPL STORE
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: 'gu', label: 'ગુજરાતી' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'en', label: 'EN' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`min-h-[38px] px-3 py-1 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  language === opt.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{t(UI_STRINGS.logout, language)}</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 space-y-6">
        {/* Employee Welcome & Quick Summary Banner */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-1.5">
              <div className="text-sm font-medium text-slate-500 tabular-nums">
                {employee.empCode} · {employee.department} Store · {employee.designation}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {language === 'gu'
                  ? `નમસ્તે, ${employee.name}`
                  : language === 'hi'
                    ? `नमस्ते, ${employee.name}`
                    : `Welcome, ${employee.name}`}
              </h1>
              <p className="text-base text-slate-600">
                {language === 'gu'
                  ? 'નીચેના ૬ મોડ્યુલમાંથી તાલીમ પસંદ કરો — જુઓ, સમજો, Odoo પ્રેક્ટિસ કરો અને ટેસ્ટ આપો.'
                  : language === 'hi'
                    ? 'नीचे दिए 6 मॉड्यूल में से ट्रेनिंग चुनें — देखें, समझें, Odoo प्रैक्टिस करें और टेस्ट दें।'
                    : 'Select a warehouse module below to learn step by step, practice Odoo, and complete your quiz.'}
              </p>
            </div>

            {/* Action & Progress Numbers */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenOdooLab('receipt')}
                className="min-h-[52px] px-5 py-3 rounded-xl bg-[#714B67] hover:bg-[#5E3D56] text-white font-bold text-base inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
              >
                <MonitorPlay className="h-5 w-5 shrink-0" />
                <span>{t(UI_STRINGS.odooPracticeLab, language)}</span>
              </button>

              <AudioButton
                lang={language}
                text={
                  language === 'gu'
                    ? `નમસ્તે ${employee.name}. તમારી પાસે ${assignedCount} તાલીમ મોડ્યુલ છે. કોઈપણ મોડ્યુલ પર ક્લિક કરીને તાલીમ શરૂ કરો.`
                    : language === 'hi'
                      ? `नमस्ते ${employee.name}। आपके लिए ${assignedCount} ट्रेनिंग मॉड्यूल हैं। किसी भी कार्ड पर क्लिक करके ट्रेनिंग शुरू करें।`
                      : `Welcome ${employee.name}. You have ${assignedCount} assigned training modules. Tap any module card below to begin.`
                }
              />
            </div>
          </div>

          {/* Clean Unboxed Progress Strip */}
          <div className="mt-5 pt-5 border-t border-slate-200 grid grid-cols-3 gap-4">
            <div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {t(UI_STRINGS.assignedToYou, language)}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                {assignedCount} / 6
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {language === 'gu'
                  ? 'એપ પ્રેક્ટિસ પૂર્ણ'
                  : language === 'hi'
                    ? 'ऐप प्रैक्टिस पूरी'
                    : 'App Practice Done'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-600 tabular-nums mt-0.5">
                {appCompletedCount} / {assignedCount}
              </div>
            </div>
            <div>
              <div className="text-xs sm:text-sm font-medium text-slate-500">
                {language === 'gu'
                  ? 'સુપરવાઇઝર પાસ'
                  : language === 'hi'
                    ? 'सुपरवाइज़र सत्यापित'
                    : 'Supervisor Verified'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
                {verifiedCount} / {assignedCount}
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-slate-900">
            {language === 'gu'
              ? '૬ વેરહાઉસ તાલીમ મોડ્યુલ'
              : language === 'hi'
                ? '6 वेयरहाउस ट्रेनिंग मॉड्यूल'
                : '6 Warehouse Training Modules'}
          </h2>
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl">
            <button
              type="button"
              onClick={() => setViewFilter('all')}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                viewFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-700'
              }`}
            >
              {t(UI_STRINGS.allModules, language)} (6)
            </button>
            <button
              type="button"
              onClick={() => setViewFilter('assigned')}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                viewFilter === 'assigned' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-700'
              }`}
            >
              {t(UI_STRINGS.assignedToYou, language)} ({assignedCount})
            </button>
          </div>
        </div>

        {/* 6 Large Visual Training Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleModules.map((mod) => {
            const prog = progressMap[mod.id];
            const isAssigned = employee.assignedModules.includes(mod.id);
            const percent = getModuleCompletionPercent(mod.id, mod.steps.length);
            const { total, level } = calculateCompetency(
              prog?.theoryScore ?? null,
              prog?.simulationScore ?? null,
              prog?.physicalScore ?? null,
              prog?.supervisorVerified ?? false
            );

            const needsRetraining = level === 'Retraining Required';
            const isCertified = level === 'Excellent' || level === 'Competent';

            return (
              <article
                key={mod.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-0.5"
              >
                <div>
                  {/* Large Warehouse Photograph */}
                  <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                    {!brokenImages[mod.id] ? (
                      <img
                        src={mod.imageUrl}
                        alt={mod.title.en}
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenImages((prev) => ({ ...prev, [mod.id]: true }))}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-white p-6 text-center">
                        <Warehouse className="h-12 w-12 text-orange-400 mb-2" />
                        <span className="font-bold text-lg">{mod.code}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="text-xs font-semibold text-orange-300 tabular-nums">
                        Module 0{mod.order} · {mod.durationMins} min
                        {isAssigned ? ' · Assigned' : ''}
                      </div>
                      <h3 className="text-xl font-extrabold leading-snug mt-0.5">
                        {t(mod.shortTitle, language)}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-2">
                      {t(mod.subtitle, language)}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                        <span className="text-slate-600">
                          {language === 'gu'
                            ? 'તાલીમ પ્રગતિ'
                            : language === 'hi'
                              ? 'ट्रेनिंग प्रगति'
                              : 'Training Progress'}
                        </span>
                        <span className="text-slate-900 font-mono tabular-nums">{percent}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isCertified
                              ? 'bg-emerald-600'
                              : needsRetraining
                                ? 'bg-red-600'
                                : 'bg-orange-600'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    {/* Clean Unboxed Status & Score Readout */}
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm pt-1">
                      <div className="flex items-center gap-1.5 font-semibold">
                        {isCertified ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                            <span className="text-emerald-700">{getCompetencyLabel(level, language)}</span>
                          </>
                        ) : needsRetraining ? (
                          <>
                            <AlertTriangle className="h-4 w-4 text-red-700 shrink-0" />
                            <span className="text-red-700">{getCompetencyLabel(level, language)}</span>
                          </>
                        ) : prog?.theoryScore !== null || prog?.simulationScore !== null ? (
                          <>
                            <Clock className="h-4 w-4 text-amber-700 shrink-0" />
                            <span className="text-amber-800">{getCompetencyLabel(level, language)}</span>
                          </>
                        ) : (
                          <span className="text-slate-500">
                            {language === 'gu'
                              ? 'શરૂ કરવા માટે તૈયાર'
                              : language === 'hi'
                                ? 'शुरू करने के लिए तैयार'
                                : 'Ready to Start'}
                          </span>
                        )}
                      </div>

                      {total !== null && (
                        <span className="font-mono font-bold text-slate-900 tabular-nums">
                          {total}/100
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Big Action Buttons */}
                <div className="px-5 pb-5 pt-1 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onStartModule(mod.id)}
                    className="flex-1 min-h-[52px] px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 active:scale-[0.98] text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                  >
                    <Play className="h-5 w-5 fill-current shrink-0" />
                    <span>
                      {percent === 0
                        ? t(UI_STRINGS.startTraining, language)
                        : percent < 90
                          ? t(UI_STRINGS.continueTraining, language)
                          : t(UI_STRINGS.reviewTraining, language)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenChecklist(mod.id)}
                    title={t(UI_STRINGS.printChecklist, language)}
                    aria-label={t(UI_STRINGS.printChecklist, language)}
                    className="min-h-[52px] min-w-[52px] rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0"
                  >
                    <FileText className="h-5 w-5" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}
