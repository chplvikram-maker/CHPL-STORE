import { AppState, ModuleId, TrainingHistoryRecord } from '../types/warehouse';
import { createInitialAppState } from '../data/sampleData';
import { calculateCompetency } from '../data/translations';
import { TRAINING_MODULES } from '../data/modulesData';

const STORAGE_KEY = 'karyastore_warehouse_training_v1';

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createInitialAppState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || !Array.isArray(parsed.employees)) {
      return createInitialAppState();
    }
    return parsed;
  } catch {
    return createInitialAppState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function resetAppState(): AppState {
  const initial = createInitialAppState();
  saveAppState(initial);
  return initial;
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportTrainingReportCSV(state: AppState): void {
  const headers = [
    'Employee ID',
    'Employee Name',
    'Department (RM/PM)',
    'Designation',
    'Module Code',
    'Module Name',
    'Assigned',
    'Theory Score (/20)',
    'Odoo Simulation (/30)',
    'Physical Practical (/50)',
    'Total Score (/100)',
    'Competency Status',
    'Supervisor Verified',
    'Verification Date',
    'Supervisor Name',
    'Supervisor Remarks',
    'Mistakes Recorded',
  ];

  const rows: string[][] = [];

  for (const emp of state.employees) {
    const empProgress = state.progressByEmployee[emp.id];
    for (const mod of TRAINING_MODULES) {
      const assigned = emp.assignedModules.includes(mod.id);
      const prog = empProgress?.[mod.id];
      const { total, level } = calculateCompetency(
        prog?.theoryScore ?? null,
        prog?.simulationScore ?? null,
        prog?.physicalScore ?? null,
        prog?.supervisorVerified ?? false
      );

      rows.push([
        emp.empCode,
        emp.name,
        emp.department,
        emp.designation,
        mod.code,
        mod.title.en,
        assigned ? 'Yes' : 'No',
        prog?.theoryScore !== null && prog?.theoryScore !== undefined ? String(prog.theoryScore) : '-',
        prog?.simulationScore !== null && prog?.simulationScore !== undefined ? String(prog.simulationScore) : '-',
        prog?.physicalScore !== null && prog?.physicalScore !== undefined ? String(prog.physicalScore) : '-',
        total !== null ? String(total) : '-',
        assigned ? level : 'Not Assigned',
        prog?.supervisorVerified ? 'Verified' : 'Pending',
        prog?.verificationDate || '-',
        prog?.supervisorName || '-',
        prog?.supervisorRemarks || '-',
        String(prog?.mistakesCount ?? 0),
      ]);
    }
  }

  // Add UTF-8 BOM so Gujarati/Hindi text opens cleanly in Microsoft Excel
  const csvContent =
    '\uFEFF' +
    [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().split('T')[0];
  link.href = url;
  link.download = `Warehouse_Training_Report_${today}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportHistoryCSV(history: TrainingHistoryRecord[]): void {
  const headers = [
    'Date',
    'Employee ID',
    'Employee Name',
    'Department',
    'Module',
    'Event Type',
    'Theory (/20)',
    'Simulation (/30)',
    'Physical (/50)',
    'Total (/100)',
    'Competency Status',
    'Supervisor',
    'Remarks',
  ];

  const rows = history.map((h) => [
    h.date,
    h.empCode,
    h.employeeName,
    h.department,
    h.moduleId.toUpperCase(),
    h.actionType,
    h.theoryScore ?? '-',
    h.simulationScore ?? '-',
    h.physicalScore ?? '-',
    h.totalScore ?? '-',
    h.competency,
    h.supervisorName || '-',
    h.remarks,
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().split('T')[0];
  link.href = url;
  link.download = `Warehouse_Audit_History_${today}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function countCompletedModulesForEmployee(
  assigned: ModuleId[],
  progress: Record<ModuleId, { supervisorVerified: boolean }> | undefined
): number {
  if (!progress) return 0;
  return assigned.filter((mId) => progress[mId]?.supervisorVerified).length;
}
