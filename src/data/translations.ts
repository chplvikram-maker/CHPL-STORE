import { CompetencyLevel, Language, LocalizedText } from '../types/warehouse';

export function t(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en;
}

export const UI_STRINGS: Record<string, LocalizedText> = {
  appName: {
    gu: 'CHPL STORE',
    hi: 'CHPL STORE',
    en: 'CHPL STORE',
  },
  appSubtitle: {
    gu: 'વેરહાઉસ કર્મચારી તાલીમ અને Odoo પ્રેક્ટિસ',
    hi: 'वेयरहाउस कर्मचारी प्रशिक्षण और Odoo प्रैक्टिस',
    en: 'Warehouse Employee Training & Odoo Practice',
  },
  selectLanguage: {
    gu: 'ભાષા પસંદ કરો',
    hi: 'भाषा चुनें',
    en: 'Select Language',
  },
  employeeMode: {
    gu: 'કર્મચારી લોગિન',
    hi: 'कर्मचारी लॉगिन',
    en: 'Employee Login',
  },
  supervisorMode: {
    gu: 'સુપરવાઇઝર લોગિન',
    hi: 'सुपरवाइज़र लॉगिन',
    en: 'Supervisor Login',
  },
  selectYourName: {
    gu: 'તમારું નામ પસંદ કરો',
    hi: 'अपना नाम चुनें',
    en: 'Select Your Name',
  },
  enterPin: {
    gu: '4 અંકનો PIN દાખલ કરો',
    hi: '4 अंकों का PIN दर्ज करें',
    en: 'Enter 4-Digit PIN',
  },
  wrongPin: {
    gu: 'ખોટો PIN છે. ફરીથી પ્રયાસ કરો.',
    hi: 'गलत PIN है। फिर से प्रयास करें।',
    en: 'Incorrect PIN. Please try again.',
  },
  login: {
    gu: 'લોગિન કરો',
    hi: 'लॉगिन करें',
    en: 'Log In',
  },
  logout: {
    gu: 'બહાર નીકળો',
    hi: 'लॉगआउट',
    en: 'Log Out',
  },
  clear: {
    gu: 'સાફ કરો',
    hi: 'साफ़ करें',
    en: 'Clear',
  },
  startTraining: {
    gu: 'તાલીમ શરૂ કરો',
    hi: 'ट्रेनिंग शुरू करें',
    en: 'Start Training',
  },
  continueTraining: {
    gu: 'તાલીમ ચાલુ રાખો',
    hi: 'ट्रेनिंग जारी रखें',
    en: 'Continue Training',
  },
  reviewTraining: {
    gu: 'ફરીથી જુઓ',
    hi: 'फिर से देखें',
    en: 'Review Module',
  },
  listenAudio: {
    gu: 'સાંભળો (Audio)',
    hi: 'सुनें (Audio)',
    en: 'Listen (Audio)',
  },
  stopAudio: {
    gu: 'બંધ કરો',
    hi: 'बंद करें',
    en: 'Stop Audio',
  },
  backHome: {
    gu: 'મુખ્ય પેજ',
    hi: 'मुख्य पेज',
    en: 'Home',
  },
  nextStep: {
    gu: 'આગળનું પગલું',
    hi: 'अगला कदम',
    en: 'Next Step',
  },
  prevStep: {
    gu: 'પાછલું પગલું',
    hi: 'पिछला कदम',
    en: 'Previous',
  },
  doThis: {
    gu: 'સાચી રીત (કરો)',
    hi: 'सही तरीका (करें)',
    en: 'Correct Action (DO)',
  },
  dontDoThis: {
    gu: 'ખોટી રીત (ન કરો)',
    hi: 'गलत तरीका (न करें)',
    en: 'Avoid Mistake (DON\'T)',
  },
  odooRuleLabel: {
    gu: 'Odoo માં આ રીતે થાય છે',
    hi: 'Odoo में यह ऐसे होता है',
    en: 'How this works in Odoo',
  },
  stageShowExplain: {
    gu: '૧. જુઓ અને સમજો',
    hi: '1. देखें और समझें',
    en: '1. Show & Explain',
  },
  stageMistake: {
    gu: '૨. ભૂલ ઓળખો',
    hi: '2. गलती पहचानें',
    en: '2. Spot Mistake',
  },
  stagePractice: {
    gu: '૩. Odoo પ્રેક્ટિસ',
    hi: '3. Odoo प्रैक्टिस',
    en: '3. Odoo Practice',
  },
  stageQuiz: {
    gu: '૪. નાનો ટેસ્ટ (૨૦ ગુણ)',
    hi: '4. छोटा टेस्ट (20 अंक)',
    en: '4. Short Quiz (20)',
  },
  stageVerify: {
    gu: '૫. સુપરવાઇઝર ચકાસણી',
    hi: '5. सुपरवाइज़र सत्यापन',
    en: '5. Verify Skills',
  },
  odooPracticeLab: {
    gu: 'Odoo પ્રેક્ટિસ લેબ',
    hi: 'Odoo प्रैक्टिस लैब',
    en: 'Odoo Practice Lab',
  },
  myProgress: {
    gu: 'મારી પ્રગતિ',
    hi: 'मेरी प्रगति',
    en: 'My Progress',
  },
  trainingModeBanner: {
    gu: 'તાલીમ મોડ (TRAINING MODE) — આ ફક્ત પ્રેક્ટિસ છે. અસલી સ્ટોક બદલાશે નહીં.',
    hi: 'ट्रेनिंग मोड (TRAINING MODE) — यह केवल प्रैक्टिस है। असली स्टॉक नहीं बदलेगा।',
    en: 'TRAINING MODE — PRACTICE ONLY. Live company inventory is never modified.',
  },
  hintButton: {
    gu: 'મદદ (Hint)',
    hi: 'मदद (Hint)',
    en: 'Show Hint',
  },
  theoryMarks: {
    gu: 'થિયરી ટેસ્ટ',
    hi: 'थ्योरी टेस्ट',
    en: 'Theory Test',
  },
  simMarks: {
    gu: 'Odoo પ્રેક્ટિસ',
    hi: 'Odoo प्रैक्टिस',
    en: 'Odoo Simulation',
  },
  physicalMarks: {
    gu: 'પ્રેક્ટિકલ કામ (સુપરવાઇઝર)',
    hi: 'प्रैक्टिकल काम (सुपरवाइज़र)',
    en: 'Physical Practical (Supervisor)',
  },
  totalScore: {
    gu: 'કુલ ગુણ',
    hi: 'कुल अंक',
    en: 'Total Score',
  },
  printChecklist: {
    gu: 'A4 ચેકલિસ્ટ પ્રિન્ટ કરો',
    hi: 'A4 चेकलिस्ट प्रिंट करें',
    en: 'Print A4 Checklist',
  },
  supervisorVerificationRequired: {
    gu: 'નોંધ: માત્ર એપ વાપરવાથી સર્ટિફિકેટ મળતું નથી. સુપરવાઇઝર રૂબરૂ કામ જોઈને ૫૦ ગુણ આપશે.',
    hi: 'ध्यान दें: केवल ऐप चलाने से प्रमाणपत्र नहीं मिलता। सुपरवाइज़र सामने काम देखकर 50 अंक देंगे।',
    en: 'Note: App completion alone does not certify an employee. A supervisor must physically verify practical work for 50 marks.',
  },
  assignedToYou: {
    gu: 'તમારી સોંપેલી તાલીમ',
    hi: 'आपकी सौंपी गई ट्रेनिंग',
    en: 'Assigned Training',
  },
  allModules: {
    gu: 'બધા મોડ્યુલ',
    hi: 'सभी मॉड्यूल',
    en: 'All Modules',
  },
};

