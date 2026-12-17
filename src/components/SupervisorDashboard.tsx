import { useMemo, useState } from 'react';
import {
  Users,
  ClipboardCheck,
  BarChart3,
  History,
  Settings,
  Download,
  Printer,
  Plus,
  Search,
  AlertTriangle,
  CheckCircle2,
  LogOut,
  Edit3,
  FileText,
  X,
  RotateCcw,
  Cloud,
  UploadCloud,
  RefreshCw,
} from 'lucide-react';
import {
  AppState,
  Department,
  Employee,
  Language,
  ModuleId,
  OdooConfig,
} from '../types/warehouse';
import { TRAINING_MODULES, getModuleById } from '../data/modulesData';
import { ALL_MODULE_IDS, SUPERVISOR_NAME } from '../data/sampleData';
import { calculateCompetency } from '../data/translations';
import { exportHistoryCSV, exportTrainingReportCSV } from '../services/storageService';
import { CloudStatusProps } from './LoginScreen';

type SupervisorTab = 'overview' | 'employees' | 'verify' | 'history' | 'odoo_config';

interface SupervisorDashboardProps {
  state: AppState;
  language: Language;
  onAddEmployee: (emp: Omit<Employee, 'id'>) => void;
  onUpdateEmployee: (emp: Employee) => void;
  onVerifyPractical: (params: {
    employeeId: string;
    moduleId: ModuleId;
    physicalScore: number;
    remarks: string;
    practicalChecks: Record<number, { understood: boolean; demonstrated: boolean }>;
  }) => void;
  onUpdateOdooConfig: (config: OdooConfig) => void;
  onResetDemoData: () => void;
  onOpenChecklist: (employeeId: string, moduleId: ModuleId) => void;
  onLogout: () => void;
  cloudStatus: CloudStatusProps;
}

