import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  ALL_MODULE_IDS,
  createEmptyEmployeeProgress,
  createEmptyModuleProgress,
  DEFAULT_ODOO_CONFIG,
} from '../data/sampleData';
import {
  AppState,
  Employee,
  MistakeLog,
  ModuleId,
  ModuleProgress,
  OdooConfig,
  TrainingHistoryRecord,
} from '../types/warehouse';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'chplvikram@gmail.com';

const clampStr = (val: string | undefined | null, maxLen: number): string =>
  (val ?? '').trim().slice(0, maxLen);

const clampId = (val: string): string =>
  val.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64) || `id_${Date.now()}`;

export async function checkIsCloudAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) return true;

  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

function buildEmployeeFirestorePayload(
  emp: Employee,
  ownerUid: string,
  operatorUid: string,
  includeCreatedAt: boolean
) {
  const base: Record<string, unknown> = {
    id: clampId(emp.id),
    empCode: clampStr(emp.empCode, 24) || 'WH-00',
    name: clampStr(emp.name, 80) || 'Employee',
    department: emp.department === 'PM' ? 'PM' : 'RM',
    designation: clampStr(emp.designation, 80) || 'Warehouse Operator',
    pin: /^\d{4}$/.test(emp.pin) ? emp.pin : '1000',
    preferredLanguage: ['gu', 'hi', 'en'].includes(emp.preferredLanguage)
      ? emp.preferredLanguage
      : 'gu',
    assignedModules: emp.assignedModules.filter((m) => ALL_MODULE_IDS.includes(m)).slice(0, 6),
    joinedDate: clampStr(emp.joinedDate, 20) || new Date().toISOString().split('T')[0],
    active: Boolean(emp.active),
    ownerUid,
    operatorUid: clampStr(operatorUid, 128),
    updatedAt: serverTimestamp(),
  };
  if (includeCreatedAt) {
    base.createdAt = serverTimestamp();
  }
  return base;
}

function buildModuleProgressPayload(
  employeeId: string,
  prog: ModuleProgress,
  ownerUid: string,
  operatorUid: string,
  includeCreatedAt: boolean
) {
  const sanitizedSteps = Array.from(
    new Set(prog.completedStepNumbers.filter((n) => Number.isInteger(n) && n >= 1 && n <= 6))
  ).slice(0, 6);

  const sanitizedChecks: Record<string, { understood: boolean; demonstrated: boolean }> = {};
  Object.entries(prog.practicalChecks || {})
    .slice(0, 12)
    .forEach(([k, v]) => {
      sanitizedChecks[String(k)] = {
        understood: Boolean(v?.understood),
        demonstrated: Boolean(v?.demonstrated),
      };
    });

  const payload: Record<string, unknown> = {
    moduleId: prog.moduleId,
    employeeId: clampId(employeeId),
    ownerUid,
    operatorUid: clampStr(operatorUid, 128),
    completedStepNumbers: sanitizedSteps,
    mistakeScenarioCompleted: Boolean(prog.mistakeScenarioCompleted),
    theoryScore:
      prog.theoryScore === null ? null : Math.max(0, Math.min(20, Math.round(prog.theoryScore))),
    simulationScore:
      prog.simulationScore === null
        ? null
        : Math.max(0, Math.min(30, Math.round(prog.simulationScore))),
    physicalScore:
      prog.physicalScore === null
        ? null
        : Math.max(0, Math.min(50, Math.round(prog.physicalScore))),
    supervisorVerified: Boolean(prog.supervisorVerified),
    supervisorName: clampStr(prog.supervisorName, 100),
    supervisorRemarks: clampStr(prog.supervisorRemarks, 500),
    verificationDate: clampStr(prog.verificationDate, 20),
    lastUpdated: clampStr(prog.lastUpdated, 20) || new Date().toISOString().split('T')[0],
    practicalChecks: sanitizedChecks,
    mistakesCount: Math.max(0, Math.min(10000, Math.round(prog.mistakesCount || 0))),
    updatedAt: serverTimestamp(),
  };

  if (includeCreatedAt) {
    payload.createdAt = serverTimestamp();
  }
  return payload;
}

