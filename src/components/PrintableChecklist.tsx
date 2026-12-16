import { ArrowLeft, Printer, CheckSquare, Square } from 'lucide-react';
import { Employee, Language, ModuleProgress, OdooConfig, TrainingModule } from '../types/warehouse';
import { calculateCompetency, t } from '../data/translations';

interface PrintableChecklistProps {
  employee: Employee;
  module: TrainingModule;
  progress: ModuleProgress;
  odooConfig: OdooConfig;
  language: Language;
  onClose: () => void;
}

export function PrintableChecklist({
  employee,
  module,
  progress,
  odooConfig,
  language,
  onClose,
}: PrintableChecklistProps) {
  const { total, level } = calculateCompetency(
    progress.theoryScore,
    progress.simulationScore,
    progress.physicalScore,
    progress.supervisorVerified
  );

  const displayDate = progress.verificationDate || new Date().toISOString().split('T')[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-200 py-6 px-4">
      {/* Screen-only Action Bar */}
      <div className="no-print max-w-[210mm] mx-auto mb-4 bg-white border border-slate-300 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm inline-flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <div className="text-sm font-bold text-slate-700">
          Printable A4 Training Checklist · {module.code}
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center gap-2"
        >
          <Printer className="h-4 w-4" />
          <span>Print A4 Sheet</span>
        </button>
      </div>

      {/* A4 Sheet Container */}
      <article className="print-sheet max-w-[210mm] mx-auto bg-white border border-slate-300 shadow-md p-6 sm:p-10 text-slate-900 space-y-6">
        {/* Document Header */}
        <header className="border-b-2 border-slate-900 pb-4 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {odooConfig.companyName}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              Warehouse Practical Training &amp; Competency Checklist
            </h1>
            <p className="text-sm text-slate-700 mt-0.5">
              {t(module.shortTitle, language)} — {module.title.en}
            </p>
          </div>
          <div className="text-right font-mono text-xs text-slate-700 shrink-0">
            <div>DOC: WH-TRN-{module.code}</div>
            <div>FORMAT: A4 AUDIT</div>
            <div>DATE: {displayDate}</div>
          </div>
        </header>

        {/* Employee & Module Details Grid */}
        <section className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 border border-slate-300 p-4 text-sm">
          <div>
            <div className="text-xs text-slate-500 font-semibold">Employee Name</div>
            <div className="font-bold text-slate-900">{employee.name}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Employee ID</div>
            <div className="font-mono font-bold text-slate-900">{employee.empCode}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Department (RM / PM)</div>
            <div className="font-bold text-slate-900">{employee.department} Store</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Training Module</div>
            <div className="font-bold text-slate-900">
              Module 0{module.order}: {module.code}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Training Date</div>
            <div className="font-mono font-bold text-slate-900">{displayDate}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Designation</div>
            <div className="font-semibold text-slate-900">{employee.designation}</div>
          </div>
        </section>

        {/* Practical Steps Evaluation Table */}
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
            1. Practical Steps &amp; Physical Demonstration Checklist
          </h2>
          <table className="w-full border-collapse border border-slate-400 text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-400 px-3 py-2 text-left w-10">#</th>
                <th className="border border-slate-400 px-3 py-2 text-left">
                  Practical Step ({language === 'gu' ? 'ગુજરાતી' : language === 'hi' ? 'हिन्दी' : 'English'} / English)
                </th>
                <th className="border border-slate-400 px-3 py-2 text-center w-28">
                  Employee Understanding
                </th>
                <th className="border border-slate-400 px-3 py-2 text-center w-32">
                  Practical Demonstration
                </th>
              </tr>
            </thead>
            <tbody>
              {module.practicalChecklistItems.map((item, idx) => {
                const status = progress.practicalChecks[idx];
                return (
                  <tr key={idx}>
                    <td className="border border-slate-400 px-3 py-2.5 font-mono font-bold text-center">
                      {idx + 1}
                    </td>
                    <td className="border border-slate-400 px-3 py-2.5">
                      <div className="font-semibold text-slate-900">{t(item, language)}</div>
                      {language !== 'en' && (
                        <div className="text-xs text-slate-600 mt-0.5">{item.en}</div>
                      )}
                    </td>
                    <td className="border border-slate-400 px-3 py-2.5 text-center">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        {status?.understood ? (
                          <CheckSquare className="h-4 w-4 text-slate-900" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400" />
                        )}
                        <span>{status?.understood ? 'Yes' : '___'}</span>
                      </span>
                    </td>
                    <td className="border border-slate-400 px-3 py-2.5 text-center">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        {status?.demonstrated ? (
                          <CheckSquare className="h-4 w-4 text-slate-900" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400" />
                        )}
                        <span>{status?.demonstrated ? 'Pass' : '___'}</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* 100-Mark Assessment Summary */}
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
            2. Assessment Score Breakdown (100 Marks)
          </h2>
          <table className="w-full border-collapse border border-slate-400 text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-400 px-3 py-2 text-left">Assessment Component</th>
                <th className="border border-slate-400 px-3 py-2 text-center w-28">Max Marks</th>
                <th className="border border-slate-400 px-3 py-2 text-center w-32">Score Obtained</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-400 px-3 py-2 font-medium">
                  Theory Quiz (App Assessment)
                </td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono">20</td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono font-bold">
                  {progress.theoryScore !== null ? progress.theoryScore : '_____'}
                </td>
              </tr>
              <tr>
                <td className="border border-slate-400 px-3 py-2 font-medium">
                  Interactive Odoo Practice Simulation
                </td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono">30</td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono font-bold">
                  {progress.simulationScore !== null ? progress.simulationScore : '_____'}
                </td>
              </tr>
              <tr>
                <td className="border border-slate-400 px-3 py-2 font-medium">
                  Physical Practical Demonstration (Verified on Floor by Supervisor)
                </td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono">50</td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono font-bold">
                  {progress.physicalScore !== null ? progress.physicalScore : '_____'}
                </td>
              </tr>
              <tr className="bg-slate-50 font-bold">
                <td className="border border-slate-400 px-3 py-2">TOTAL SCORE</td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono">100</td>
                <td className="border border-slate-400 px-3 py-2 text-center font-mono text-base">
                  {total !== null ? `${total} / 100` : '_____ / 100'}
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Final Competency Status Checkboxes */}
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
            3. Final Competency Status
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border border-slate-400 p-3 text-xs sm:text-sm">
            {(
              [
                { id: 'Excellent', label: 'Excellent (90–100)' },
                { id: 'Competent', label: 'Competent (75–89)' },
                { id: 'Needs Improvement', label: 'Needs Improvement (60–74)' },
                { id: 'Retraining Required', label: 'Retraining Required (<60)' },
              ] as const
            ).map((opt) => {
              const checked = progress.supervisorVerified && level === opt.id;
              return (
                <div key={opt.id} className="flex items-center gap-2 font-semibold">
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-slate-900 shrink-0" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400 shrink-0" />
                  )}
                  <span>{opt.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Supervisor Remarks */}
        <section className="space-y-1.5">
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
            4. Supervisor Remarks
          </h2>
          <div className="border border-slate-400 p-3 min-h-[72px] text-sm text-slate-800">
            {progress.supervisorRemarks ||
              '____________________________________________________________________________________'}
          </div>
        </section>

        {/* Business Rule Attestation */}
        <p className="text-xs text-slate-600 italic">
          Audit Rule: Physical warehouse skills must be demonstrated on the shop floor and verified by an authorized supervisor. App completion alone does not certify competency. Only authorized QC personnel may approve/reject stock; restricted Odoo transactions require authorization.
        </p>

        {/* Signatures */}
        <section className="pt-8 grid grid-cols-2 gap-10 text-sm">
          <div className="space-y-2">
            <div className="border-b border-slate-900 h-10" />
            <div className="font-bold text-slate-900">Employee Signature</div>
            <div className="text-xs text-slate-600">
              {employee.name} ({employee.empCode})
            </div>
          </div>

          <div className="space-y-2">
            <div className="border-b border-slate-900 h-10" />
            <div className="font-bold text-slate-900">Trainer / Supervisor Signature</div>
            <div className="text-xs text-slate-600">
              {progress.supervisorName || 'Authorized Warehouse Supervisor'} · Date: {displayDate}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
