import { useState } from 'react';
import {
  Package,
  ShoppingCart,
  Factory,
  ShieldCheck,
  Settings,
  ChevronDown,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Lock,
  Boxes,
  Truck,
  ArrowLeftRight,
  ClipboardList,
} from 'lucide-react';
import { Language, LocalizedText, OdooConfig, OdooExerciseId } from '../types/warehouse';
import { t, UI_STRINGS } from '../data/translations';
import { AudioButton } from './AudioButton';
import { speakInstruction } from '../utils/audio';

interface OdooSimulatorProps {
  initialExercise: OdooExerciseId;
  odooConfig: OdooConfig;
  language: Language;
  embedded?: boolean;
  onCompleteExercise?: (scoreOutOf30: number, mistakesCount: number) => void;
  onRecordMistake?: (description: string) => void;
  onContinueNext?: () => void;
  onExit?: () => void;
}

interface SimStepMeta {
  title: LocalizedText;
  hint: LocalizedText;
}

const EXERCISE_TITLES: Record<OdooExerciseId, LocalizedText> = {
  receipt: {
    gu: 'અભ્યાસ ૧: Receipt બનાવવી અને તપાસવી',
    hi: 'अभ्यास 1: Receipt बनाना और जांचना',
    en: 'Exercise 1: Create & Verify Receipt',
  },
  internal_transfer: {
    gu: 'અભ્યાસ ૨: Internal Transfer (Putaway)',
    hi: 'अभ्यास 2: Internal Transfer (Putaway)',
    en: 'Exercise 2: Internal Transfer (Putaway)',
  },
  material_issue: {
    gu: 'અભ્યાસ ૩: Production Material Issue',
    hi: 'अभ्यास 3: Production Material Issue',
    en: 'Exercise 3: Production Material Issue',
  },
  return_stock: {
    gu: 'અભ્યાસ ૪: Return અને Stock તપાસ',
    hi: 'अभ्यास 4: Return और Stock जांच',
    en: 'Exercise 4: Return & Stock Mismatch',
  },
};