function buildOdooConfigPayload(config: OdooConfig, ownerUid: string, includeCreatedAt: boolean) {
  const payload: Record<string, unknown> = {
    companyName: clampStr(config.companyName, 120) || DEFAULT_ODOO_CONFIG.companyName,
    warehouseCode: clampStr(config.warehouseCode, 24) || 'WH',
    inventoryMenuLabel: clampStr(config.inventoryMenuLabel, 60) || 'Inventory',
    operationsMenuLabel: clampStr(config.operationsMenuLabel, 60) || 'Operations',
    receiptsLabel: clampStr(config.receiptsLabel, 60) || 'Receipts',
    transfersLabel: clampStr(config.transfersLabel, 60) || 'Internal Transfers',
    deliveryIssueLabel: clampStr(config.deliveryIssueLabel, 60) || 'Production Material Issue',
    returnsLabel: clampStr(config.returnsLabel, 60) || 'Returns & Stock Check',
    qcQuarantineLocation: clampStr(config.qcQuarantineLocation, 80) || 'WH/QC-Quarantine',
    qcApprovedLocation: clampStr(config.qcApprovedLocation, 80) || 'WH/QC-Approved',
    rmStockLocation: clampStr(config.rmStockLocation, 80) || 'WH/RM-Stock/Rack-A02',
    pmStockLocation: clampStr(config.pmStockLocation, 80) || 'WH/PM-Stock/Rack-B02',
    productionLocation: clampStr(config.productionLocation, 80) || 'WH/Production-Floor',
    returnHoldLocation: clampStr(config.returnHoldLocation, 80) || 'WH/Return-Hold',
    rejectedScrapLocation: clampStr(config.rejectedScrapLocation, 80) || 'WH/Rejected-Zone',
    ownerUid,
    updatedAt: serverTimestamp(),
  };
  if (includeCreatedAt) {
    payload.createdAt = serverTimestamp();
  }
  return payload;
}