export function getCompetencyLabel(level: CompetencyLevel, lang: Language): string {
  const map: Record<CompetencyLevel, LocalizedText> = {
    Excellent: { gu: 'ઉત્તમ (90-100)', hi: 'उत्कृष्ट (90-100)', en: 'Excellent (90-100)' },
    Competent: { gu: 'સક્ષમ / પાસ (75-89)', hi: 'सक्षम / पास (75-89)', en: 'Competent (75-89)' },
    'Needs Improvement': {
      gu: 'સુધારાની જરૂર (60-74)',
      hi: 'सुधार की ज़रूरत (60-74)',
      en: 'Needs Improvement (60-74)',
    },
    'Retraining Required': {
      gu: 'ફરી તાલીમ જરૂરી (<60)',
      hi: 'पुनः ट्रेनिंग ज़रूरी (<60)',
      en: 'Retraining Required (<60)',
    },
    'Pending Verification': {
      gu: 'સુપરવાઇઝર ચકાસણી બાકી',
      hi: 'सुपरवाइज़र जांच बाकी',
      en: 'Pending Supervisor Verification',
    },
  };
  return map[level][lang];
}

export function calculateCompetency(
  theory: number | null,
  sim: number | null,
  physical: number | null,
  supervisorVerified: boolean
): { total: number | null; level: CompetencyLevel } {
  if (!supervisorVerified || physical === null) {
    return { total: null, level: 'Pending Verification' };
  }
  const total = (theory ?? 0) + (sim ?? 0) + physical;
  if (total >= 90) return { total, level: 'Excellent' };
  if (total >= 75) return { total, level: 'Competent' };
  if (total >= 60) return { total, level: 'Needs Improvement' };
  return { total, level: 'Retraining Required' };
}