const EXERCISE_STEPS: Record<OdooExerciseId, SimStepMeta[]> = {
  receipt: [
    {
      title: { gu: 'પગલું ૧: Inventory એપ ખોલો', hi: 'कदम 1: Inventory ऐप खोलें', en: 'Step 1: Open Inventory App' },
      hint: {
        gu: 'Odoo હોમ સ્ક્રીન પર "Inventory" (બોક્સ આઈકન) પર ક્લિક કરો.',
        hi: 'Odoo होम स्क्रीन पर "Inventory" (बॉक्स आइकन) पर क्लिक करें।',
        en: 'Click the "Inventory" app tile on the Odoo home screen.',
      },
    },
    {
      title: { gu: 'પગલું ૨: Operations મેનુ ખોલો', hi: 'कदम 2: Operations मेन्यू खोलें', en: 'Step 2: Open Operations Menu' },
      hint: {
        gu: 'ઉપરની જાંબલી પટ્ટીમાં "Operations" પર ક્લિક કરો.',
        hi: 'ऊपर की बैंगनी पट्टी में "Operations" पर क्लिक करें।',
        en: 'Click "Operations" in the top Odoo navigation bar.',
      },
    },
    {
      title: { gu: 'પગલું ૩: Receipts પસંદ કરો', hi: 'कदम 3: Receipts चुनें', en: 'Step 3: Select Receipts' },
      hint: {
        gu: 'Operations મેનુમાંથી "Receipts" પર ક્લિક કરો.',
        hi: 'Operations मेन्यू में से "Receipts" पर क्लिक करें।',
        en: 'Select "Receipts" from the Operations dropdown.',
      },
    },
    {
      title: { gu: 'પગલું ૪: પ્રેક્ટિસ Receipt ખોલો', hi: 'कदम 4: प्रैक्टिस Receipt खोलें', en: 'Step 4: Open Practice Receipt' },
      hint: {
        gu: 'યાદીમાંથી WH/IN/00421 (Gujarat Surfactants) પર ક્લિક કરો.',
        hi: 'लिस्ट में से WH/IN/00421 (Gujarat Surfactants) पर क्लिक करें।',
        en: 'Click on practice receipt WH/IN/00421 to open it.',
      },
    },
    {
      title: { gu: 'પગલું ૫: પ્રોડક્ટ ઓળખો', hi: 'कदम 5: प्रोडक्ट पहचानें', en: 'Step 5: Identify the Product' },
      hint: {
        gu: 'નીચેના ટેબલમાં "SLES 70% Liquid Surfactant (200 Kg Drum)" લાઈન પર ક્લિક કરીને પ્રોડક્ટ ચકાસો.',
        hi: 'नीचे की टेबल में "SLES 70% Liquid Surfactant (200 Kg Drum)" लाइन पर क्लिक करके प्रोडक्ट जांचें।',
        en: 'Click the product line "SLES 70% Liquid Surfactant (200 Kg Drum)" to verify the item.',
      },
    },
    {
      title: { gu: 'પગલું ૬: સાચો જથ્થો (20 Drums) વેરિફાય કરો', hi: 'कदम 6: सही मात्रा (20 Drums) वेरीफाई करें', en: 'Step 6: Verify Quantity (20 Drums)' },
      hint: {
        gu: 'ગાડીમાંથી ૨૦ ડ્રમ ગણ્યા છે — સાચી સંખ્યા "20 Drums" બટન પર ક્લિક કરો.',
        hi: 'गाड़ी से 20 ड्रम गिने गए हैं — सही संख्या "20 Drums" बटन पर क्लिक करें।',
        en: 'You physically counted 20 good drums — tap "20 Drums" to verify received quantity.',
      },
    },
    {
      title: { gu: 'પગલું ૭: Destination Location તપાસો', hi: 'कदम 7: Destination Location जांचें', en: 'Step 7: Check Destination Location' },
      hint: {
        gu: 'નવો માલ પહેલા QC માં જાય છે — "WH/QC-Quarantine" લોકેશન પસંદ કરો.',
        hi: 'नया माल पहले QC में जाता है — "WH/QC-Quarantine" लोकेशन चुनें।',
        en: 'Incoming stock must go to QC first — click the "WH/QC-Quarantine" destination location.',
      },
    },
    {
      title: { gu: 'પગલું ૮: Validate એક્શન સમજો', hi: 'कदम 8: Validate एक्शन समझें', en: 'Step 8: Understand Validate Action' },
      hint: {
        gu: 'હવે "Simulate Validate (Hand over to QC)" બટન પર ક્લિક કરીને Receipt પૂર્ણ કરો.',
        hi: 'अब "Simulate Validate (Hand over to QC)" बटन पर क्लिक करके Receipt पूरी करें।',
        en: 'Click "Simulate Validate (Hand over to QC)" to see how authorized validation completes the receipt.',
      },
    },
  ],
  internal_transfer: [
    {
      title: { gu: 'પગલું ૧: Inventory એપ ખોલો', hi: 'कदम 1: Inventory ऐप खोलें', en: 'Step 1: Open Inventory' },
      hint: { gu: '"Inventory" આઈકન પર ક્લિક કરો.', hi: '"Inventory" आइकन पर क्लिक करें।', en: 'Click the Inventory app tile.' },
    },
    {
      title: { gu: 'પગલું ૨: Operations મેનુ ખોલો', hi: 'कदम 2: Operations मेन्यू खोलें', en: 'Step 2: Open Operations' },
      hint: { gu: 'ઉપર "Operations" પર ક્લિક કરો.', hi: 'ऊपर "Operations" पर क्लिक करें।', en: 'Click Operations in the top bar.' },
    },
    {
      title: { gu: 'પગલું ૩: Internal Transfers પસંદ કરો', hi: 'कदम 3: Internal Transfers चुनें', en: 'Step 3: Select Internal Transfers' },
      hint: { gu: 'મેનુમાંથી "Internal Transfers" પર ક્લિક કરો.', hi: 'मेन्यू में से "Internal Transfers" चुनें।', en: 'Click Internal Transfers in the dropdown.' },
    },
    {
      title: { gu: 'પગલું ૪: Source Location પસંદ કરો', hi: 'कदम 4: Source Location चुनें', en: 'Step 4: Select Source Location' },
      hint: {
        gu: 'માત્ર પાસ થયેલો માલ જ Putaway થાય — "WH/QC-Approved" પસંદ કરો.',
        hi: 'केवल पास माल का ही Putaway होता है — "WH/QC-Approved" चुनें।',
        en: 'Only QC-released stock can move to racks — select "WH/QC-Approved".',
      },
    },
    {
      title: { gu: 'પગલું ૫: Destination Location પસંદ કરો', hi: 'कदम 5: Destination Location चुनें', en: 'Step 5: Select Destination Location' },
      hint: {
        gu: 'કેમિકલ ડ્રમ માટે સાચી RM રેક "WH/RM-Stock/Rack-A02" પસંદ કરો.',
        hi: 'केमिकल ड्रम के लिए सही RM रैक "WH/RM-Stock/Rack-A02" चुनें।',
        en: 'Select the assigned RM drum rack: "WH/RM-Stock/Rack-A02".',
      },
    },
    {
      title: { gu: 'પગલું ૬: પ્રોડક્ટ પસંદ કરો', hi: 'कदम 6: प्रोडक्ट चुनें', en: 'Step 6: Select Product' },
      hint: {
        gu: '"SLES 70% Liquid Surfactant (200 Kg Drum)" પસંદ કરો.',
        hi: '"SLES 70% Liquid Surfactant (200 Kg Drum)" चुनें।',
        en: 'Select "SLES 70% Liquid Surfactant (200 Kg Drum)".',
      },
    },
    {
      title: { gu: 'પગલું ૭: જથ્થો (20 Drums) દાખલ કરો', hi: 'कदम 7: मात्रा (20 Drums) दर्ज करें', en: 'Step 7: Enter Quantity (20)' },
      hint: {
        gu: '"20 Drums" બટન પર ક્લિક કરીને જથ્થો સેટ કરો.',
        hi: '"20 Drums" बटन पर क्लिक करके मात्रा सेट करें।',
        en: 'Tap "20 Drums" to set the transfer quantity.',
      },
    },
    {
      title: { gu: 'પગલું ૮: બધી વિગત તપાસો (Review)', hi: 'कदम 8: सभी जानकारी जांचें (Review)', en: 'Step 8: Review the Operation' },
      hint: {
        gu: 'Source, Destination, Product અને 20 Drums તપાસીને "Confirm Review" દબાવો.',
        hi: 'Source, Destination, Product और 20 Drums जांचकर "Confirm Review" दबाएं।',
        en: 'Verify Source, Destination, Product, and Quantity, then tap "Confirm Review".',
      },
    },
    {
      title: { gu: 'પગલું ૯: Simulate Validation કરો', hi: 'कदम 9: Simulate Validation करें', en: 'Step 9: Simulate Validation' },
      hint: {
        gu: '"Simulate Validate Transfer" દબાવીને Putaway પૂર્ણ કરો.',
        hi: '"Simulate Validate Transfer" दबाकर Putaway पूरा करें।',
        en: 'Click "Simulate Validate Transfer" to complete the practice putaway.',
      },
    },
  ],
  material_issue: [
    {
      title: { gu: 'પગલું ૧: Inventory એપ ખોલો', hi: 'कदम 1: Inventory ऐप खोलें', en: 'Step 1: Open Inventory' },
      hint: { gu: '"Inventory" આઈકન પર ક્લિક કરો.', hi: '"Inventory" आइकन पर क्लिक करें।', en: 'Click the Inventory app tile.' },
    },
    {
      title: { gu: 'પગલું ૨: Operations → Material Issue ખોલો', hi: 'कदम 2: Operations → Material Issue खोलें', en: 'Step 2: Open Production Material Issue' },
      hint: {
        gu: 'ઉપર Operations ખોલીને "Production Material Issue" પસંદ કરો.',
        hi: 'ऊपर Operations खोलकर "Production Material Issue" चुनें।',
        en: 'Open Operations and click "Production Material Issue".',
      },
    },
    {
      title: { gu: 'પગલું ૩: પ્રોડક્શન રિક્વેસ્ટ ખોલો', hi: 'कदम 3: प्रोडक्शन रिक्वेस्ट खोलें', en: 'Step 3: Open Production Request' },
      hint: {
        gu: 'WH/PROD/00188 (Mixing Batch #44 — Citric Acid 150 Kg) પર ક્લિક કરો.',
        hi: 'WH/PROD/00188 (Mixing Batch #44 — Citric Acid 150 Kg) पर क्लिक करें।',
        en: 'Click WH/PROD/00188 to open the production request.',
      },
    },
    {
      title: { gu: 'પગલું ૪: સાચું પ્રોડક્ટ ઓળખો', hi: 'कदम 4: सही प्रोडक्ट चुनें', en: 'Step 4: Verify Requested Product' },
      hint: {
        gu: 'રિક્વેસ્ટ Citric Acid ની છે — "Citric Acid Solution 50% (Kg)" પસંદ કરો, Caustic Soda નહીં.',
        hi: 'रिक्वेस्ट Citric Acid की है — "Citric Acid Solution 50% (Kg)" चुनें, Caustic Soda नहीं।',
        en: 'Select "Citric Acid Solution 50% (Kg)" matching the slip (not Caustic Soda).',
      },
    },
    {
      title: { gu: 'પગલું ૫: QC Approved બેચ (FIFO) પસંદ કરો', hi: 'कदम 5: QC Approved बैच (FIFO) चुनें', en: 'Step 5: Select QC Approved Lot (FIFO)' },
      hint: {
        gu: 'જૂનો અને લીલા QC Approved વાળો બેચ "LOT-RM-2409 (QC Approved)" પસંદ કરો.',
        hi: 'पुराना और हरा QC Approved बैच "LOT-RM-2409 (QC Approved)" चुनें।',
        en: 'Pick "LOT-RM-2409 (QC Approved)" — never pick a QC Pending lot.',
      },
    },
    {
      title: { gu: 'પગલું ૬: જથ્થો અને યુનિટ (150 Kg) ચકાસો', hi: 'कदम 6: मात्रा और यूनिट (150 Kg) जांचें', en: 'Step 6: Verify Quantity & Unit (150 Kg)' },
      hint: {
        gu: 'સાચું વજન અને યુનિટ "150 Kg" પસંદ કરો.',
        hi: 'सही वजन और यूनिट "150 Kg" चुनें।',
        en: 'Tap "150 Kg" matching both quantity and unit.',
      },
    },
    {
      title: { gu: 'પગલું ૭: અધિકૃત ઓપરેટરને ઇશ્યૂ કન્ફર્મ કરો', hi: 'कदम 7: अधिकृत ऑपरेटर को इश्यू कन्फर्म करें', en: 'Step 7: Confirm Issue to Authorized Operator' },
      hint: {
        gu: '"Confirm Physical Issue (Send for Authorized Validation)" બટન દબાવો.',
        hi: '"Confirm Physical Issue (Send for Authorized Validation)" बटन दबाएं।',
        en: 'Click "Confirm Physical Issue" to complete the workflow.',
      },
    },
  ],
  return_stock: [
    {
      title: { gu: 'પગલું ૧: Inventory → Returns & Stock Check ખોલો', hi: 'कदम 1: Inventory → Returns & Stock Check खोलें', en: 'Step 1: Open Returns & Stock Check' },
      hint: {
        gu: 'પહેલા "Inventory" અને પછી Operations માંથી "Returns & Stock Check" ખોલો.',
        hi: 'पहले "Inventory" और फिर Operations से "Returns & Stock Check" खोलें।',
        en: 'Open Inventory → Operations → Returns & Stock Check.',
      },
    },
    {
      title: { gu: 'પગલું ૨: સારા ૩ બોક્સ માટે Return Location પસંદ કરો', hi: 'कदम 2: अच्छे 3 बॉक्स के लिए Return Location चुनें', en: 'Step 2: Route 3 Good Cartons' },
      hint: {
        gu: '૩ સાજા બોટલ બોક્સને "WH/Return-Hold" માં મોકલો.',
        hi: '3 सही बोतल बॉक्स को "WH/Return-Hold" में भेजें।',
        en: 'Route the 3 intact cartons to "WH/Return-Hold".',
      },
    },
    {
      title: { gu: 'પગલું ૩: ૨ ભીના/તૂટેલા બોક્સ અલગ કરો', hi: 'कदम 3: 2 गीले/टूटे बॉक्स अलग करें', en: 'Step 3: Segregate 2 Damaged Cartons' },
      hint: {
        gu: '૨ ખરાબ બોક્સને "WH/Rejected-Zone" માં મોકલો.',
        hi: '2 खराब बॉक्स को "WH/Rejected-Zone" में भेजें।',
        en: 'Send the 2 wet/damaged cartons to "WH/Rejected-Zone".',
      },
    },
    {
      title: { gu: 'પગલું ૪: સ્ટોક તફાવત (Mismatch) ઓળખો', hi: 'कदम 4: स्टॉक अंतर (Mismatch) पहचानें', en: 'Step 4: Identify Stock Mismatch' },
      hint: {
        gu: 'Odoo માં 50 Boxes છે પણ ગણતરીમાં 46 મળ્યા — "Mismatch: -4 Boxes" પસંદ કરો.',
        hi: 'Odoo में 50 Boxes हैं लेकिन गिनती में 46 मिले — "Mismatch: -4 Boxes" चुनें।',
        en: 'Click "Mismatch: -4 Boxes" after comparing 50 (Odoo) vs 46 (Physical).',
      },
    },
    {
      title: { gu: 'પગલું ૫: સુપરવાઇઝરને રિપોર્ટ કરો (જાતે બદલવું નહીં)', hi: 'कदम 5: सुपरवाइज़र को रिपोर्ट करें (खुद न बदलें)', en: 'Step 5: Report to Supervisor (No Self-Adjustment)' },
      hint: {
        gu: 'કર્મચારી જાતે સ્ટોક એડજસ્ટ ન કરી શકે — "Report Discrepancy to Supervisor" દબાવો.',
        hi: 'कर्मचारी खुद स्टॉक एडजस्ट नहीं कर सकता — "Report Discrepancy to Supervisor" दबाएं।',
        en: 'Click "Report Discrepancy to Supervisor" — never self-adjust live inventory.',
      },
    },
  ],
};