export async function loadCloudAppState(
  user: User,
  isAdmin: boolean
): Promise<{
  state: AppState | null;
  hasCloudData: boolean;
  ownerUidByEmployee: Record<string, { ownerUid: string; operatorUid: string }>;
}> {
  if (!user.emailVerified) {
    return { state: null, hasCloudData: false, ownerUidByEmployee: {} };
  }

  const empPath = 'employees';
  let empDocs;
  try {
    const empQuery = isAdmin
      ? query(collection(db, empPath), limit(100))
      : query(collection(db, empPath), where('operatorUid', '==', user.uid), limit(50));
    empDocs = await getDocs(empQuery);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, empPath);
  }

  if (empDocs.empty) {
    return { state: null, hasCloudData: false, ownerUidByEmployee: {} };
  }

  const employees: Employee[] = [];
  const ownerUidByEmployee: Record<string, { ownerUid: string; operatorUid: string }> = {};
  const progressByEmployee: Record<string, Record<ModuleId, ModuleProgress>> = {};

  for (const docSnap of empDocs.docs) {
    const d = docSnap.data();
    const emp: Employee = {
      id: docSnap.id,
      empCode: String(d.empCode || ''),
      name: String(d.name || ''),
      department: d.department === 'PM' ? 'PM' : 'RM',
      designation: String(d.designation || ''),
      pin: String(d.pin || '1000'),
      preferredLanguage: (['gu', 'hi', 'en'].includes(d.preferredLanguage)
        ? d.preferredLanguage
        : 'gu') as Employee['preferredLanguage'],
      assignedModules: Array.isArray(d.assignedModules)
        ? (d.assignedModules.filter((m: unknown) =>
            ALL_MODULE_IDS.includes(m as ModuleId)
          ) as ModuleId[])
        : [...ALL_MODULE_IDS],
      joinedDate: String(d.joinedDate || ''),
      active: Boolean(d.active),
    };
    employees.push(emp);
    ownerUidByEmployee[emp.id] = {
      ownerUid: String(d.ownerUid || user.uid),
      operatorUid: String(d.operatorUid || ''),
    };
    progressByEmployee[emp.id] = createEmptyEmployeeProgress();

    const progPath = `employees/${emp.id}/moduleProgress`;
    try {
      const progSnap = await getDocs(query(collection(db, progPath), limit(10)));
      for (const pDoc of progSnap.docs) {
        const pd = pDoc.data();
        const modId = pd.moduleId as ModuleId;
        if (!ALL_MODULE_IDS.includes(modId)) continue;
        progressByEmployee[emp.id][modId] = {
          moduleId: modId,
          completedStepNumbers: Array.isArray(pd.completedStepNumbers)
            ? pd.completedStepNumbers.map(Number)
            : [],
          mistakeScenarioCompleted: Boolean(pd.mistakeScenarioCompleted),
          theoryScore: typeof pd.theoryScore === 'number' ? pd.theoryScore : null,
          simulationScore: typeof pd.simulationScore === 'number' ? pd.simulationScore : null,
          physicalScore: typeof pd.physicalScore === 'number' ? pd.physicalScore : null,
          supervisorVerified: Boolean(pd.supervisorVerified),
          supervisorName: pd.supervisorName ? String(pd.supervisorName) : undefined,
          supervisorRemarks: pd.supervisorRemarks ? String(pd.supervisorRemarks) : undefined,
          verificationDate: pd.verificationDate ? String(pd.verificationDate) : undefined,
          lastUpdated: String(pd.lastUpdated || ''),
          practicalChecks: (pd.practicalChecks as ModuleProgress['practicalChecks']) || {},
          mistakesCount: typeof pd.mistakesCount === 'number' ? pd.mistakesCount : 0,
        };
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, progPath);
    }
  }

  employees.sort((a, b) => a.empCode.localeCompare(b.empCode));

  const historyPath = 'trainingHistory';
  const history: TrainingHistoryRecord[] = [];
  try {
    const histQuery = isAdmin
      ? query(collection(db, historyPath), limit(100))
      : query(collection(db, historyPath), where('operatorUid', '==', user.uid), limit(50));
    const histSnap = await getDocs(histQuery);
    for (const hDoc of histSnap.docs) {
      const hd = hDoc.data();
      history.push({
        id: hDoc.id,
        date: String(hd.date || ''),
        employeeId: String(hd.employeeId || ''),
        employeeName: String(hd.employeeName || ''),
        empCode: String(hd.empCode || ''),
        department: hd.department === 'PM' ? 'PM' : 'RM',
        moduleId: hd.moduleId as ModuleId,
        actionType: hd.actionType as TrainingHistoryRecord['actionType'],
        theoryScore: typeof hd.theoryScore === 'number' ? hd.theoryScore : null,
        simulationScore: typeof hd.simulationScore === 'number' ? hd.simulationScore : null,
        physicalScore: typeof hd.physicalScore === 'number' ? hd.physicalScore : null,
        totalScore: typeof hd.totalScore === 'number' ? hd.totalScore : null,
        competency: hd.competency as TrainingHistoryRecord['competency'],
        supervisorName: hd.supervisorName ? String(hd.supervisorName) : undefined,
        remarks: String(hd.remarks || ''),
      });
    }
    history.sort((a, b) => b.date.localeCompare(a.date));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, historyPath);
  }

  const mistakesPath = 'mistakeLogs';
  const mistakeLogs: MistakeLog[] = [];
  try {
    const mQuery = isAdmin
      ? query(collection(db, mistakesPath), limit(100))
      : query(collection(db, mistakesPath), where('operatorUid', '==', user.uid), limit(50));
    const mSnap = await getDocs(mQuery);
    for (const mDoc of mSnap.docs) {
      const md = mDoc.data();
      mistakeLogs.push({
        id: mDoc.id,
        timestamp: String(md.timestamp || ''),
        moduleId: md.moduleId as ModuleId,
        source: md.source as MistakeLog['source'],
        description: String(md.description || ''),
      });
    }
    mistakeLogs.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, mistakesPath);
  }

  let odooConfig: OdooConfig = { ...DEFAULT_ODOO_CONFIG };
  if (isAdmin) {
    const cfgPath = 'settings/odooConfig';
    try {
      const cfgSnap = await getDoc(doc(db, 'settings', 'odooConfig'));
      if (cfgSnap.exists()) {
        const cd = cfgSnap.data();
        odooConfig = {
          companyName: String(cd.companyName || DEFAULT_ODOO_CONFIG.companyName),
          warehouseCode: String(cd.warehouseCode || DEFAULT_ODOO_CONFIG.warehouseCode),
          inventoryMenuLabel: String(cd.inventoryMenuLabel || DEFAULT_ODOO_CONFIG.inventoryMenuLabel),
          operationsMenuLabel: String(
            cd.operationsMenuLabel || DEFAULT_ODOO_CONFIG.operationsMenuLabel
          ),
          receiptsLabel: String(cd.receiptsLabel || DEFAULT_ODOO_CONFIG.receiptsLabel),
          transfersLabel: String(cd.transfersLabel || DEFAULT_ODOO_CONFIG.transfersLabel),
          deliveryIssueLabel: String(cd.deliveryIssueLabel || DEFAULT_ODOO_CONFIG.deliveryIssueLabel),
          returnsLabel: String(cd.returnsLabel || DEFAULT_ODOO_CONFIG.returnsLabel),
          qcQuarantineLocation: String(
            cd.qcQuarantineLocation || DEFAULT_ODOO_CONFIG.qcQuarantineLocation
          ),
          qcApprovedLocation: String(cd.qcApprovedLocation || DEFAULT_ODOO_CONFIG.qcApprovedLocation),
          rmStockLocation: String(cd.rmStockLocation || DEFAULT_ODOO_CONFIG.rmStockLocation),
          pmStockLocation: String(cd.pmStockLocation || DEFAULT_ODOO_CONFIG.pmStockLocation),
          productionLocation: String(cd.productionLocation || DEFAULT_ODOO_CONFIG.productionLocation),
          returnHoldLocation: String(cd.returnHoldLocation || DEFAULT_ODOO_CONFIG.returnHoldLocation),
          rejectedScrapLocation: String(
            cd.rejectedScrapLocation || DEFAULT_ODOO_CONFIG.rejectedScrapLocation
          ),
        };
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, cfgPath);
    }
  }

  return {
    state: {
      employees,
      progressByEmployee,
      history,
      mistakeLogs,
      odooConfig,
    },
    hasCloudData: true,
    ownerUidByEmployee,
  };
}