export function SupervisorDashboard({
  state,
  onAddEmployee,
  onUpdateEmployee,
  onVerifyPractical,
  onUpdateOdooConfig,
  onResetDemoData,
  onOpenChecklist,
  onLogout,
  cloudStatus,
}: SupervisorDashboardProps) {
  const [activeTab, setActiveTab] = useState<SupervisorTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState<'ALL' | Department>('ALL');

  // Add/Edit Employee Modal State
  const [empModalOpen, setEmpModalOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
  const [formName, setFormName] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formDept, setFormDept] = useState<Department>('RM');
  const [formDesignation, setFormDesignation] = useState('Warehouse Operator');
  const [formPin, setFormPin] = useState('1009');
  const [formLang, setFormLang] = useState<Language>('gu');
  const [formAssigned, setFormAssigned] = useState<ModuleId[]>([...ALL_MODULE_IDS]);

  // Practical Verification State
  const [verifyEmpId, setVerifyEmpId] = useState<string>(state.employees[0]?.id || '');
  const [verifyModId, setVerifyModId] = useState<ModuleId>('inward');
  const [physicalScoreInput, setPhysicalScoreInput] = useState<number>(40);
  const [remarksInput, setRemarksInput] = useState<string>('');
  const [checksDraft, setChecksDraft] = useState<
    Record<number, { understood: boolean; demonstrated: boolean }>
  >({});
  const [verifySavedMsg, setVerifySavedMsg] = useState<string>('');

  // Odoo Config Form State
  const [configDraft, setConfigDraft] = useState<OdooConfig>(state.odooConfig);
  const [configSavedMsg, setConfigSavedMsg] = useState('');

  // Compute Dashboard KPIs
  const metrics = useMemo(() => {
    const totalEmployees = state.employees.length;
    let totalAssigned = 0;
    let totalVerifiedCompleted = 0;
    let totalPending = 0;
    let verifiedScoreSum = 0;
    let verifiedScoreCount = 0;

    const retrainingList: {
      employee: Employee;
      moduleId: ModuleId;
      totalScore: number;
      remarks: string;
    }[] = [];

    const competentEmployeeIds = new Set<string>();
    const retrainingEmployeeIds = new Set<string>();

    const moduleStats = TRAINING_MODULES.map((mod) => {
      let assigned = 0;
      let verified = 0;
      let scoreSum = 0;
      let scoreCount = 0;

      for (const emp of state.employees) {
        const isAssigned = emp.assignedModules.includes(mod.id);
        const prog = state.progressByEmployee[emp.id]?.[mod.id];
        if (isAssigned) {
          assigned++;
          totalAssigned++;
          if (prog?.supervisorVerified && prog.physicalScore !== null) {
            verified++;
            totalVerifiedCompleted++;
            const { total, level } = calculateCompetency(
              prog.theoryScore,
              prog.simulationScore,
              prog.physicalScore,
              true
            );
            if (total !== null) {
              scoreSum += total;
              scoreCount++;
              verifiedScoreSum += total;
              verifiedScoreCount++;

              if (level === 'Excellent' || level === 'Competent') {
                competentEmployeeIds.add(emp.id);
              }
              if (level === 'Retraining Required') {
                retrainingEmployeeIds.add(emp.id);
                retrainingList.push({
                  employee: emp,
                  moduleId: mod.id,
                  totalScore: total,
                  remarks: prog.supervisorRemarks || 'Score below 60 — schedule practical retraining.',
                });
              }
            }
          } else {
            totalPending++;
          }
        }
      }

      return {
        module: mod,
        assigned,
        verified,
        avgScore: scoreCount > 0 ? Math.round(scoreSum / scoreCount) : 0,
      };
    });

    const avgTestScore =
      verifiedScoreCount > 0 ? Math.round(verifiedScoreSum / verifiedScoreCount) : 0;

    return {
      totalEmployees,
      totalAssigned,
      totalVerifiedCompleted,
      totalPending,
      avgTestScore,
      competentEmployees: competentEmployeeIds.size,
      retrainingEmployees: retrainingEmployeeIds.size,
      retrainingList,
      moduleStats,
    };
  }, [state]);

  const filteredEmployees = state.employees.filter((emp) => {
    const matchesDept = deptFilter === 'ALL' || emp.department === deptFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      emp.name.toLowerCase().includes(q) ||
      emp.empCode.toLowerCase().includes(q) ||
      emp.designation.toLowerCase().includes(q);
    return matchesDept && matchesSearch;
  });

  const openAddEmployeeModal = () => {
    setEditingEmp(null);
    const nextNum = state.employees.length + 1;
    setFormName('');
    setFormCode(`WH-RM-0${nextNum}`);
    setFormDept('RM');
    setFormDesignation('Store Material Handler');
    setFormPin(String(1000 + nextNum));
    setFormLang('gu');
    setFormAssigned([...ALL_MODULE_IDS]);
    setEmpModalOpen(true);
  };

  const openEditEmployeeModal = (emp: Employee) => {
    setEditingEmp(emp);
    setFormName(emp.name);
    setFormCode(emp.empCode);
    setFormDept(emp.department);
    setFormDesignation(emp.designation);
    setFormPin(emp.pin);
    setFormLang(emp.preferredLanguage);
    setFormAssigned([...emp.assignedModules]);
    setEmpModalOpen(true);
  };

  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formCode.trim() || formPin.length !== 4) return;

    if (editingEmp) {
      onUpdateEmployee({
        ...editingEmp,
        name: formName.trim(),
        empCode: formCode.trim().toUpperCase(),
        department: formDept,
        designation: formDesignation.trim(),
        pin: formPin,
        preferredLanguage: formLang,
        assignedModules: formAssigned,
      });
    } else {
      onAddEmployee({
        name: formName.trim(),
        empCode: formCode.trim().toUpperCase(),
        department: formDept,
        designation: formDesignation.trim(),
        pin: formPin,
        preferredLanguage: formLang,
        assignedModules: formAssigned,
        joinedDate: new Date().toISOString().split('T')[0],
        active: true,
      });
    }
    setEmpModalOpen(false);
  };

  const loadVerificationTarget = (empId: string, modId: ModuleId) => {
    setVerifyEmpId(empId);
    setVerifyModId(modId);
    const prog = state.progressByEmployee[empId]?.[modId];
    setPhysicalScoreInput(prog?.physicalScore ?? 40);
    setRemarksInput(prog?.supervisorRemarks ?? '');
    const mod = getModuleById(modId);
    const initialChecks: Record<number, { understood: boolean; demonstrated: boolean }> = {};
    mod.practicalChecklistItems.forEach((_, idx) => {
      initialChecks[idx] = prog?.practicalChecks[idx] ?? { understood: true, demonstrated: true };
    });
    setChecksDraft(initialChecks);
    setVerifySavedMsg('');
  };

  const handleTabSwitch = (tab: SupervisorTab) => {
    setActiveTab(tab);
    if (tab === 'verify' && verifyEmpId) {
      loadVerificationTarget(verifyEmpId, verifyModId);
    }
  };

  const selectedVerifyEmp = state.employees.find((e) => e.id === verifyEmpId) || state.employees[0];
  const selectedVerifyMod = getModuleById(verifyModId);
  const selectedVerifyProg = selectedVerifyEmp
    ? state.progressByEmployee[selectedVerifyEmp.id]?.[verifyModId]
    : undefined;

  const previewTotal =
    (selectedVerifyProg?.theoryScore ?? 0) +
    (selectedVerifyProg?.simulationScore ?? 0) +
    physicalScoreInput;
  const previewCompetency = calculateCompetency(
    selectedVerifyProg?.theoryScore ?? 0,
    selectedVerifyProg?.simulationScore ?? 0,
    physicalScoreInput,
    true
  ).level;

  const handleSubmitVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVerifyEmp) return;
    onVerifyPractical({
      employeeId: selectedVerifyEmp.id,
      moduleId: verifyModId,
      physicalScore: physicalScoreInput,
      remarks: remarksInput.trim() || 'Physical practical demonstration verified on warehouse floor.',
      practicalChecks: checksDraft,
    });
    setVerifySavedMsg(
      `Saved verification for ${selectedVerifyEmp.name} — ${selectedVerifyMod.code} (${previewTotal}/100 · ${previewCompetency})`
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-slate-900 pb-16">
      {/* Clean 3-Zone Top Header */}
      <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <div className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            CHPL STORE Supervisor
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'employees', label: 'Employees' },
                { id: 'verify', label: 'Physical Verification' },
                { id: 'history', label: 'Audit History' },
                { id: 'odoo_config', label: 'Odoo Config' },
              ] as const
            ).map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleTabSwitch(nav.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === nav.id
                    ? 'text-slate-950 font-extrabold underline underline-offset-8 decoration-2 decoration-orange-600'
                    : 'hover:text-slate-900'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 space-y-6">
        {/* Sub-header & Action Toolbar */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500 font-medium">
              {SUPERVISOR_NAME} · {state.odooConfig.companyName}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Warehouse Training Management Console
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {cloudStatus.authReady && !cloudStatus.firebaseUser && (
              <button
                type="button"
                onClick={cloudStatus.onGoogleSignIn}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Cloud className="h-4 w-4 text-orange-400 shrink-0" />
                <span>Connect Cloud Sync</span>
              </button>
            )}
            {cloudStatus.firebaseUser && cloudStatus.isCloudAdmin && !cloudStatus.hasCloudData && (
              <button
                type="button"
                disabled={cloudStatus.cloudLoading}
                onClick={cloudStatus.onInitializeCloudSeed}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <UploadCloud className="h-4 w-4 shrink-0" />
                <span>Upload Pilot Data to Cloud</span>
              </button>
            )}
            {cloudStatus.firebaseUser && cloudStatus.hasCloudData && (
              <button
                type="button"
                disabled={cloudStatus.cloudLoading}
                onClick={cloudStatus.onRefreshCloud}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <RefreshCw className={`h-4 w-4 shrink-0 ${cloudStatus.cloudLoading ? 'animate-spin' : ''}`} />
                <span>Sync Cloud</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => exportTrainingReportCSV(state)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>Export Excel (CSV)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Printer className="h-4 w-4 shrink-0" />
              <span>Print Report</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Navigation */}
        <div className="no-print lg:hidden flex items-center gap-1.5 overflow-x-auto pb-1">
          {(
            [
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'employees', label: 'Employees', icon: Users },
              { id: 'verify', label: 'Verify Skills', icon: ClipboardCheck },
              { id: 'history', label: 'History', icon: History },
              { id: 'odoo_config', label: 'Odoo Config', icon: Settings },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabSwitch(item.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === item.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* KPI SUMMARY STRIP */}
        <section className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'Total Employees', value: metrics.totalEmployees, tone: 'text-slate-900' },
            { label: 'Assigned Training', value: metrics.totalAssigned, tone: 'text-slate-900' },
            { label: 'Verified Completed', value: metrics.totalVerifiedCompleted, tone: 'text-emerald-700' },
            { label: 'Training Pending', value: metrics.totalPending, tone: 'text-amber-700' },
            { label: 'Avg Test Score', value: `${metrics.avgTestScore}/100`, tone: 'text-slate-900' },
            { label: 'Competent Staff', value: metrics.competentEmployees, tone: 'text-emerald-700' },
            { label: 'Need Retraining', value: metrics.retrainingEmployees, tone: 'text-red-700' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between"
            >
              <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
              <div className={`text-2xl font-mono font-extrabold tabular-nums mt-1.5 ${kpi.tone}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </section>

        {/* TAB 1: OVERVIEW & MODULE-WISE PERFORMANCE */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Module-wise Performance Table */}
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900">Module-wise Performance</h2>
                <span className="text-xs font-semibold text-slate-500">6 Core Warehouse Modules</span>
              </div>

              <div className="space-y-4">
                {metrics.moduleStats.map(({ module, assigned, verified, avgScore }) => {
                  const completionPct = assigned > 0 ? Math.round((verified / assigned) * 100) : 0;
                  return (
                    <div key={module.id} className="space-y-1.5 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <div className="font-bold text-slate-900">
                          0{module.order}. {module.code} — {module.title.en}
                        </div>
                        <div className="font-mono text-xs font-bold text-slate-700 tabular-nums whitespace-nowrap">
                          {verified}/{assigned} verified · Avg {avgScore}/100
                        </div>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-slate-900 rounded-full"
                          style={{ width: `${completionPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Employees Requiring Retraining & Action Needed */}
            <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-700" />
                  <span>Retraining Required (&lt;60)</span>
                </h2>
                <span className="font-mono text-xs font-bold text-red-700 tabular-nums">
                  {metrics.retrainingList.length} cases
                </span>
              </div>

              {metrics.retrainingList.length === 0 ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-semibold text-emerald-900">
                  All verified employees currently meet competency standards.
                </div>
              ) : (
                <div className="space-y-3">
                  {metrics.retrainingList.map((item) => {
                    const mod = getModuleById(item.moduleId);
                    return (
                      <div
                        key={`${item.employee.id}-${item.moduleId}`}
                        className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-bold text-slate-900">{item.employee.name}</div>
                            <div className="text-xs text-slate-600 tabular-nums">
                              {item.employee.empCode} · {item.employee.department} Store · {mod.code}
                            </div>
                          </div>
                          <div className="font-mono font-extrabold text-red-800 text-lg tabular-nums">
                            {item.totalScore}/100
                          </div>
                        </div>
                        <p className="text-xs text-red-950">{item.remarks}</p>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              loadVerificationTarget(item.employee.id, item.moduleId);
                              setActiveTab('verify');
                            }}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
                          >
                            Re-Verify Practical
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenChecklist(item.employee.id, item.moduleId)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-bold"
                          >
                            A4 Checklist
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Ready for Supervisor Physical Verification */}
              <div className="pt-3 border-t border-slate-200 space-y-2.5">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Awaiting Supervisor Physical Verification
                </h3>
                <div className="space-y-2">
                  {state.employees.flatMap((emp) =>
                    emp.assignedModules
                      .filter((mId) => {
                        const p = state.progressByEmployee[emp.id]?.[mId];
                        return (
                          p &&
                          !p.supervisorVerified &&
                          (p.theoryScore !== null || p.simulationScore !== null)
                        );
                      })
                      .map((mId) => {
                        const p = state.progressByEmployee[emp.id][mId];
                        return (
                          <div
                            key={`${emp.id}-${mId}`}
                            className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2"
                          >
                            <div className="text-xs sm:text-sm">
                              <div className="font-bold text-slate-900">
                                {emp.name} · {mId.toUpperCase()}
                              </div>
                              <div className="text-slate-600 font-mono text-xs tabular-nums">
                                Theory: {p.theoryScore ?? '--'}/20 · Sim: {p.simulationScore ?? '--'}/30
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                loadVerificationTarget(emp.id, mId);
                                setActiveTab('verify');
                              }}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold whitespace-nowrap"
                            >
                              Verify Now
                            </button>
                          </div>
                        );
                      })
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: EMPLOYEES & ASSIGNMENTS */}
        {activeTab === 'employees' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[220px] max-w-sm">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search employee name or ID..."
                    className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  {(['ALL', 'RM', 'PM'] as const).map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setDeptFilter(dept)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold ${
                        deptFilter === dept
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600'
                      }`}
                    >
                      {dept === 'ALL' ? 'All Stores' : `${dept} Store`}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={openAddEmployeeModal}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                <span>Add Employee</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                  <tr>
                    <th className="px-4 py-3 font-bold">Employee</th>
                    <th className="px-4 py-3 font-bold">Store / PIN</th>
                    <th className="px-4 py-3 font-bold">Assigned Modules</th>
                    <th className="px-4 py-3 font-bold text-right">Verified</th>
                    <th className="px-4 py-3 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredEmployees.map((emp) => {
                    const progMap = state.progressByEmployee[emp.id];
                    const verifiedCount = emp.assignedModules.filter(
                      (m) => progMap?.[m]?.supervisorVerified
                    ).length;

                    return (
                      <tr key={emp.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5">
                          <div className="font-bold text-slate-900">{emp.name}</div>
                          <div className="text-xs text-slate-500">
                            {emp.empCode} · {emp.designation}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs tabular-nums">
                          <div className="font-bold text-slate-800">{emp.department} Store</div>
                          <div className="text-slate-500">PIN: {emp.pin}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                            {emp.assignedModules.map((mId) => {
                              const p = progMap?.[mId];
                              const { total, level } = calculateCompetency(
                                p?.theoryScore ?? null,
                                p?.simulationScore ?? null,
                                p?.physicalScore ?? null,
                                p?.supervisorVerified ?? false
                              );
                              const color =
                                level === 'Excellent' || level === 'Competent'
                                  ? 'text-emerald-700 font-bold'
                                  : level === 'Retraining Required'
                                    ? 'text-red-700 font-bold'
                                    : level === 'Needs Improvement'
                                      ? 'text-amber-700 font-bold'
                                      : 'text-slate-500';
                              return (
                                <button
                                  key={mId}
                                  type="button"
                                  onClick={() => {
                                    loadVerificationTarget(emp.id, mId);
                                    setActiveTab('verify');
                                  }}
                                  className={`hover:underline font-mono tabular-nums ${color}`}
                                >
                                  {mId.toUpperCase()}
                                  {total !== null ? `(${total})` : ''}
                                </button>
                              );
                            })}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-bold tabular-nums">
                          {verifiedCount} / {emp.assignedModules.length}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditEmployeeModal(emp)}
                              className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 inline-flex items-center gap-1"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              <span>Edit / Assign</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onOpenChecklist(emp.id, emp.assignedModules[0] || 'inward')
                              }
                              className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white inline-flex items-center gap-1"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              <span>A4 Sheet</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: PHYSICAL PRACTICAL ASSESSMENT & COMPETENCY VERIFICATION */}
        {activeTab === 'verify' && selectedVerifyEmp && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Supervisor Physical Practical Verification (50 Marks)
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Observe physical warehouse demonstration on the floor before certifying competency.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenChecklist(selectedVerifyEmp.id, verifyModId)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold inline-flex items-center gap-2"
              >
                <Printer className="h-4 w-4" />
                <span>Open Printable A4 Checklist</span>
              </button>
            </div>

            {/* Target Picker */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-600">Select Employee</span>
                <select
                  value={selectedVerifyEmp.id}
                  onChange={(e) => loadVerificationTarget(e.target.value, verifyModId)}
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-900"
                >
                  {state.employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.empCode} · {emp.department} Store)
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-600">Select Training Module</span>
                <select
                  value={verifyModId}
                  onChange={(e) =>
                    loadVerificationTarget(selectedVerifyEmp.id, e.target.value as ModuleId)
                  }
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-900"
                >
                  {TRAINING_MODULES.map((mod) => (
                    <option key={mod.id} value={mod.id}>
                      Module 0{mod.order}: {mod.code} — {mod.title.en}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {verifySavedMsg && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                <span>{verifySavedMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmitVerification} className="space-y-6">
              {/* Practical Steps Checkboxes */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Practical Demonstration Checklist ({selectedVerifyMod.code})
                </h3>
                <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                  {selectedVerifyMod.practicalChecklistItems.map((item, idx) => {
                    const row = checksDraft[idx] ?? { understood: false, demonstrated: false };
                    return (
                      <div
                        key={idx}
                        className="p-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="text-sm">
                          <div className="font-bold text-slate-900">
                            {idx + 1}. {item.en}
                          </div>
                          <div className="text-xs text-slate-500">{item.gu}</div>
                        </div>
                        <div className="flex items-center gap-4 shrink-0 text-xs font-bold">
                          <label className="inline-flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                            <input
                              type="checkbox"
                              checked={row.understood}
                              onChange={(e) =>
                                setChecksDraft((prev) => ({
                                  ...prev,
                                  [idx]: { ...row, understood: e.target.checked },
                                }))
                              }
                              className="w-4 h-4 accent-slate-900"
                            />
                            <span>Understood</span>
                          </label>
                          <label className="inline-flex items-center gap-1.5 cursor-pointer min-h-[36px]">
                            <input
                              type="checkbox"
                              checked={row.demonstrated}
                              onChange={(e) =>
                                setChecksDraft((prev) => ({
                                  ...prev,
                                  [idx]: { ...row, demonstrated: e.target.checked },
                                }))
                              }
                              className="w-4 h-4 accent-emerald-700"
                            />
                            <span>Demonstrated</span>
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Score Entry & Live 100-Mark Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="physical-score" className="text-sm font-bold text-slate-900">
                        Physical Practical Assessment Score (0–50 Marks)
                      </label>
                      <span className="font-mono text-xl font-extrabold text-orange-600 tabular-nums">
                        {physicalScoreInput} / 50
                      </span>
                    </div>
                    <input
                      id="physical-score"
                      type="range"
                      min={0}
                      max={50}
                      value={physicalScoreInput}
                      onChange={(e) => setPhysicalScoreInput(Number(e.target.value))}
                      className="w-full h-3 accent-orange-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs font-mono text-slate-500">
                      <span>0 (Fail)</span>
                      <span>25 (Basic)</span>
                      <span>38 (Good)</span>
                      <span>50 (Excellent)</span>
                    </div>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-sm font-bold text-slate-900">Supervisor Remarks</span>
                    <textarea
                      rows={3}
                      value={remarksInput}
                      onChange={(e) => setRemarksInput(e.target.value)}
                      placeholder="Write practical observations, strengths, or retraining guidance..."
                      className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:outline-none focus:border-slate-900"
                    />
                  </label>
                </div>

                {/* Live Competency Calculation Card */}
                <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    Live Total Score Preview
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span>Theory Quiz (App):</span>
                      <span className="font-mono font-bold tabular-nums">
                        {selectedVerifyProg?.theoryScore ?? 0} / 20
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Odoo Simulation:</span>
                      <span className="font-mono font-bold tabular-nums">
                        {selectedVerifyProg?.simulationScore ?? 0} / 30
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Physical Practical:</span>
                      <span className="font-mono font-bold tabular-nums">
                        {physicalScoreInput} / 50
                      </span>
                    </div>
                    <div className="pt-2 border-t border-slate-300 flex justify-between text-base font-extrabold">
                      <span>Total Score:</span>
                      <span className="font-mono tabular-nums">{previewTotal} / 100</span>
                    </div>
                  </div>

                  <div className="pt-1">
                    <div className="text-xs text-slate-500 font-semibold">Resulting Competency</div>
                    <div
                      className={`text-lg font-extrabold mt-0.5 ${
                        previewCompetency === 'Retraining Required'
                          ? 'text-red-700'
                          : previewCompetency === 'Needs Improvement'
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                      }`}
                    >
                      {previewCompetency}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm"
                  >
                    Save &amp; Verify Employee Competency
                  </button>
                </div>
              </div>
            </form>
          </section>
        )}

        {/* TAB 4: AUDIT-FRIENDLY TRAINING HISTORY */}
        {activeTab === 'history' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Audit-Friendly Training History
                </h2>
                <p className="text-xs text-slate-500">
                  Complete record of scores, supervisor verifications, remarks, and competency status
                </p>
              </div>
              <button
                type="button"
                onClick={() => exportHistoryCSV(state.history)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                <span>Export History CSV</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                  <tr>
                    <th className="px-4 py-3 font-bold">Date</th>
                    <th className="px-4 py-3 font-bold">Employee</th>
                    <th className="px-4 py-3 font-bold">Module</th>
                    <th className="px-4 py-3 font-bold text-right">Score</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Supervisor Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {state.history.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap tabular-nums">
                        {rec.date}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-bold text-slate-900">{rec.employeeName}</div>
                        <div className="text-xs text-slate-500">
                          {rec.empCode} · {rec.department}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-xs">
                        {rec.moduleId.toUpperCase()}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-bold tabular-nums whitespace-nowrap">
                        {rec.totalScore !== null
                          ? `${rec.totalScore}/100`
                          : `T:${rec.theoryScore ?? '-'} · S:${rec.simulationScore ?? '-'}`}
                      </td>
                      <td className="px-4 py-3 font-bold text-xs whitespace-nowrap">
                        <span
                          className={
                            rec.competency === 'Excellent' || rec.competency === 'Competent'
                              ? 'text-emerald-700'
                              : rec.competency === 'Retraining Required'
                                ? 'text-red-700'
                                : 'text-amber-700'
                          }
                        >
                          {rec.competency}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-700 max-w-xs">{rec.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 5: CONFIGURABLE ODOO ENVIRONMENT SETTINGS */}
        {activeTab === 'odoo_config' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Customised Odoo Simulator Configuration
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Match the training simulator menus and warehouse location paths to your plant&apos;s customised Odoo setup. Strictly isolated from live stock.
              </p>
            </div>

            {configSavedMsg && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-sm font-bold">
                {configSavedMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(
                [
                  ['companyName', 'Company Name'],
                  ['warehouseCode', 'Warehouse Code'],
                  ['inventoryMenuLabel', 'Inventory Menu Label'],
                  ['operationsMenuLabel', 'Operations Menu Label'],
                  ['receiptsLabel', 'Receipts Menu Label'],
                  ['transfersLabel', 'Internal Transfers Label'],
                  ['deliveryIssueLabel', 'Material Issue Label'],
                  ['qcQuarantineLocation', 'QC Quarantine Location Path'],
                  ['qcApprovedLocation', 'QC Approved Location Path'],
                  ['rmStockLocation', 'RM Stock Rack Location'],
                  ['pmStockLocation', 'PM Stock Rack Location'],
                  ['productionLocation', 'Production Floor Location'],
                  ['returnHoldLocation', 'Return Hold Location'],
                  ['rejectedScrapLocation', 'Rejected / Damaged Location'],
                ] as const
              ).map(([fieldKey, label]) => (
                <label key={fieldKey} className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">{label}</span>
                  <input
                    type="text"
                    value={configDraft[fieldKey]}
                    onChange={(e) =>
                      setConfigDraft((prev) => ({ ...prev, [fieldKey]: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-mono text-slate-900"
                  />
                </label>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  onUpdateOdooConfig(configDraft);
                  setConfigSavedMsg('Odoo practice simulator labels & locations updated.');
                }}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#714B67] hover:bg-[#5E3D56] text-white font-bold text-sm"
              >
                Save Odoo Config
              </button>

              <button
                type="button"
                onClick={onResetDemoData}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-red-300 bg-red-50 hover:bg-red-100 text-red-900 font-bold text-sm inline-flex items-center gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Pilot Demo Data</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* ADD / EDIT EMPLOYEE MODAL */}
      {empModalOpen && (
        <div className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900">
                {editingEmp ? 'Edit Employee & Assign Modules' : 'Add Warehouse Employee'}
              </h2>
              <button
                type="button"
                onClick={() => setEmpModalOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEmployee} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">Full Name</span>
                  <input
                    required
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Hareshbhai Vaghela"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">Employee ID</span>
                  <input
                    required
                    type="text"
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="WH-RM-09"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">Department (RM / PM)</span>
                  <select
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value as Department)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="RM">RM Store (Raw Material)</option>
                    <option value="PM">PM Store (Packaging Material)</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">4-Digit Login PIN</span>
                  <input
                    required
                    type="text"
                    maxLength={4}
                    pattern="\d{4}"
                    value={formPin}
                    onChange={(e) => setFormPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">Designation</span>
                  <input
                    required
                    type="text"
                    value={formDesignation}
                    onChange={(e) => setFormDesignation(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-600">Preferred Language</span>
                  <select
                    value={formLang}
                    onChange={(e) => setFormLang(e.target.value as Language)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="gu">ગુજરાતી (Gujarati)</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="en">English</option>
                  </select>
                </label>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-600">Assigned Training Modules</div>
                <div className="grid grid-cols-2 gap-2">
                  {TRAINING_MODULES.map((mod) => {
                    const checked = formAssigned.includes(mod.id);
                    return (
                      <label
                        key={mod.id}
                        className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer ${
                          checked
                            ? 'bg-orange-50 border-orange-500 text-slate-900'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormAssigned((prev) => [...prev, mod.id]);
                            } else {
                              setFormAssigned((prev) => prev.filter((id) => id !== mod.id));
                            }
                          }}
                          className="w-4 h-4 accent-orange-600"
                        />
                        <span>
                          {mod.code} — {mod.title.en.split(' ')[0]}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEmpModalOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold"
                >
                  {editingEmp ? 'Save Changes' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