export function OdooSimulator({
  initialExercise,
  odooConfig,
  language,
  embedded = false,
  onCompleteExercise,
  onRecordMistake,
  onContinueNext,
  onExit,
}: OdooSimulatorProps) {
  const [exercise, setExercise] = useState<OdooExerciseId>(initialExercise);
  const [step, setStep] = useState(0); // 0-indexed
  const [operationsOpen, setOperationsOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState<number | null>(null);

  // Sub-state for Internal Transfer builder
  const [transferSource, setTransferSource] = useState<string>('');
  const [transferDest, setTransferDest] = useState<string>('');
  const [transferProduct, setTransferProduct] = useState<string>('');
  const [transferQty, setTransferQty] = useState<number | null>(null);

  // Sub-state for Return/Stock app opener
  const [returnInInventory, setReturnInInventory] = useState(false);

  const stepsList = EXERCISE_STEPS[exercise];
  const currentStepMeta = stepsList[Math.min(step, stepsList.length - 1)];

  const resetExercise = (nextEx: OdooExerciseId = exercise) => {
    setExercise(nextEx);
    setStep(0);
    setOperationsOpen(false);
    setShowHint(false);
    setFeedback(null);
    setMistakes(0);
    setCompleted(false);
    setFinalScore(null);
    setTransferSource('');
    setTransferDest('');
    setTransferProduct('');
    setTransferQty(null);
    setReturnInInventory(false);
  };

  const triggerWrong = (msg: LocalizedText, logDesc: string) => {
    const localized = t(msg, language);
    setMistakes((m) => m + 1);
    setFeedback({ type: 'error', text: localized });
    onRecordMistake?.(`[Odoo Sim - ${exercise}] ${logDesc}`);
    speakInstruction(localized, language);
  };

  const advanceStep = (successMsg?: LocalizedText) => {
    setShowHint(false);
    const nextStep = step + 1;
    if (nextStep >= stepsList.length) {
      const earned = Math.max(12, 30 - mistakes * 2);
      setFinalScore(earned);
      setCompleted(true);
      setFeedback({
        type: 'success',
        text:
          language === 'gu'
            ? `શાબાશ! તમે Odoo પ્રેક્ટિસ સફળતાપૂર્વક પૂર્ણ કરી (${earned}/30 ગુણ).`
            : language === 'hi'
              ? `शाबाश! आपने Odoo प्रैक्टिस सफलतापूर्वक पूरी की (${earned}/30 अंक)।`
              : `Great job! You completed this Odoo practice exercise (${earned}/30 marks).`,
      });
      onCompleteExercise?.(earned, mistakes);
    } else {
      setStep(nextStep);
      if (successMsg) {
        setFeedback({ type: 'success', text: t(successMsg, language) });
      } else {
        setFeedback(null);
      }
    }
  };

  const handleHintClick = () => {
    setShowHint(true);
    speakInstruction(t(currentStepMeta.hint, language), language);
  };

  // Determine which Odoo screen is currently visible
  const showOdooHomeGrid =
    (exercise === 'receipt' && step === 0) ||
    (exercise === 'internal_transfer' && step === 0) ||
    (exercise === 'material_issue' && step === 0) ||
    (exercise === 'return_stock' && step === 0 && !returnInInventory);

  const highlightClass = (isTarget: boolean) =>
    isTarget && showHint
      ? 'ring-4 ring-amber-400 ring-offset-2 animate-pulse'
      : '';

  return (
    <div className="space-y-4">
      {/* Standalone Header when opened from Odoo Practice Lab */}
      {!embedded && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {onExit && (
              <button
                type="button"
                onClick={onExit}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm inline-flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t(UI_STRINGS.backHome, language)}</span>
              </button>
            )}
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {t(UI_STRINGS.odooPracticeLab, language)}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['receipt', 'internal_transfer', 'material_issue', 'return_stock'] as OdooExerciseId[]).map(
              (exId) => (
                <button
                  key={exId}
                  type="button"
                  onClick={() => resetExercise(exId)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    exercise === exId
                      ? 'bg-[#714B67] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {exId === 'receipt'
                    ? '1. Receipt'
                    : exId === 'internal_transfer'
                      ? '2. Transfer'
                      : exId === 'material_issue'
                        ? '3. Issue'
                        : '4. Return & Stock'}
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* UNMISTAKABLE TRAINING MODE CAUTION BANNER */}
      <div className="rounded-2xl overflow-hidden border-2 border-slate-900 bg-amber-300">
        <div className="h-2.5 training-stripe" />
        <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-slate-950">
          <div className="flex items-center gap-2 font-extrabold text-xs sm:text-sm">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span>{t(UI_STRINGS.trainingModeBanner, language)}</span>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums">
            SANDBOX · {odooConfig.warehouseCode}
          </span>
        </div>
      </div>

      {/* Guided Step Instruction & Controls Deck */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#714B67] tabular-nums">
            {t(EXERCISE_TITLES[exercise], language)} · Step {Math.min(step + 1, stepsList.length)} /{' '}
            {stepsList.length} · Mistakes: {mistakes}
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {completed
              ? language === 'gu'
                ? 'પ્રેક્ટિસ પૂર્ણ થઈ!'
                : language === 'hi'
                  ? 'प्रैक्टिस पूरी हुई!'
                  : 'Practice Completed!'
              : t(currentStepMeta.title, language)}
          </h2>
          {showHint && !completed && (
            <p className="text-sm sm:text-base font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-2">
              {t(currentStepMeta.hint, language)}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!completed && (
            <>
              <button
                type="button"
                onClick={handleHintClick}
                className="min-h-[46px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap"
              >
                <HelpCircle className="h-4 w-4 shrink-0" />
                <span>{t(UI_STRINGS.hintButton, language)}</span>
              </button>
              <AudioButton text={t(currentStepMeta.hint, language)} lang={language} compact />
            </>
          )}
          <button
            type="button"
            onClick={() => resetExercise(exercise)}
            className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Live Feedback Banner (Correct / Mistake Explanation in Gujarati or Hindi) */}
      {feedback && (
        <div
          className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            feedback.type === 'error'
              ? 'bg-red-50 border-red-300 text-red-950'
              : 'bg-emerald-50 border-emerald-300 text-emerald-950'
          }`}
        >
          <div className="flex items-start gap-2.5 font-bold text-sm sm:text-base">
            {feedback.type === 'error' ? (
              <AlertTriangle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
          <AudioButton text={feedback.text} lang={language} compact />
        </div>
      )}

      {/* SIMULATED ODOO 19 ENTERPRISE INTERFACE FRAME */}
      <div className="rounded-2xl border-2 border-slate-300 bg-[#F8F9FA] overflow-hidden shadow-sm">
        {/* Odoo Top Plum Navigation Bar */}
        <div className="bg-[#714B67] text-white px-4 py-2.5 flex items-center justify-between gap-4 relative">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-extrabold text-base tracking-tight whitespace-nowrap">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/15 font-mono text-sm">
                O
              </span>
              <span>
                {showOdooHomeGrid ? 'Odoo' : odooConfig.inventoryMenuLabel}
              </span>
            </div>

            {!showOdooHomeGrid && (
              <nav className="flex items-center gap-1 text-sm font-semibold">
                <button
                  type="button"
                  onClick={() =>
                    triggerWrong(
                      {
                        gu: 'આ Overview છે. તમારે "Operations" મેનુ પર ક્લિક કરવાનું છે.',
                        hi: 'यह Overview है। आपको "Operations" मेन्यू पर क्लिक करना है।',
                        en: 'That is Overview. Please click the "Operations" menu.',
                      },
                      'Clicked Overview instead of Operations'
                    )
                  }
                  className="px-3 py-1.5 rounded-md hover:bg-white/10 whitespace-nowrap"
                >
                  Overview
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      const isOpsStep =
                        (exercise === 'receipt' && step === 1) ||
                        (exercise === 'internal_transfer' && step === 1) ||
                        (exercise === 'material_issue' && step === 1) ||
                        (exercise === 'return_stock' && step === 0 && returnInInventory);

                      if (isOpsStep) {
                        setOperationsOpen(true);
                        if (exercise === 'receipt' || exercise === 'internal_transfer') {
                          advanceStep({
                            gu: 'સરસ! હવે Operations મેનુમાંથી સાચો વિકલ્પ પસંદ કરો.',
                            hi: 'बढ़िया! अब Operations मेन्यू से सही विकल्प चुनें।',
                            en: 'Good! Now pick the correct operation from the menu.',
                          });
                        }
                      } else {
                        setOperationsOpen((prev) => !prev);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 inline-flex items-center gap-1 whitespace-nowrap ${highlightClass(
                      (exercise === 'receipt' && step === 1) ||
                        (exercise === 'internal_transfer' && step === 1) ||
                        (exercise === 'material_issue' && step === 1 && !operationsOpen) ||
                        (exercise === 'return_stock' && step === 0 && returnInInventory && !operationsOpen)
                    )}`}
                  >
                    <span>{odooConfig.operationsMenuLabel}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  {/* Operations Dropdown */}
                  {operationsOpen && (
                    <div className="absolute left-0 top-full mt-1.5 w-64 bg-white text-slate-900 rounded-xl shadow-lg border border-slate-200 py-1.5 z-20">
                      <button
                        type="button"
                        onClick={() => {
                          setOperationsOpen(false);
                          if (exercise === 'receipt' && step === 2) {
                            advanceStep({
                              gu: 'Receipts ખૂલી ગયું! હવે પ્રેક્ટિસ Receipt WH/IN/00421 ખોલો.',
                              hi: 'Receipts खुल गया! अब प्रैक्टिस Receipt WH/IN/00421 खोलें।',
                              en: 'Receipts opened! Now select WH/IN/00421.',
                            });
                          } else {
                            triggerWrong(
                              {
                                gu: 'Receipts નવા આવતા માલ માટે છે. આ અભ્યાસ માટે સાચો વિકલ્પ પસંદ કરો.',
                                hi: 'Receipts नए आने वाले माल के लिए है। इस अभ्यास के लिए सही विकल्प चुनें।',
                                en: 'Receipts is for incoming vendor deliveries. Choose the required operation.',
                              },
                              'Selected Receipts in wrong exercise'
                            );
                          }
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm font-bold hover:bg-slate-100 flex items-center gap-2.5 ${highlightClass(
                          exercise === 'receipt' && step === 2
                        )}`}
                      >
                        <Truck className="h-4 w-4 text-[#714B67]" />
                        <span>{odooConfig.receiptsLabel}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOperationsOpen(false);
                          if (exercise === 'internal_transfer' && step === 2) {
                            advanceStep({
                              gu: 'Internal Transfers ખૂલી ગયું! હવે Source Location પસંદ કરો.',
                              hi: 'Internal Transfers खुल गया! अब Source Location चुनें।',
                              en: 'Internal Transfers opened! Now pick the Source Location.',
                            });
                          } else {
                            triggerWrong(
                              {
                                gu: 'Internal Transfers રેકમાં માલ મૂકવા (Putaway) માટે છે.',
                                hi: 'Internal Transfers रैक में माल रखने (Putaway) के लिए है।',
                                en: 'Internal Transfers is for Putaway moves between racks.',
                              },
                              'Selected Internal Transfers in wrong exercise'
                            );
                          }
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm font-bold hover:bg-slate-100 flex items-center gap-2.5 ${highlightClass(
                          exercise === 'internal_transfer' && step === 2
                        )}`}
                      >
                        <ArrowLeftRight className="h-4 w-4 text-[#714B67]" />
                        <span>{odooConfig.transfersLabel}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOperationsOpen(false);
                          if (exercise === 'material_issue' && step === 1) {
                            advanceStep({
                              gu: 'Production Material Issue ખૂલી ગયું! હવે રિક્વેસ્ટ ખોલો.',
                              hi: 'Production Material Issue खुल गया! अब रिक्वेस्ट खोलें।',
                              en: 'Production Material Issue opened! Now open the request.',
                            });
                          } else {
                            triggerWrong(
                              {
                                gu: 'આ વિકલ્પ પ્રોડક્શનને માલ આપવા (Issue) માટે છે.',
                                hi: 'यह विकल्प प्रोडक्शन को माल देने (Issue) के लिए है।',
                                en: 'This menu is for Production Material Issue.',
                              },
                              'Selected Material Issue in wrong exercise'
                            );
                          }
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm font-bold hover:bg-slate-100 flex items-center gap-2.5 ${highlightClass(
                          exercise === 'material_issue' && step === 1
                        )}`}
                      >
                        <Factory className="h-4 w-4 text-[#714B67]" />
                        <span>{odooConfig.deliveryIssueLabel}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOperationsOpen(false);
                          if (exercise === 'return_stock' && step === 0) {
                            advanceStep({
                              gu: 'Returns & Stock Check ખૂલી ગયું! હવે સારા ૩ બોક્સ માટે લોકેશન પસંદ કરો.',
                              hi: 'Returns & Stock Check खुल गया! अब अच्छे 3 बॉक्स के लिए लोकेशन चुनें।',
                              en: 'Returns & Stock Check opened! Now route the 3 good cartons.',
                            });
                          } else {
                            triggerWrong(
                              {
                                gu: 'આ વિકલ્પ Return અને Stock ગણતરી માટે છે.',
                                hi: 'यह विकल्प Return और Stock गिनती के लिए है।',
                                en: 'This option is for Returns & Stock Checks.',
                              },
                              'Selected Returns in wrong exercise'
                            );
                          }
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm font-bold hover:bg-slate-100 flex items-center gap-2.5 ${highlightClass(
                          exercise === 'return_stock' && step === 0 && returnInInventory
                        )}`}
                      >
                        <ClipboardList className="h-4 w-4 text-[#714B67]" />
                        <span>{odooConfig.returnsLabel}</span>
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    triggerWrong(
                      {
                        gu: 'Reporting ફક્ત રિપોર્ટ જોવા માટે છે. કામ કરવા Operations ખોલો.',
                        hi: 'Reporting केवल रिपोर्ट देखने के लिए है। काम करने के लिए Operations खोलें।',
                        en: 'Reporting is read-only. Open Operations to perform warehouse tasks.',
                      },
                      'Clicked Reporting menu'
                    )
                  }
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-md hover:bg-white/10 whitespace-nowrap"
                >
                  Reporting
                </button>
              </nav>
            )}
          </div>

          <div className="text-xs font-mono text-white/90 truncate hidden md:block">
            {odooConfig.companyName} · PRACTICE USER
          </div>
        </div>

        {/* ODOO 19 VIEWPORT CONTENT */}
        <div className="p-4 sm:p-6 min-h-[380px]">
          {/* SCREEN A: ODOO 19 APP LAUNCHER GRID */}
          {showOdooHomeGrid && (
            <div className="max-w-3xl mx-auto py-4">
              <p className="text-center text-sm font-semibold text-slate-600 mb-6">
                Odoo Home · {odooConfig.companyName} (Practice Sandbox)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    id: 'inventory',
                    label: odooConfig.inventoryMenuLabel,
                    icon: Package,
                    color: 'bg-[#714B67] text-white',
                  },
                  {
                    id: 'purchase',
                    label: 'Purchase',
                    icon: ShoppingCart,
                    color: 'bg-teal-700 text-white',
                  },
                  {
                    id: 'manufacturing',
                    label: 'Manufacturing',
                    icon: Factory,
                    color: 'bg-sky-700 text-white',
                  },
                  {
                    id: 'quality',
                    label: 'Quality (QC Only)',
                    icon: ShieldCheck,
                    color: 'bg-amber-600 text-white',
                  },
                ].map((app) => {
                  const Icon = app.icon;
                  const isInventory = app.id === 'inventory';
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        if (isInventory) {
                          if (exercise === 'return_stock') {
                            setReturnInInventory(true);
                            setFeedback({
                              type: 'success',
                              text:
                                language === 'gu'
                                  ? 'Inventory ખૂલી ગયું! હવે ઉપર Operations મેનુ પર ક્લિક કરો.'
                                  : language === 'hi'
                                    ? 'Inventory खुल गया! अब ऊपर Operations मेन्यू पर क्लिक करें।'
                                    : 'Inventory opened! Now click Operations in the top bar.',
                            });
                          } else {
                            advanceStep({
                              gu: 'સરસ! Inventory એપ ખૂલી ગઈ. હવે ઉપર "Operations" પર ક્લિક કરો.',
                              hi: 'बढ़िया! Inventory ऐप खुल गई। अब ऊपर "Operations" पर क्लिक करें।',
                              en: 'Inventory opened! Now click "Operations" in the top bar.',
                            });
                          }
                        } else {
                          triggerWrong(
                            {
                              gu: `તમે ${app.label} પર ક્લિક કર્યું. વેરહાઉસના કામ માટે "Inventory" એપ ખોલો.`,
                              hi: `आपने ${app.label} पर क्लिक किया। वेयरहाउस के काम के लिए "Inventory" ऐप खोलें।`,
                              en: `You clicked ${app.label}. For warehouse operations, open the "Inventory" app.`,
                            },
                            `Clicked wrong Odoo app: ${app.label}`
                          );
                        }
                      }}
                      className={`bg-white border border-slate-200 hover:border-slate-400 rounded-2xl p-5 flex flex-col items-center gap-3 transition-transform active:scale-[0.98] ${highlightClass(
                        isInventory
                      )}`}
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${app.color}`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="font-bold text-sm text-slate-900 text-center">{app.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SCREEN B: INVENTORY OVERVIEW (Waiting for Operations Menu Click) */}
          {!showOdooHomeGrid &&
            ((exercise === 'receipt' && (step === 1 || step === 2)) ||
              (exercise === 'internal_transfer' && (step === 1 || step === 2)) ||
              (exercise === 'material_issue' && step === 1) ||
              (exercise === 'return_stock' && step === 0 && returnInInventory)) && (
              <div className="space-y-4">
                <div className="text-base font-bold text-slate-800">
                  Inventory Overview ({odooConfig.warehouseCode})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="font-bold text-[#714B67]">{odooConfig.receiptsLabel}</div>
                    <div className="text-sm text-slate-600 tabular-nums">1 To Process (Practice)</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="font-bold text-[#714B67]">{odooConfig.transfersLabel}</div>
                    <div className="text-sm text-slate-600 tabular-nums">1 QC Approved Ready</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="font-bold text-[#714B67]">{odooConfig.deliveryIssueLabel}</div>
                    <div className="text-sm text-slate-600 tabular-nums">1 Mixing Batch Request</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  {language === 'gu'
                    ? 'ઉપર જાંબલી પટ્ટીમાં "Operations" મેનુ પર ક્લિક કરો.'
                    : language === 'hi'
                      ? 'ऊपर बैंगनी पट्टी में "Operations" मेन्यू पर क्लिक करें।'
                      : 'Use the "Operations" dropdown menu in the top Odoo bar above.'}
                </p>
              </div>
            )}

          {/* EXERCISE 1: RECEIPTS LIST (Step 3) */}
          {exercise === 'receipt' && step === 3 && (
            <div className="space-y-3">
              <div className="font-bold text-slate-900 text-base">
                {odooConfig.operationsMenuLabel} / {odooConfig.receiptsLabel}
              </div>
              <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="px-4 py-3 font-bold">Reference</th>
                      <th className="px-4 py-3 font-bold">Receive From</th>
                      <th className="px-4 py-3 font-bold">Source Doc</th>
                      <th className="px-4 py-3 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr
                      onClick={() =>
                        advanceStep({
                          gu: 'WH/IN/00421 ખૂલી ગયું! હવે નીચે પ્રોડક્ટ પર ક્લિક કરીને ઓળખો.',
                          hi: 'WH/IN/00421 खुल गया! अब नीचे प्रोडक्ट पर क्लिक करके पहचानें।',
                          en: 'Opened WH/IN/00421! Now click the product line to verify it.',
                        })
                      }
                      className={`cursor-pointer hover:bg-orange-50 transition-colors ${highlightClass(true)}`}
                    >
                      <td className="px-4 py-4 font-mono font-bold text-[#714B67]">WH/IN/00421</td>
                      <td className="px-4 py-4 font-semibold text-slate-900">Gujarat Surfactants Ltd.</td>
                      <td className="px-4 py-4 font-mono text-slate-600">PO00189</td>
                      <td className="px-4 py-4 font-bold text-emerald-700">Ready</td>
                    </tr>
                    <tr
                      onClick={() =>
                        triggerWrong(
                          {
                            gu: 'આ જૂની પૂરી થઈ ગયેલી (Done) Receipt છે. તમારે "Ready" વાળી WH/IN/00421 ખોલવાની છે.',
                            hi: 'यह पुरानी पूरी हो चुकी (Done) Receipt है। आपको "Ready" वाली WH/IN/00421 खोलनी है।',
                            en: 'That receipt is already Done. Open the Ready receipt WH/IN/00421.',
                          },
                          'Clicked completed receipt instead of Ready receipt'
                        )
                      }
                      className="cursor-pointer hover:bg-slate-50 text-slate-500"
                    >
                      <td className="px-4 py-3.5 font-mono">WH/IN/00418</td>
                      <td className="px-4 py-3.5">Shree Polymers Packaging</td>
                      <td className="px-4 py-3.5 font-mono">PO00184</td>
                      <td className="px-4 py-3.5">Done</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* EXERCISE 1: RECEIPT FORM (Steps 4, 5, 6, 7 & Completed) */}
          {exercise === 'receipt' && step >= 4 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
              {/* Odoo Form Top Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 7) {
                        advanceStep();
                      } else {
                        triggerWrong(
                          {
                            gu: 'ઉતાવળ ન કરો! Validate કરતા પહેલા પ્રોડક્ટ, ગણતરી (20 Drums) અને QC Location તપાસો.',
                            hi: 'जल्दबाजी न करें! Validate करने से पहले प्रोडक्ट, गिनती (20 Drums) और QC Location जांचें।',
                            en: 'Do not validate yet! Verify Product, Quantity (20 Drums), and QC Location first.',
                          },
                          'Attempted premature Receipt validation'
                        );
                      }
                    }}
                    className={`min-h-[44px] px-5 py-2 rounded-lg font-bold text-sm transition-colors ${
                      step === 7 && !completed
                        ? 'bg-[#714B67] hover:bg-[#5E3D56] text-white'
                        : 'bg-slate-200 text-slate-700'
                    } ${highlightClass(step === 7 && !completed)}`}
                  >
                    Simulate Validate (Hand over to QC)
                  </button>
                </div>

                {/* Odoo Statusbar */}
                <div className="flex items-center gap-2 text-xs font-bold font-mono">
                  <span className="text-slate-400">Draft</span>
                  <span className="text-slate-300">/</span>
                  <span className={!completed ? 'text-[#714B67]' : 'text-slate-400'}>Ready</span>
                  <span className="text-slate-300">/</span>
                  <span className={completed ? 'text-emerald-700' : 'text-slate-400'}>Done (Practice)</span>
                </div>
              </div>

              {/* Document Header */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xl font-mono font-extrabold text-slate-900">WH/IN/00421</div>
                  <div className="mt-2 space-y-1">
                    <div>
                      <span className="text-slate-500">Receive From:</span>{' '}
                      <strong className="text-slate-900">Gujarat Surfactants Ltd.</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Source Document:</span>{' '}
                      <strong className="font-mono text-slate-900">PO00189</strong>
                    </div>
                  </div>
                </div>

                {/* Destination Location Selection (Step 6) */}
                <div className="space-y-2">
                  <div className="font-bold text-slate-700">Destination Location:</div>
                  {step < 6 ? (
                    <div className="font-mono text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                      {odooConfig.qcQuarantineLocation} (To Verify)
                    </div>
                  ) : step === 6 ? (
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          advanceStep({
                            gu: 'બિલકુલ સાચું! નવો માલ હંમેશા WH/QC-Quarantine માં જાય છે. હવે Validate બટન સમજો.',
                            hi: 'बिल्कुल सही! नया माल हमेशा WH/QC-Quarantine में जाता है। अब Validate बटन समझें।',
                            en: 'Correct! Incoming stock goes to WH/QC-Quarantine. Now click Simulate Validate.',
                          })
                        }
                        className={`min-h-[44px] px-3 py-2 rounded-lg border-2 border-amber-500 bg-amber-50 text-left font-mono text-sm font-bold text-slate-900 ${highlightClass(
                          true
                        )}`}
                      >
                        {odooConfig.qcQuarantineLocation} (Yellow QC Pending Zone)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerWrong(
                            {
                              gu: 'ખોટું! નવો માલ QC તપાસ વગર સીધો Main Stock રેકમાં મૂકી શકાય નહીં.',
                              hi: 'गलत! नया माल QC जांच के बिना सीधे Main Stock रैक में नहीं रख सकते।',
                              en: 'Wrong! Uninspected goods cannot go straight to Main Stock—select WH/QC-Quarantine.',
                            },
                            'Selected Main Stock instead of QC Quarantine on Receipt'
                          )
                        }
                        className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-left font-mono text-sm text-slate-700 hover:bg-slate-50"
                      >
                        {odooConfig.rmStockLocation} (Main RM Stock)
                      </button>
                    </div>
                  ) : (
                    <div className="font-mono text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 rounded-lg px-3 py-2 inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{odooConfig.qcQuarantineLocation}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Operations Line Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 text-xs font-bold text-slate-600 border-b border-slate-200">
                  Operations · Product Lines
                </div>
                <div className="p-4 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 4) {
                        advanceStep({
                          gu: 'પ્રોડક્ટ ઓળખાઈ ગયું: SLES 70% Liquid Drum! હવે ગાડીમાં ગણેલો જથ્થો (20 Drums) વેરિફાય કરો.',
                          hi: 'प्रोडक्ट पहचान लिया: SLES 70% Liquid Drum! अब गाड़ी से गिनी मात्रा (20 Drums) वेरीफाई करें।',
                          en: 'Product identified! Now verify the physical quantity (20 Drums).',
                        });
                      }
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors flex flex-wrap items-center justify-between gap-3 ${
                      step > 4
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-white border-slate-300 hover:border-[#714B67]'
                    } ${highlightClass(step === 4)}`}
                  >
                    <div>
                      <div className="font-bold text-slate-900">
                        [RM-SLES-200] SLES 70% Liquid Surfactant (200 Kg Drum)
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                        Demand: 20 Drums · Physical Count Slip: 20 Good Drums (No Leaks)
                      </div>
                    </div>
                    <div className="font-mono font-bold text-sm text-slate-900 tabular-nums">
                      {step > 5 ? 'Verified: 20 Drums' : 'Demand: 20 Drums'}
                    </div>
                  </button>

                  {/* Step 5: Verify Quantity Picker */}
                  {step === 5 && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="font-bold text-sm text-slate-900">
                        {language === 'gu'
                          ? 'ગાડીમાંથી ગણેલી સાચી સંખ્યા પસંદ કરો (Physical Count = 20 Drums):'
                          : language === 'hi'
                            ? 'गाड़ी से गिनी सही संख्या चुनें (Physical Count = 20 Drums):'
                            : 'Select the verified physical received quantity (Counted = 20 Drums):'}
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {[18, 20, 25].map((qty) => (
                          <button
                            key={qty}
                            type="button"
                            onClick={() => {
                              if (qty === 20) {
                                advanceStep({
                                  gu: 'સરસ! 20 Drums વેરિફાય થયા. હવે Destination Location તપાસો.',
                                  hi: 'बढ़िया! 20 Drums वेरीफाई हुए। अब Destination Location जांचें।',
                                  en: '20 Drums verified! Now check the Destination Location.',
                                });
                              } else {
                                triggerWrong(
                                  {
                                    gu: `ખોટી સંખ્યા (${qty})! તમારી ગણતરી મુજબ ૨૦ ડ્રમ આવ્યા છે, એટલે 20 Drums પસંદ કરો.`,
                                    hi: `गलत संख्या (${qty})! आपकी गिनती के अनुसार 20 ड्रम आए हैं, इसलिए 20 Drums चुनें।`,
                                    en: `Incorrect quantity (${qty}). Physical count slip shows 20 Drums.`,
                                  },
                                  `Entered wrong receipt quantity: ${qty}`
                                );
                              }
                            }}
                            className={`min-h-[48px] px-5 py-2 rounded-xl font-mono font-bold text-base border-2 transition-colors ${
                              qty === 20
                                ? `bg-white border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white ${highlightClass(true)}`
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {qty} Drums
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 flex items-center gap-2">
                <Lock className="h-4 w-4 text-slate-500 shrink-0" />
                <span>
                  Authorization Rule: In live Odoo, only authorized Store Operators validate Receipts after physical counting, and QC team inspects before Putaway.
                </span>
              </div>
            </div>
          )}

          {/* EXERCISE 2: INTERNAL TRANSFER / PUTAWAY (Steps 3 to 8) */}
          {exercise === 'internal_transfer' && step >= 3 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-bold text-[#714B67]">NEW INTERNAL TRANSFER (PUTAWAY)</div>
                  <div className="text-xl font-mono font-extrabold text-slate-900">WH/INT/00312</div>
                </div>
                <div className="text-xs font-mono font-bold">
                  Status: <span className={completed ? 'text-emerald-700' : 'text-[#714B67]'}>{completed ? 'Done (Practice)' : 'Draft'}</span>
                </div>
              </div>

              {/* Step 3: Select Source Location */}
              <div className="space-y-2">
                <div className="text-sm font-bold text-slate-800">
                  Source Location: {transferSource && <span className="font-mono text-emerald-700 ml-2">{transferSource}</span>}
                </div>
                {step === 3 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { loc: odooConfig.qcApprovedLocation, valid: true, desc: 'Green QC Approved' },
                      { loc: odooConfig.qcQuarantineLocation, valid: false, desc: 'Yellow QC Pending' },
                      { loc: odooConfig.rejectedScrapLocation, valid: false, desc: 'Red QC Rejected' },
                    ].map((opt) => (
                      <button
                        key={opt.loc}
                        type="button"
                        onClick={() => {
                          if (opt.valid) {
                            setTransferSource(opt.loc);
                            advanceStep({
                              gu: 'સાચું! QC Approved માલ જ Putaway થાય. હવે Destination Rack પસંદ કરો.',
                              hi: 'सही! केवल QC Approved माल का Putaway होता है। अब Destination Rack चुनें।',
                              en: 'Correct! Select the Destination Rack next.',
                            });
                          } else {
                            triggerWrong(
                              {
                                gu: `ખોટું! ${opt.desc} માલ Putaway કરી શકાય નહીં. માત્ર "WH/QC-Approved" પસંદ કરો.`,
                                hi: `गलत! ${opt.desc} माल Putaway नहीं कर सकते। केवल "WH/QC-Approved" चुनें।`,
                                en: `Wrong! Cannot put away ${opt.desc} goods. Pick WH/QC-Approved.`,
                              },
                              `Picked unapproved source location: ${opt.loc}`
                            );
                          }
                        }}
                        className={`min-h-[54px] p-3 rounded-xl border-2 text-left transition-colors ${
                          opt.valid
                            ? `border-slate-300 hover:border-emerald-600 bg-white ${highlightClass(true)}`
                            : 'border-slate-200 bg-slate-50 hover:border-red-400'
                        }`}
                      >
                        <div className="font-mono text-xs font-bold text-slate-900">{opt.loc}</div>
                        <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Step 4: Select Destination Location */}
              {step >= 4 && (
                <div className="space-y-2">
                  <div className="text-sm font-bold text-slate-800">
                    Destination Location: {transferDest && <span className="font-mono text-emerald-700 ml-2">{transferDest}</span>}
                  </div>
                  {step === 4 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setTransferDest(odooConfig.rmStockLocation);
                          advanceStep({
                            gu: 'સાચી RM રેક પસંદ થઈ! હવે પ્રોડક્ટ પસંદ કરો.',
                            hi: 'सही RM रैक चुनी गई! अब प्रोडक्ट चुनें।',
                            en: 'Assigned RM Rack selected! Now select the product.',
                          });
                        }}
                        className={`min-h-[54px] p-3 rounded-xl border-2 border-slate-300 hover:border-emerald-600 bg-white text-left ${highlightClass(
                          true
                        )}`}
                      >
                        <div className="font-mono text-sm font-bold text-slate-900">{odooConfig.rmStockLocation}</div>
                        <div className="text-xs text-slate-600">Assigned Rack for Liquid RM Drums</div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerWrong(
                            {
                              gu: 'ખોટું! આ PM (બોટલ/બોક્સ) ની રેક છે. કેમિકલ ડ્રમ RM રેકમાં મુકાય.',
                              hi: 'गलत! यह PM (बोतल/बॉक्स) की रैक है। केमिकल ड्रम RM रैक में रखे जाते हैं।',
                              en: 'Wrong! That is a Packaging (PM) rack. Put chemical drums in the RM Rack.',
                            },
                            'Selected PM rack for RM chemical drums'
                          )
                        }
                        className="min-h-[54px] p-3 rounded-xl border border-slate-200 bg-slate-50 text-left hover:border-red-400"
                      >
                        <div className="font-mono text-sm font-bold text-slate-800">{odooConfig.pmStockLocation}</div>
                        <div className="text-xs text-slate-600">Packaging Material Rack (Bottles &amp; Caps)</div>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Step 5: Select Product */}
              {step >= 5 && (
                <div className="space-y-2">
                  <div className="text-sm font-bold text-slate-800">
                    Product: {transferProduct && <span className="text-emerald-700 ml-2">{transferProduct}</span>}
                  </div>
                  {step === 5 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setTransferProduct('SLES 70% Liquid Surfactant (200 Kg Drum)');
                          advanceStep({
                            gu: 'પ્રોડક્ટ પસંદ થયું! હવે જથ્થો (20 Drums) દાખલ કરો.',
                            hi: 'प्रोडक्ट चुना गया! अब मात्रा (20 Drums) दर्ज करें।',
                            en: 'Product selected! Now enter quantity (20 Drums).',
                          });
                        }}
                        className={`min-h-[54px] p-3 rounded-xl border-2 border-slate-300 bg-white text-left font-bold text-sm text-slate-900 hover:border-emerald-600 ${highlightClass(
                          true
                        )}`}
                      >
                        [RM-SLES-200] SLES 70% Liquid Surfactant (200 Kg Drum)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerWrong(
                            {
                              gu: 'આ બોટલ છે. તમારે SLES 70% Liquid Drum પસંદ કરવાના છે.',
                              hi: 'यह बोतल है। आपको SLES 70% Liquid Drum चुनना है।',
                              en: 'That is a bottle carton. Select SLES 70% Liquid Surfactant Drum.',
                            },
                            'Selected wrong product in Internal Transfer'
                          )
                        }
                        className="min-h-[54px] p-3 rounded-xl border border-slate-200 bg-slate-50 text-left font-semibold text-sm text-slate-700"
                      >
                        [PM-BTL-1L] HDPE 1L Bottle (Carton)
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Step 6: Enter Quantity */}
              {step >= 6 && (
                <div className="space-y-2">
                  <div className="text-sm font-bold text-slate-800">
                    Quantity:{' '}
                    {transferQty !== null && (
                      <span className="font-mono text-emerald-700 ml-2">{transferQty} Drums</span>
                    )}
                  </div>
                  {step === 6 && (
                    <div className="flex flex-wrap gap-2.5">
                      {[10, 20, 30].map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => {
                            if (q === 20) {
                              setTransferQty(20);
                              advanceStep({
                                gu: '20 Drums સેટ થઈ ગયા! હવે બધી વિગત તપાસીને Confirm Review દબાવો.',
                                hi: '20 Drums सेट हो गए! अब सभी जानकारी जांचकर Confirm Review दबाएं।',
                                en: 'Quantity set to 20 Drums! Review the summary below.',
                              });
                            } else {
                              triggerWrong(
                                {
                                  gu: `આ બેચમાં ૨૦ ડ્રમ છે, ${q} નહીં.`,
                                  hi: `इस बैच में 20 ड्रम हैं, ${q} नहीं।`,
                                  en: `This batch has 20 Drums, not ${q}.`,
                                },
                                `Wrong transfer quantity ${q}`
                              );
                            }
                          }}
                          className={`min-h-[48px] px-5 py-2 rounded-xl border-2 font-mono font-bold ${
                            q === 20
                              ? `border-slate-900 bg-white text-slate-900 ${highlightClass(true)}`
                              : 'border-slate-300 bg-white text-slate-700'
                          }`}
                        >
                          {q} Drums
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 7 & 8: Review & Simulate Validate */}
              {step >= 7 && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="font-bold text-slate-900 text-sm">Transfer Review Summary</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <div>
                      From: <strong className="font-mono">{transferSource}</strong>
                    </div>
                    <div>
                      To: <strong className="font-mono">{transferDest}</strong>
                    </div>
                    <div>
                      Product: <strong>{transferProduct}</strong>
                    </div>
                    <div>
                      Quantity: <strong className="font-mono">{transferQty} Drums</strong>
                    </div>
                  </div>

                  {step === 7 && (
                    <button
                      type="button"
                      onClick={() =>
                        advanceStep({
                          gu: 'રિવ્યૂ પૂર્ણ! હવે Simulate Validate Transfer દબાવો.',
                          hi: 'रिव्यू पूरा! अब Simulate Validate Transfer दबाएं।',
                          en: 'Review confirmed! Now click Simulate Validate Transfer.',
                        })
                      }
                      className={`min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm ${highlightClass(
                        true
                      )}`}
                    >
                      Confirm Review
                    </button>
                  )}

                  {step === 8 && !completed && (
                    <button
                      type="button"
                      onClick={() => advanceStep()}
                      className={`min-h-[48px] px-5 py-2.5 rounded-xl bg-[#714B67] hover:bg-[#5E3D56] text-white font-bold text-sm ${highlightClass(
                        true
                      )}`}
                    >
                      Simulate Validate Transfer
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* EXERCISE 3: PRODUCTION MATERIAL ISSUE (Steps 2 to 6) */}
          {exercise === 'material_issue' && step === 2 && (
            <div className="space-y-3">
              <div className="font-bold text-slate-900">
                {odooConfig.operationsMenuLabel} / {odooConfig.deliveryIssueLabel}
              </div>
              <button
                type="button"
                onClick={() =>
                  advanceStep({
                    gu: 'રિક્વેસ્ટ ખૂલી ગઈ! હવે સ્લિપ મુજબ સાચું પ્રોડક્ટ પસંદ કરો.',
                    hi: 'रिक्वेस्ट खुल गई! अब पर्ची के अनुसार सही प्रोडक्ट चुनें।',
                    en: 'Request opened! Now verify and pick the requested chemical.',
                  })
                }
                className={`w-full bg-white border-2 border-slate-300 hover:border-[#714B67] rounded-xl p-4 text-left flex flex-wrap items-center justify-between gap-3 ${highlightClass(
                  true
                )}`}
              >
                <div>
                  <div className="font-mono font-bold text-[#714B67] text-base">WH/PROD/00188</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    To: {odooConfig.productionLocation} · Mixing Batch #44
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Request: Citric Acid Solution 50% · 150 Kg
                  </div>
                </div>
                <span className="font-bold text-sm text-emerald-700">Ready →</span>
              </button>
            </div>
          )}

          {exercise === 'material_issue' && step >= 3 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div>
                  <div className="font-mono text-lg font-extrabold text-slate-900">WH/PROD/00188</div>
                  <div className="text-xs text-slate-600">
                    Destination: {odooConfig.productionLocation} · Request Slip: Citric Acid Solution 50% (150 Kg)
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#714B67]">
                  {completed ? 'Confirmed (Practice)' : 'Picking In Progress'}
                </span>
              </div>

              {/* Step 3: Pick Right Chemical */}
              {step === 3 && (
                <div className="space-y-2.5">
                  <div className="font-bold text-sm text-slate-900">
                    Select Exact Requested Chemical (Read Label Carefully):
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        advanceStep({
                          gu: 'સાચું પ્રોડક્ટ! હવે લીલા QC Approved વાળો જૂનો બેચ (FIFO) પસંદ કરો.',
                          hi: 'सही प्रोडक्ट! अब हरा QC Approved पुराना बैच (FIFO) चुनें।',
                          en: 'Right product! Next, choose the oldest QC Approved batch.',
                        })
                      }
                      className={`min-h-[60px] p-4 rounded-xl border-2 border-slate-300 hover:border-emerald-600 text-left ${highlightClass(
                        true
                      )}`}
                    >
                      <div className="font-bold text-slate-900">Citric Acid Solution 50%</div>
                      <div className="text-xs text-slate-600 font-mono">Code: RM-CITR-50 · Unit: Kg</div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerWrong(
                          {
                            gu: 'ખતરનાક ભૂલ! આ Caustic Soda છે, Citric Acid નહીં. હંમેશા લેબલ વાંચીને જ માલ આપો!',
                            hi: 'खतरनाक गलती! यह Caustic Soda है, Citric Acid नहीं। हमेशा लेबल पढ़कर ही माल दें!',
                            en: 'Dangerous mistake! That is Caustic Soda, not Citric Acid. Always read the label!',
                          },
                          'Picked Caustic Soda instead of Citric Acid'
                        )
                      }
                      className="min-h-[60px] p-4 rounded-xl border border-slate-200 bg-slate-50 hover:border-red-500 text-left"
                    >
                      <div className="font-bold text-slate-900">Caustic Soda Lye 48%</div>
                      <div className="text-xs text-slate-600 font-mono">Code: RM-CAUS-50 · Unit: Kg</div>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Verify Lot & QC Status */}
              {step === 4 && (
                <div className="space-y-2.5">
                  <div className="font-bold text-sm text-slate-900">
                    Select Batch / Lot Number (FIFO &amp; QC Check):
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        advanceStep({
                          gu: 'બરાબર! LOT-RM-2409 પાસ થયેલો અને જૂનો બેચ છે. હવે જથ્થો અને યુનિટ (150 Kg) ચકાસો.',
                          hi: 'बिल्कुल सही! LOT-RM-2409 पास और पुराना बैच है। अब मात्रा और यूनिट (150 Kg) जांचें।',
                          en: 'Correct! LOT-RM-2409 is QC Approved and oldest (FIFO). Now confirm quantity.',
                        })
                      }
                      className={`min-h-[64px] p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-left ${highlightClass(
                        true
                      )}`}
                    >
                      <div className="font-mono font-bold text-emerald-950">LOT-RM-2409</div>
                      <div className="text-xs font-bold text-emerald-800 mt-0.5">
                        QC APPROVED (Green Tag) · Received 10 Nov (Older - FIFO)
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerWrong(
                          {
                            gu: 'રોકાઓ! LOT-RM-2615 પર પીળું QC Pending ટેગ છે. QC પાસ થયા વગર માલ આપી શકાય નહીં!',
                            hi: 'रुकिए! LOT-RM-2615 पर पीला QC Pending टैग है। QC पास हुए बिना माल नहीं दे सकते!',
                            en: 'Stop! LOT-RM-2615 is QC Pending (Yellow). Unapproved stock can NEVER be issued!',
                          },
                          'Attempted to issue QC Pending lot'
                        )
                      }
                      className="min-h-[64px] p-4 rounded-xl border-2 border-amber-400 bg-amber-50 text-left"
                    >
                      <div className="font-mono font-bold text-amber-950">LOT-RM-2615</div>
                      <div className="text-xs font-bold text-amber-800 mt-0.5">
                        QC PENDING (Yellow Tag) · Arrived Today
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5: Verify Qty & Unit */}
              {step === 5 && (
                <div className="space-y-2.5">
                  <div className="font-bold text-sm text-slate-900">
                    Confirm Quantity &amp; Unit of Measure (Requested: 150 Kg):
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: '150 Kg', ok: true },
                      { label: '150 Liters', ok: false },
                      { label: '50 Kg', ok: false },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          if (opt.ok) {
                            advanceStep({
                              gu: '150 Kg કન્ફર્મ! હવે અધિકૃત ઓપરેટરને ઇશ્યૂ કન્ફર્મ કરો.',
                              hi: '150 Kg कन्फर्म! अब अधिकृत ऑपरेटर को इश्यू कन्फर्म करें।',
                              en: '150 Kg verified! Now confirm issue to the authorized operator.',
                            });
                          } else {
                            triggerWrong(
                              {
                                gu: `ખોટું (${opt.label})! Kg અને Liters અલગ હોય છે. સ્લિપ મુજબ "150 Kg" પસંદ કરો.`,
                                hi: `गलत (${opt.label})! Kg और Liters अलग होते हैं। पर्ची के अनुसार "150 Kg" चुनें।`,
                                en: `Wrong (${opt.label}). Always match exact unit & quantity: 150 Kg.`,
                              },
                              `Wrong issue qty/unit: ${opt.label}`
                            );
                          }
                        }}
                        className={`min-h-[50px] px-5 py-2.5 rounded-xl border-2 font-mono font-bold ${
                          opt.ok
                            ? `border-slate-900 bg-white text-slate-900 ${highlightClass(true)}`
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Confirm to Authorized Operator */}
              {step >= 6 && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="text-sm text-slate-800 space-y-1">
                    <div>Product: <strong>Citric Acid Solution 50%</strong></div>
                    <div>Batch/Lot: <strong className="font-mono text-emerald-700">LOT-RM-2409 (QC Approved)</strong></div>
                    <div>Quantity: <strong className="font-mono">150 Kg</strong></div>
                  </div>
                  {!completed && (
                    <button
                      type="button"
                      onClick={() => advanceStep()}
                      className={`min-h-[50px] px-6 py-2.5 rounded-xl bg-[#714B67] hover:bg-[#5E3D56] text-white font-bold text-sm ${highlightClass(
                        true
                      )}`}
                    >
                      Confirm Physical Issue (Send for Authorized Validation)
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* EXERCISE 4: RETURN & STOCK MISMATCH (Steps 1 to 4) */}
          {exercise === 'return_stock' && step >= 1 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
              <div className="font-bold text-slate-900 text-base border-b border-slate-200 pb-3">
                {odooConfig.returnsLabel} — Practice Desk
              </div>

              {step === 1 && (
                <div className="space-y-3">
                  <div className="text-sm font-bold text-slate-900">
                    Returned from Production: 3 Intact Cartons of HDPE 1L Bottles. Choose Return Location:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        advanceStep({
                          gu: 'સરસ! ૩ સારા બોક્સ WH/Return-Hold માં મુકાયા. હવે ૨ ભીના/ખરાબ બોક્સ અલગ કરો.',
                          hi: 'बढ़िया! 3 अच्छे बॉक्स WH/Return-Hold में रखे गए। अब 2 गीले/खराब बॉक्स अलग करें।',
                          en: 'Good! 3 intact cartons routed to WH/Return-Hold. Next segregate the 2 damaged ones.',
                        })
                      }
                      className={`min-h-[54px] p-3.5 rounded-xl border-2 border-slate-300 hover:border-emerald-600 text-left font-mono font-bold text-sm ${highlightClass(
                        true
                      )}`}
                    >
                      {odooConfig.returnHoldLocation} (Good Return Inspection)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerWrong(
                          {
                            gu: 'આ સારા બોક્સ છે, તેને Rejected માં ન મોકલાય. WH/Return-Hold પસંદ કરો.',
                            hi: 'ये अच्छे बॉक्स हैं, इन्हें Rejected में न भेजें। WH/Return-Hold चुनें।',
                            en: 'These 3 cartons are intact—route them to WH/Return-Hold.',
                          },
                          'Routed good returns to rejected zone'
                        )
                      }
                      className="min-h-[54px] p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-left font-mono text-sm text-slate-700"
                    >
                      {odooConfig.rejectedScrapLocation}
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <div className="text-sm font-bold text-slate-900">
                    Now handle the 2 Wet &amp; Crushed Cartons. Where do they go?
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        triggerWrong(
                          {
                            gu: 'ખોટું! ભીના અને ફાટેલા બોક્સ ક્યારેય મેઈન સ્ટોકમાં ન ભેળવાય.',
                            hi: 'गलत! गीले और फटे बॉक्स कभी मेन स्टॉक में नहीं मिलाते।',
                            en: 'Wrong! Never mix wet/crushed cartons into main PM stock.',
                          },
                          'Tried to put damaged cartons into PM stock'
                        )
                      }
                      className="min-h-[54px] p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-left font-mono text-sm text-slate-700"
                    >
                      {odooConfig.pmStockLocation} (Main PM Stock)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        advanceStep({
                          gu: 'બિલકુલ સાચું! ખરાબ માલ હંમેશા WH/Rejected-Zone માં અલગ રહે. હવે સ્ટોક ગણતરી તપાસો.',
                          hi: 'बिल्कुल सही! खराब माल हमेशा WH/Rejected-Zone में अलग रहता है। अब स्टॉक गिनती जांचें।',
                          en: 'Correct! Damaged items go to WH/Rejected-Zone. Now check the stock count.',
                        })
                      }
                      className={`min-h-[54px] p-3.5 rounded-xl border-2 border-red-400 bg-red-50 text-left font-mono font-bold text-sm text-red-950 ${highlightClass(
                        true
                      )}`}
                    >
                      {odooConfig.rejectedScrapLocation} (Red Damaged/Rejected Zone)
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-1">
                    <div className="font-bold text-slate-900">Physical Stock Count Check: 28mm Flip-Top Caps</div>
                    <div className="font-mono tabular-nums">Odoo System Quantity: 50 Boxes</div>
                    <div className="font-mono tabular-nums font-bold text-amber-800">
                      Physical Rack Count: 46 Boxes
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        advanceStep({
                          gu: 'તમે તફાવત (-4 Boxes) સાચો ઓળખ્યો! હવે છેલ્લું પગલું પસંદ કરો.',
                          hi: 'आपने अंतर (-4 Boxes) सही पहचाना! अब आखिरी कदम चुनें।',
                          en: 'Mismatch (-4 Boxes) identified! Now pick the proper authorization action.',
                        })
                      }
                      className={`min-h-[48px] px-5 py-2.5 rounded-xl border-2 border-amber-500 bg-amber-50 font-bold text-sm text-amber-950 ${highlightClass(
                        true
                      )}`}
                    >
                      Mismatch: -4 Boxes (Recounted)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerWrong(
                          {
                            gu: 'ખોટું! ૫૦ અને ૪૬ સરખા નથી — ૪ બોક્સનો તફાવત (Mismatch) છે.',
                            hi: 'गलत! 50 और 46 बराबर नहीं हैं — 4 बॉक्स का अंतर (Mismatch) है।',
                            en: 'Incorrect! 50 and 46 do not match—there is a -4 Box mismatch.',
                          },
                          'Missed stock discrepancy'
                        )
                      }
                      className="min-h-[48px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white font-semibold text-sm text-slate-700"
                    >
                      Stock Matches (No Issue)
                    </button>
                  </div>
                </div>
              )}

              {step >= 4 && (
                <div className="space-y-3">
                  <div className="text-sm font-bold text-slate-900">
                    Discrepancy Confirmed (-4 Boxes). What action should a warehouse employee take in Odoo?
                  </div>
                  {!completed && (
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => advanceStep()}
                        className={`min-h-[50px] px-5 py-2.5 rounded-xl bg-[#714B67] hover:bg-[#5E3D56] text-white font-bold text-sm ${highlightClass(
                          true
                        )}`}
                      >
                        Report Discrepancy to Supervisor
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerWrong(
                            {
                              gu: 'પરવાનગી નથી! કોઈ પણ કર્મચારી અધિકાર વગર Odoo માં જાતે સ્ટોક એડજસ્ટ કરી શકે નહીં. સુપરવાઇઝરને રિપોર્ટ કરો.',
                              hi: 'अनुमति नहीं है! कोई भी कर्मचारी बिना अधिकार के Odoo में खुद स्टॉक एडजस्ट नहीं कर सकता। सुपरवाइज़र को रिपोर्ट करें।',
                              en: 'Restricted! Warehouse staff cannot self-adjust inventory without authorization. Report to Supervisor.',
                            },
                            'Attempted unauthorized Inventory Adjustment'
                          )
                        }
                        className="min-h-[50px] px-5 py-2.5 rounded-xl border border-red-300 bg-red-50 text-red-900 font-bold text-sm inline-flex items-center gap-2"
                      >
                        <Lock className="h-4 w-4" />
                        <span>Apply Inventory Adjustment Myself</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* COMPLETED SUMMARY ACTION FOOTER */}
          {completed && (
            <div className="mt-5 p-5 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-emerald-800">
                  Odoo Practice Score Recorded
                </div>
                <div className="text-2xl font-mono font-extrabold text-emerald-950 tabular-nums mt-0.5">
                  {finalScore} / 30 Marks
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => resetExercise(exercise)}
                  className="min-h-[48px] px-4 py-2 rounded-xl border border-emerald-700 bg-white text-emerald-900 font-bold text-sm"
                >
                  Practice Again
                </button>
                {onContinueNext && (
                  <button
                    type="button"
                    onClick={onContinueNext}
                    className="min-h-[48px] px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm inline-flex items-center gap-2"
                  >
                    <span>{t(UI_STRINGS.stageQuiz, language)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Config Footer Reference */}
      <div className="text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-1.5">
          <Boxes className="h-3.5 w-3.5" />
          <span>Configurable Odoo Sandbox — isolated from live inventory</span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono">
          <Settings className="h-3.5 w-3.5" />
          <span>{odooConfig.qcQuarantineLocation} → {odooConfig.rmStockLocation}</span>
        </span>
      </div>
    </div>
  );
}