export async function seedCloudStateFromLocal(user: User, state: AppState): Promise<void> {
  if (!user.emailVerified) return;

  // Step 1: Commit parent employee documents and Odoo config first so exists() checks pass
  const batch1 = writeBatch(db);
  for (const emp of state.employees.slice(0, 30)) {
    const empId = clampId(emp.id);
    batch1.set(
      doc(db, 'employees', empId),
      buildEmployeeFirestorePayload(emp, user.uid, '', true)
    );
  }
  batch1.set(
    doc(db, 'settings', 'odooConfig'),
    buildOdooConfigPayload(state.odooConfig, user.uid, true)
  );

  try {
    await batch1.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'employees');
  }

  // Step 2: Commit subcollection progress and trainingHistory after parent employees exist
  const batch2 = writeBatch(db);
  for (const emp of state.employees.slice(0, 30)) {
    const empId = clampId(emp.id);
    const empProg = state.progressByEmployee[emp.id];
    if (!empProg) continue;
    for (const modId of ALL_MODULE_IDS) {
      const modProg = empProg[modId];
      if (!modProg) continue;
      const hasActivity =
        modProg.completedStepNumbers.length > 0 ||
        modProg.mistakeScenarioCompleted ||
        modProg.theoryScore !== null ||
        modProg.simulationScore !== null ||
        modProg.supervisorVerified;
      if (hasActivity) {
        batch2.set(
          doc(db, 'employees', empId, 'moduleProgress', modId),
          buildModuleProgressPayload(empId, modProg, user.uid, '', true)
        );
      }
    }
  }

  for (const rec of state.history.slice(0, 30)) {
    const histId = clampId(rec.id);
    batch2.set(doc(db, 'trainingHistory', histId), {
      id: histId,
      date: clampStr(rec.date, 20),
      employeeId: clampId(rec.employeeId),
      employeeName: clampStr(rec.employeeName, 80),
      empCode: clampStr(rec.empCode, 24),
      department: rec.department === 'PM' ? 'PM' : 'RM',
      moduleId: rec.moduleId,
      actionType: rec.actionType,
      theoryScore: rec.theoryScore,
      simulationScore: rec.simulationScore,
      physicalScore: rec.physicalScore,
      totalScore: rec.totalScore,
      competency: rec.competency,
      supervisorName: clampStr(rec.supervisorName, 100),
      remarks: clampStr(rec.remarks, 500),
      ownerUid: user.uid,
      operatorUid: '',
      createdAt: serverTimestamp(),
    });
  }

  try {
    await batch2.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'employees/moduleProgress');
  }
}

