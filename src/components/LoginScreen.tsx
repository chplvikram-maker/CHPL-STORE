import { useState } from 'react';
import { User } from 'firebase/auth';
import {
  ShieldCheck,
  HardHat,
  Delete,
  LogIn,
  Volume2,
  ArrowLeft,
  Cloud,
  UploadCloud,
  LogOut,
} from 'lucide-react';
import { Employee, Language, UserRole } from '../types/warehouse';
import { SUPERVISOR_PIN } from '../data/sampleData';
import { t, UI_STRINGS } from '../data/translations';
import { speakInstruction } from '../utils/audio';

export interface CloudStatusProps {
  authReady: boolean;
  firebaseUser: User | null;
  isCloudAdmin: boolean;
  cloudLoading: boolean;
  hasCloudData: boolean;
  cloudNotice: string;
  onGoogleSignIn: () => void;
  onGoogleSignOut: () => void;
  onInitializeCloudSeed: () => void;
  onRefreshCloud: () => void;
}

interface LoginScreenProps {
  employees: Employee[];
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onLoginEmployee: (employee: Employee) => void;
  onLoginSupervisor: () => void;
  cloudStatus: CloudStatusProps;
}

export function LoginScreen({
  employees,
  language,
  onChangeLanguage,
  onLoginEmployee,
  onLoginSupervisor,
  cloudStatus,
}: LoginScreenProps) {
  const [role, setRole] = useState<UserRole>('employee');
  const [selectedEmpId, setSelectedEmpId] = useState<string>(employees[0]?.id ?? '');
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [deptFilter, setDeptFilter] = useState<'ALL' | 'RM' | 'PM'>('ALL');

  const activeEmployees = employees.filter(
    (e) => e.active && (deptFilter === 'ALL' || e.department === deptFilter)
  );
  const selectedEmployee = employees.find((e) => e.id === selectedEmpId) || activeEmployees[0];

  const handleDigit = (digit: string) => {
    setErrorMsg('');
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      if (nextPin.length === 4) {
        verifyPin(nextPin);
      }
    }
  };

  const handleBackspace = () => {
    setErrorMsg('');
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setErrorMsg('');
    setPin('');
  };

  const verifyPin = (candidatePin: string) => {
    if (role === 'supervisor') {
      if (candidatePin === SUPERVISOR_PIN) {
        onLoginSupervisor();
      } else {
        setErrorMsg(t(UI_STRINGS.wrongPin, language));
        setPin('');
      }
      return;
    }

    if (!selectedEmployee) {
      setErrorMsg(t(UI_STRINGS.selectYourName, language));
      setPin('');
      return;
    }

    if (candidatePin === selectedEmployee.pin) {
      onLoginEmployee(selectedEmployee);
    } else {
      setErrorMsg(t(UI_STRINGS.wrongPin, language));
      setPin('');
    }
  };

  const handleVoiceHelp = () => {
    const msg =
      language === 'gu'
        ? 'નમસ્તે! પહેલા તમારું નામ પસંદ કરો અને પછી ૪ અંકનો પિન દબાવો.'
        : language === 'hi'
          ? 'नमस्ते! पहले अपना नाम चुनें और फिर 4 अंकों का पिन दबाएं।'
          : 'Welcome! First tap your name on the left, then enter your 4-digit PIN on the keypad.';
    speakInstruction(msg, language);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-slate-900 flex flex-col">
      {/* Clean 3-Zone Top Bar */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            CHPL STORE
          </div>

          {/* Language Selector Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl" role="group" aria-label="Language">
            {(
              [
                { id: 'gu', label: 'ગુજરાતી' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`min-h-[40px] px-3 sm:px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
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
            onClick={handleVoiceHelp}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Volume2 className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{t(UI_STRINGS.listenAudio, language)}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10">
        <div className="mb-6 sm:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">
              AquaPure Liquid Manufacturing · RM &amp; PM Stores · Odoo Practice
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 text-balance">
              {t(UI_STRINGS.appSubtitle, language)}
            </h1>
          </div>

          {cloudStatus.authReady && (
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3">
              {cloudStatus.firebaseUser ? (
                <>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                    <Cloud className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span className="font-semibold truncate max-w-[200px]">
                      {cloudStatus.firebaseUser.email}
                    </span>
                  </div>
                  {cloudStatus.isCloudAdmin && !cloudStatus.hasCloudData && (
                    <button
                      type="button"
                      disabled={cloudStatus.cloudLoading}
                      onClick={cloudStatus.onInitializeCloudSeed}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <UploadCloud className="h-4 w-4" />
                      <span>Upload Pilot Data</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={cloudStatus.onGoogleSignOut}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={cloudStatus.onGoogleSignIn}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                >
                  <Cloud className="h-4 w-4 text-orange-400" />
                  <span>
                    {language === 'gu'
                      ? 'ક્લાઉડ સિંક (Google Sign-In)'
                      : language === 'hi'
                        ? 'क्लाउड सिंक (Google Sign-In)'
                        : 'Cloud Sync (Google Sign-In)'}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {cloudStatus.cloudNotice && (
          <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm font-semibold text-amber-950">
            {cloudStatus.cloudNotice}
          </div>
        )}

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-3 max-w-xl mb-6">
          <button
            type="button"
            onClick={() => {
              setRole('employee');
              setPin('');
              setErrorMsg('');
            }}
            className={`min-h-[56px] px-4 py-3 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
              role === 'employee'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
            }`}
          >
            <HardHat className={`h-6 w-6 shrink-0 ${role === 'employee' ? 'text-orange-400' : 'text-slate-600'}`} />
            <span className="font-bold text-base sm:text-lg whitespace-nowrap truncate">
              {t(UI_STRINGS.employeeMode, language)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole('supervisor');
              setPin('');
              setErrorMsg('');
            }}
            className={`min-h-[56px] px-4 py-3 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
              role === 'supervisor'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
            }`}
          >
            <ShieldCheck className={`h-6 w-6 shrink-0 ${role === 'supervisor' ? 'text-orange-400' : 'text-slate-600'}`} />
            <span className="font-bold text-base sm:text-lg whitespace-nowrap truncate">
              {t(UI_STRINGS.supervisorMode, language)}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Employee Picker or Supervisor Info */}
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            {role === 'employee' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {t(UI_STRINGS.selectYourName, language)}
                  </h2>

                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(['ALL', 'RM', 'PM'] as const).map((dept) => (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setDeptFilter(dept)}
                        className={`min-h-[36px] px-3 py-1 text-xs font-bold rounded-md transition-colors whitespace-nowrap ${
                          deptFilter === dept
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {dept === 'ALL' ? 'All (RM + PM)' : `${dept} Store`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeEmployees.map((emp) => {
                    const isSelected = selectedEmployee?.id === emp.id;
                    return (
                      <button
                        key={emp.id}
                        type="button"
                        onClick={() => {
                          setSelectedEmpId(emp.id);
                          setPin('');
                          setErrorMsg('');
                        }}
                        className={`min-h-[68px] p-4 rounded-xl border text-left transition-colors flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-orange-50 border-orange-600 text-slate-900 ring-2 ring-orange-600/20'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-base text-slate-900 truncate">{emp.name}</div>
                          <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                            {emp.empCode} · {emp.department} Store · PIN: {emp.pin}
                          </div>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-orange-600 bg-orange-600' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  {t(UI_STRINGS.supervisorMode, language)}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  {language === 'gu'
                    ? 'સુપરવાઇઝર ડેશબોર્ડમાં કર્મચારીઓ ઉમેરવા, તાલીમ સોંપવી, પ્રેક્ટિકલ પરીક્ષાના ૫૦ ગુણ આપવા, A4 ચેકલિસ્ટ પ્રિન્ટ કરવી અને Excel રિપોર્ટ ડાઉનલોડ કરવાની સુવિધા છે.'
                    : language === 'hi'
                      ? 'सुपरवाइज़र डैशबोर्ड में कर्मचारी जोड़ने, ट्रेनिंग सौंपने, प्रैक्टिकल परीक्षा के 50 अंक देने, A4 चेकलिस्ट प्रिंट करने और Excel रिपोर्ट डाउनलोड करने की सुविधा है।'
                      : 'Access the Supervisor Console to manage RM & PM store staff, assign modules, verify physical practical demonstrations (50 marks), print A4 checklists, and export Excel reports.'}
                </p>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm text-slate-700">
                  <div className="font-bold text-slate-900">Pilot Demo Credentials</div>
                  <div className="tabular-nums">
                    Supervisor PIN: <span className="font-mono font-bold text-slate-900">{SUPERVISOR_PIN}</span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Employee &amp; Supervisor permissions are strictly separated. Employees cannot modify scores or certify themselves.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setRole('employee');
                    setPin('');
                    setErrorMsg('');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 min-h-[44px]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t(UI_STRINGS.employeeMode, language)}</span>
                </button>
              </div>
            )}
          </section>

          {/* Right Column: Giant Touch-Friendly PIN Pad */}
          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <div className="text-center mb-5">
              <div className="text-sm font-medium text-slate-500">
                {role === 'employee'
                  ? selectedEmployee
                    ? `${selectedEmployee.name} · ${selectedEmployee.empCode}`
                    : t(UI_STRINGS.selectYourName, language)
                  : 'Warehouse Supervisor · Admin Access'}
              </div>
              <h2 className="text-lg font-bold text-slate-900 mt-1">
                {t(UI_STRINGS.enterPin, language)}
              </h2>

              {/* PIN Dots */}
              <div className="flex items-center justify-center gap-4 mt-4" aria-label="PIN display">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-2xl font-bold tabular-nums transition-colors ${
                      pin.length > idx
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-400'
                    }`}
                  >
                    {pin.length > idx ? '•' : ''}
                  </div>
                ))}
              </div>

              {errorMsg && (
                <p className="mt-3 text-sm font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigit(digit)}
                  className="h-14 sm:h-16 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.97] text-slate-900 font-mono text-2xl font-bold transition-transform"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleClear}
                className="h-14 sm:h-16 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.97] text-slate-700 text-sm font-bold transition-transform"
              >
                {t(UI_STRINGS.clear, language)}
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="h-14 sm:h-16 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.97] text-slate-900 font-mono text-2xl font-bold transition-transform"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleBackspace}
                aria-label="Backspace"
                className="h-14 sm:h-16 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.97] text-slate-700 flex items-center justify-center transition-transform"
              >
                <Delete className="h-6 w-6" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => verifyPin(pin)}
              disabled={pin.length !== 4}
              className="mt-5 w-full min-h-[52px] rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-lg flex items-center justify-center gap-2 transition-colors"
            >
              <LogIn className="h-5 w-5" />
              <span>{t(UI_STRINGS.login, language)}</span>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
