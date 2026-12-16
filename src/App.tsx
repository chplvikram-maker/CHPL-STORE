import { useEffect, useState } from 'react';
import {
  AppState,
  Employee,
  Language,
  ModuleId,
  OdooConfig,
  OdooExerciseId,
  TrainingHistoryRecord,
} from './types/warehouse';
import { loadAppState, resetAppState, saveAppState } from './services/storageService';
import { createEmptyEmployeeProgress, createEmptyModuleProgress, SUPERVISOR_NAME } from './data/sampleData';
import { getModuleById } from './data/modulesData';
import { calculateCompetency } from './data/translations';
import { LoginScreen } from './components/LoginScreen';
import { EmployeeHome } from './components/EmployeeHome';
import { ModuleLearningFlow } from './components/ModuleLearningFlow';
import { OdooSimulator } from './components/OdooSimulator';
import { SupervisorDashboard } from './components/SupervisorDashboard';
import { PrintableChecklist } from './components/PrintableChecklist';
import { stopSpeaking } from './utils/audio';

type ActiveScreen =
  | { type: 'login' }
  | { type: 'employee_home'; employeeId: string }
  | { type: 'employee_module'; employeeId: string; moduleId: ModuleId }
  | { type: 'employee_odoo_lab'; employeeId: string; exerciseId: OdooExerciseId }
  | { type: 'supervisor_dashboard' }
  | {
      type: 'printable_checklist';
      employeeId: string;
      moduleId: ModuleId;
      returnTo: 'employee_home' | 'employee_module' | 'supervisor_dashboard';
    };

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [language, setLanguage] = useState<Language>('gu');
  const [screen, setScreen] = useState<ActiveScreen>({ type: 'login' });

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    stopSpeaking();
  }, [screen.type]);

  const today = () => new Date().toISOString().split('T')[0];

  const updateEmployeeModuleProgress = (
    employeeId: string,
    moduleId: ModuleId,
    updater: (prev: ReturnType<typeof createEmptyModuleProgress>) => ReturnType<typeof createEmptyModuleProgress>,
    historyRecord?: Omit<TrainingHistoryRecord, 'id' | 'date'>
  ) => {
    setAppState((prev) => {
      const empProgress = prev.progressByEmployee[employeeId] || createEmptyEmployeeProgress();
      const currentModProg = empProgress[moduleId] || createEmptyModuleProgress(moduleId);
      const updatedModProg = updater(currentModProg);

      const nextHistory = historyRecord
        ? [
            {
              ...historyRecord,
              id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              date: today(),
            },
            ...prev.history,
          ]
        : prev.history;

      return {
        ...prev,
        progressByEmployee: {
          ...prev.progressByEmployee,
          [employeeId]: {
            ...empProgress,
            [moduleId]: {
              ...updatedModProg,
              lastUpdated: today(),
            },
          },
        },
        history: nextHistory,
      };
    });
  };

  const handleRecordMistake = (
    employeeId: string,
    moduleId: ModuleId,
    source: 'scenario' | 'odoo_sim' | 'quiz',
    description: string
  ) => {
    setAppState((prev) => {
      const empProgress = prev.progressByEmployee[employeeId] || createEmptyEmployeeProgress();
      const modProg = empProgress[moduleId] || createEmptyModuleProgress(moduleId);
      return {
        ...prev,
        progressByEmployee: {
          ...prev.progressByEmployee,
          [employeeId]: {
            ...empProgress,
            [moduleId]: {
              ...modProg,
              mistakesCount: modProg.mistakesCount + 1,
              lastUpdated: today(),
            },
          },
        },
        mistakeLogs: [
          {
            id: `err-${Date.now()}`,
            timestamp: new Date().toISOString(),
            moduleId,
            source,
            description,
          },
          ...prev.mistakeLogs,
        ],
      };
    });
  };

  const handleAddEmployee = (empData: Omit<Employee, 'id'>) => {
    const newId = `emp-${Date.now()}`;
    const newEmployee: Employee = { ...empData, id: newId };
    setAppState((prev) => ({
      ...prev,
      employees: [...prev.employees, newEmployee],
      progressByEmployee: {
        ...prev.progressByEmployee,
        [newId]: createEmptyEmployeeProgress(),
      },
    }));
  };

  const handleUpdateEmployee = (updated: Employee) => {
    setAppState((prev) => ({
      ...prev,
      employees: prev.employees.map((e) => (e.id === updated.id ? updated : e)),
    }));
  };

  const handleVerifyPractical = ({
    employeeId,
    moduleId,
    physicalScore,
    remarks,
    practicalChecks,
  }: {
    employeeId: string;
    moduleId: ModuleId;
    physicalScore: number;
    remarks: string;
    practicalChecks: Record<number, { understood: boolean; demonstrated: boolean }>;
  }) => {
    const emp = appState.employees.find((e) => e.id === employeeId);
    if (!emp) return;
    const existingProg =
      appState.progressByEmployee[employeeId]?.[moduleId] || createEmptyModuleProgress(moduleId);
    const { total, level } = calculateCompetency(
      existingProg.theoryScore ?? 0,
      existingProg.simulationScore ?? 0,
      physicalScore,
      true
    );

    updateEmployeeModuleProgress(
      employeeId,
      moduleId,
      (prev) => ({
        ...prev,
        physicalScore,
        supervisorVerified: true,
        supervisorName: SUPERVISOR_NAME,
        supervisorRemarks: remarks,
        verificationDate: today(),
        practicalChecks,
      }),
      {
        employeeId: emp.id,
        employeeName: emp.name,
        empCode: emp.empCode,
        department: emp.department,
        moduleId,
        actionType: 'supervisor_verified',
        theoryScore: existingProg.theoryScore ?? 0,
        simulationScore: existingProg.simulationScore ?? 0,
        physicalScore,
        totalScore: total,
        competency: level,
        supervisorName: SUPERVISOR_NAME,
        remarks,
      }
    );
  };

  const handleUpdateOdooConfig = (config: OdooConfig) => {
    setAppState((prev) => ({ ...prev, odooConfig: config }));
  };

  const handleResetDemo = () => {
    const fresh = resetAppState();
    setAppState(fresh);
  };

  // RENDER ACTIVE SCREEN
  if (screen.type === 'login') {
    return (
      <LoginScreen
        employees={appState.employees}
        language={language}
        onChangeLanguage={setLanguage}
        onLoginEmployee={(emp) => {
          setLanguage(emp.preferredLanguage);
          setScreen({ type: 'employee_home', employeeId: emp.id });
        }}
        onLoginSupervisor={() => setScreen({ type: 'supervisor_dashboard' })}
      />
    );
  }

  if (screen.type === 'supervisor_dashboard') {
    return (
      <SupervisorDashboard
        state={appState}
        language={language}
        onAddEmployee={handleAddEmployee}
        onUpdateEmployee={handleUpdateEmployee}
        onVerifyPractical={handleVerifyPractical}
        onUpdateOdooConfig={handleUpdateOdooConfig}
        onResetDemoData={handleResetDemo}
        onOpenChecklist={(employeeId, moduleId) =>
          setScreen({
            type: 'printable_checklist',
            employeeId,
            moduleId,
            returnTo: 'supervisor_dashboard',
          })
        }
        onLogout={() => setScreen({ type: 'login' })}
      />
    );
  }

  if (screen.type === 'printable_checklist') {
    const emp =
      appState.employees.find((e) => e.id === screen.employeeId) || appState.employees[0];
    const mod = getModuleById(screen.moduleId);
    const prog =
      appState.progressByEmployee[emp.id]?.[screen.moduleId] ||
      createEmptyModuleProgress(screen.moduleId);

    return (
      <PrintableChecklist
        employee={emp}
        module={mod}
        progress={prog}
        odooConfig={appState.odooConfig}
        language={language}
        onClose={() => {
          if (screen.returnTo === 'supervisor_dashboard') {
            setScreen({ type: 'supervisor_dashboard' });
          } else if (screen.returnTo === 'employee_module') {
            setScreen({
              type: 'employee_module',
              employeeId: screen.employeeId,
              moduleId: screen.moduleId,
            });
          } else {
            setScreen({ type: 'employee_home', employeeId: screen.employeeId });
          }
        }}
      />
    );
  }

  // Employee Screens
  const activeEmployee =
    appState.employees.find((e) => e.id === screen.employeeId) || appState.employees[0];
  const empProgressMap =
    appState.progressByEmployee[activeEmployee.id] || createEmptyEmployeeProgress();

  if (screen.type === 'employee_home') {
    return (
      <EmployeeHome
        employee={activeEmployee}
        progressMap={empProgressMap}
        language={language}
        onChangeLanguage={setLanguage}
        onStartModule={(moduleId) =>
          setScreen({ type: 'employee_module', employeeId: activeEmployee.id, moduleId })
        }
        onOpenOdooLab={(exerciseId = 'receipt') =>
          setScreen({
            type: 'employee_odoo_lab',
            employeeId: activeEmployee.id,
            exerciseId,
          })
        }
        onOpenChecklist={(moduleId) =>
          setScreen({
            type: 'printable_checklist',
            employeeId: activeEmployee.id,
            moduleId,
            returnTo: 'employee_home',
          })
        }
        onLogout={() => setScreen({ type: 'login' })}
      />
    );
  }

  if (screen.type === 'employee_odoo_lab') {
    const exerciseToModule: Record<OdooExerciseId, ModuleId> = {
      receipt: 'inward',
      internal_transfer: 'putaway',
      material_issue: 'issue',
      return_stock: 'return',
    };

    return (
      <div className="min-h-screen bg-[#F4F6F8] p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          <OdooSimulator
            initialExercise={screen.exerciseId}
            odooConfig={appState.odooConfig}
            language={language}
            onCompleteExercise={(score30) => {
              const targetMod = exerciseToModule[screen.exerciseId];
              updateEmployeeModuleProgress(
                activeEmployee.id,
                targetMod,
                (prev) => ({
                  ...prev,
                  simulationScore: Math.max(prev.simulationScore ?? 0, score30),
                }),
                {
                  employeeId: activeEmployee.id,
                  employeeName: activeEmployee.name,
                  empCode: activeEmployee.empCode,
                  department: activeEmployee.department,
                  moduleId: targetMod,
                  actionType: 'simulation_completed',
                  theoryScore: empProgressMap[targetMod]?.theoryScore ?? null,
                  simulationScore: score30,
                  physicalScore: empProgressMap[targetMod]?.physicalScore ?? null,
                  totalScore: null,
                  competency: 'Pending Verification',
                  remarks: `Completed Odoo practice simulation (${score30}/30).`,
                }
              );
            }}
            onRecordMistake={(desc) =>
              handleRecordMistake(
                activeEmployee.id,
                exerciseToModule[screen.exerciseId],
                'odoo_sim',
                desc
              )
            }
            onExit={() =>
              setScreen({ type: 'employee_home', employeeId: activeEmployee.id })
            }
          />
        </div>
      </div>
    );
  }

  // Employee Module Learning Flow
  const activeMod = getModuleById(screen.moduleId);
  const activeModProg = empProgressMap[screen.moduleId] || createEmptyModuleProgress(screen.moduleId);

  return (
    <ModuleLearningFlow
      module={activeMod}
      employee={activeEmployee}
      progress={activeModProg}
      odooConfig={appState.odooConfig}
      language={language}
      onChangeLanguage={setLanguage}
      onBackHome={() => setScreen({ type: 'employee_home', employeeId: activeEmployee.id })}
      onCompleteStep={(stepNum) => {
        updateEmployeeModuleProgress(activeEmployee.id, screen.moduleId, (prev) => ({
          ...prev,
          completedStepNumbers: prev.completedStepNumbers.includes(stepNum)
            ? prev.completedStepNumbers
            : [...prev.completedStepNumbers, stepNum],
        }));
      }}
      onCompleteMistakeScenario={() => {
        updateEmployeeModuleProgress(activeEmployee.id, screen.moduleId, (prev) => ({
          ...prev,
          mistakeScenarioCompleted: true,
        }));
      }}
      onCompleteSimulation={(score30) => {
        updateEmployeeModuleProgress(
          activeEmployee.id,
          screen.moduleId,
          (prev) => ({
            ...prev,
            simulationScore: Math.max(prev.simulationScore ?? 0, score30),
          }),
          {
            employeeId: activeEmployee.id,
            employeeName: activeEmployee.name,
            empCode: activeEmployee.empCode,
            department: activeEmployee.department,
            moduleId: screen.moduleId,
            actionType: 'simulation_completed',
            theoryScore: activeModProg.theoryScore,
            simulationScore: score30,
            physicalScore: activeModProg.physicalScore,
            totalScore: null,
            competency: 'Pending Verification',
            remarks: `Completed interactive Odoo simulation (${score30}/30).`,
          }
        );
      }}
      onCompleteQuiz={(score20) => {
        updateEmployeeModuleProgress(
          activeEmployee.id,
          screen.moduleId,
          (prev) => ({
            ...prev,
            theoryScore: Math.max(prev.theoryScore ?? 0, score20),
          }),
          {
            employeeId: activeEmployee.id,
            employeeName: activeEmployee.name,
            empCode: activeEmployee.empCode,
            department: activeEmployee.department,
            moduleId: screen.moduleId,
            actionType: 'theory_completed',
            theoryScore: score20,
            simulationScore: activeModProg.simulationScore,
            physicalScore: activeModProg.physicalScore,
            totalScore: null,
            competency: 'Pending Verification',
            remarks: `Completed theory quiz (${score20}/20). Awaiting physical verification.`,
          }
        );
      }}
      onRecordMistake={(source, desc) =>
        handleRecordMistake(activeEmployee.id, screen.moduleId, source, desc)
      }
      onOpenChecklist={() =>
        setScreen({
          type: 'printable_checklist',
          employeeId: activeEmployee.id,
          moduleId: screen.moduleId,
          returnTo: 'employee_module',
        })
      }
    />
  );
}