export async function createCloudEmployee(user: User, emp: Employee): Promise<void> {
  const empId = clampId(emp.id);
  const path = `employees/${empId}`;
  try {
    await setDoc(doc(db, 'employees', empId), buildEmployeeFirestorePayload(emp, user.uid, '', true));
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCloudEmployee(
  emp: Employee,
  ownerUid: string,
  operatorUid: string
): Promise<void> {
  const empId = clampId(emp.id);
  const path = `employees/${empId}`;
  try {
    await updateDoc(doc(db, 'employees', empId), {
      empCode: clampStr(emp.empCode, 24) || 'WH-00',
      name: clampStr(emp.name, 80) || 'Employee',
      department: emp.department === 'PM' ? 'PM' : 'RM',
      designation: clampStr(emp.designation, 80) || 'Warehouse Operator',
      pin: /^\d{4}$/.test(emp.pin) ? emp.pin : '1000',
      preferredLanguage: ['gu', 'hi', 'en'].includes(emp.preferredLanguage)
        ? emp.preferredLanguage
        : 'gu',
      assignedModules: emp.assignedModules.filter((m) => ALL_MODULE_IDS.includes(m)).slice(0, 6),
      active: Boolean(emp.active),
      operatorUid: clampStr(operatorUid, 128),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    // Keep ownerUid available if document did not exist yet
    if (error instanceof Error && error.message.toLowerCase().includes('no document to update')) {
      try {
        await setDoc(
          doc(db, 'employees', empId),
          buildEmployeeFirestorePayload(emp, ownerUid, operatorUid, true)
        );
        return;
      } catch (createErr) {
        handleFirestoreError(createErr, OperationType.CREATE, path);
      }
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveCloudModuleProgress(
  employeeId: string,
  prog: ModuleProgress,
  ownerUid: string,
  operatorUid: string,
  isSupervisorAction: boolean
): Promise<void> {
  const empId = clampId(employeeId);
  const path = `employees/${empId}/moduleProgress/${prog.moduleId}`;
  const docRef = doc(db, 'employees', empId, 'moduleProgress', prog.moduleId);

  try {
    const existingSnap = await getDoc(docRef);
    if (!existingSnap.exists()) {
      await setDoc(docRef, buildModuleProgressPayload(empId, prog, ownerUid, operatorUid, true));
      return;
    }

    const fullPayload = buildModuleProgressPayload(empId, prog, ownerUid, operatorUid, false);
    if (isSupervisorAction) {
      await updateDoc(docRef, {
        completedStepNumbers: fullPayload.completedStepNumbers,
        mistakeScenarioCompleted: fullPayload.mistakeScenarioCompleted,
        theoryScore: fullPayload.theoryScore,
        simulationScore: fullPayload.simulationScore,
        physicalScore: fullPayload.physicalScore,
        supervisorVerified: fullPayload.supervisorVerified,
        supervisorName: fullPayload.supervisorName,
        supervisorRemarks: fullPayload.supervisorRemarks,
        verificationDate: fullPayload.verificationDate,
        lastUpdated: fullPayload.lastUpdated,
        practicalChecks: fullPayload.practicalChecks,
        mistakesCount: fullPayload.mistakesCount,
        operatorUid: fullPayload.operatorUid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        completedStepNumbers: fullPayload.completedStepNumbers,
        mistakeScenarioCompleted: fullPayload.mistakeScenarioCompleted,
        theoryScore: fullPayload.theoryScore,
        simulationScore: fullPayload.simulationScore,
        lastUpdated: fullPayload.lastUpdated,
        mistakesCount: fullPayload.mistakesCount,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function appendCloudHistoryRecord(
  record: TrainingHistoryRecord,
  ownerUid: string,
  operatorUid: string
): Promise<void> {
  const histId = clampId(record.id);
  const path = `trainingHistory/${histId}`;
  try {
    await setDoc(doc(db, 'trainingHistory', histId), {
      id: histId,
      date: clampStr(record.date, 20),
      employeeId: clampId(record.employeeId),
      employeeName: clampStr(record.employeeName, 80),
      empCode: clampStr(record.empCode, 24),
      department: record.department === 'PM' ? 'PM' : 'RM',
      moduleId: record.moduleId,
      actionType: record.actionType,
      theoryScore: record.theoryScore,
      simulationScore: record.simulationScore,
      physicalScore: record.physicalScore,
      totalScore: record.totalScore,
      competency: record.competency,
      supervisorName: clampStr(record.supervisorName, 100),
      remarks: clampStr(record.remarks, 500),
      ownerUid,
      operatorUid: clampStr(operatorUid, 128),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function appendCloudMistakeLog(
  mistake: MistakeLog,
  employeeId: string,
  ownerUid: string,
  operatorUid: string
): Promise<void> {
  const mistakeId = clampId(mistake.id);
  const path = `mistakeLogs/${mistakeId}`;
  try {
    await setDoc(doc(db, 'mistakeLogs', mistakeId), {
      id: mistakeId,
      timestamp: clampStr(mistake.timestamp, 40),
      employeeId: clampId(employeeId),
      moduleId: mistake.moduleId,
      source: mistake.source,
      description: clampStr(mistake.description, 400) || 'Recorded mistake',
      ownerUid,
      operatorUid: clampStr(operatorUid, 128),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveCloudOdooConfig(user: User, config: OdooConfig): Promise<void> {
  const path = 'settings/odooConfig';
  const ref = doc(db, 'settings', 'odooConfig');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, buildOdooConfigPayload(config, user.uid, true));
    } else {
      const existingOwner = String(snap.data()?.ownerUid || user.uid);
      const payload = buildOdooConfigPayload(config, existingOwner, false);
      delete payload.ownerUid;
      await updateDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function mergeMissingModuleProgress(
  empId: string,
  progMap: Record<ModuleId, ModuleProgress> | undefined
): ModuleProgress {
  return progMap?.inward || createEmptyModuleProgress('inward');
}
