export type Language = 'gu' | 'hi' | 'en';

export interface LocalizedText {
  gu: string;
  hi: string;
  en: string;
}

export type Department = 'RM' | 'PM';

export type UserRole = 'employee' | 'supervisor';

export type ModuleId = 'inward' | 'qc' | 'putaway' | 'issue' | 'return' | 'stock';

export type OdooExerciseId = 'receipt' | 'internal_transfer' | 'material_issue' | 'return_stock';

export type CompetencyLevel =
  | 'Excellent'
  | 'Competent'
  | 'Needs Improvement'
  | 'Retraining Required'
  | 'Pending Verification';

export type StepVisualKey =
  | 'inward-identify'
  | 'inward-challan'
  | 'inward-count'
  | 'inward-damage'
  | 'inward-quarantine'
  | 'inward-handover'
  | 'qc-pending'
  | 'qc-approved'
  | 'qc-rejected'
  | 'qc-lock'
  | 'putaway-release'
  | 'putaway-location'
  | 'putaway-stack'
  | 'putaway-confirm'
  | 'issue-request'
  | 'issue-verify'
  | 'issue-fifo'
  | 'issue-confirm'
  | 'return-receive'
  | 'return-condition'
  | 'return-segregate'
  | 'stock-count'
  | 'stock-mismatch'
  | 'stock-report';

export interface TrainingStep {
  stepNumber: number;
  title: LocalizedText;
  explanation: LocalizedText;
  doAction: LocalizedText;
  dontAction: LocalizedText;
  odooNote: LocalizedText;
  safetyTip?: LocalizedText;
  imageUrl?: string;
  visualKey?: StepVisualKey;
}

export interface MistakeScenario {
  title: LocalizedText;
  situation: LocalizedText;
  question: LocalizedText;
  options: {
    id: string;
    label: LocalizedText;
    isCorrect: boolean;
    feedback: LocalizedText;
  }[];
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: {
    id: string;
    text: LocalizedText;
  }[];
  correctOptionId: string;
  explanation: LocalizedText;
}

export interface TrainingModule {
  id: ModuleId;
  order: number;
  code: string;
  shortTitle: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  imageUrl: string;
  accentHex: string;
  durationMins: number;
  odooExerciseId: OdooExerciseId;
  keyRule: LocalizedText;
  steps: TrainingStep[];
  mistakeScenario: MistakeScenario;
  quiz: QuizQuestion[];
  practicalChecklistItems: LocalizedText[];
}

export interface MistakeLog {
  id: string;
  timestamp: string;
  moduleId: ModuleId;
  source: 'scenario' | 'odoo_sim' | 'quiz';
  description: string;
}

export interface ModuleProgress {
  moduleId: ModuleId;
  completedStepNumbers: number[];
  mistakeScenarioCompleted: boolean;
  theoryScore: number | null; // Out of 20
  simulationScore: number | null; // Out of 30
  physicalScore: number | null; // Out of 50 (ONLY supervisor can set)
  supervisorVerified: boolean;
  supervisorName?: string;
  supervisorRemarks?: string;
  verificationDate?: string;
  lastUpdated: string;
  practicalChecks: Record<number, { understood: boolean; demonstrated: boolean }>;
  mistakesCount: number;
}

export interface Employee {
  id: string;
  empCode: string;
  name: string;
  department: Department;
  designation: string;
  pin: string;
  preferredLanguage: Language;
  assignedModules: ModuleId[];
  joinedDate: string;
  active: boolean;
}

export interface TrainingHistoryRecord {
  id: string;
  date: string;
  employeeId: string;
  employeeName: string;
  empCode: string;
  department: Department;
  moduleId: ModuleId;
  actionType: 'theory_completed' | 'simulation_completed' | 'mistake_recorded' | 'supervisor_verified';
  theoryScore: number | null;
  simulationScore: number | null;
  physicalScore: number | null;
  totalScore: number | null;
  competency: CompetencyLevel;
  supervisorName?: string;
  remarks: string;
}

export interface SampleProduct {
  id: string;
  code: string;
  name: string;
  category: Department;
  uom: string;
  defaultLocation: string;
  sampleBatch: string;
  requiresQC: boolean;
}

export interface OdooConfig {
  companyName: string;
  warehouseCode: string;
  inventoryMenuLabel: string;
  operationsMenuLabel: string;
  receiptsLabel: string;
  transfersLabel: string;
  deliveryIssueLabel: string;
  returnsLabel: string;
  qcQuarantineLocation: string;
  qcApprovedLocation: string;
  rmStockLocation: string;
  pmStockLocation: string;
  productionLocation: string;
  returnHoldLocation: string;
  rejectedScrapLocation: string;
}

export interface AppState {
  employees: Employee[];
  progressByEmployee: Record<string, Record<ModuleId, ModuleProgress>>;
  history: TrainingHistoryRecord[];
  mistakeLogs: MistakeLog[];
  odooConfig: OdooConfig;
}
