import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lock,
  Scale,
  FileCheck2,
  AlertTriangle,
  PackageCheck,
  Boxes,
  ShieldAlert,
  ClipboardList,
  Layers,
  Tag,
} from 'lucide-react';
import { Language, StepVisualKey } from '../types/warehouse';

interface StepVisualDiagramProps {
  visualKey: StepVisualKey;
  lang: Language;
}

export function StepVisualDiagram({ visualKey, lang }: StepVisualDiagramProps) {
  const L = (gu: string, hi: string, en: string) =>
    lang === 'gu' ? gu : lang === 'hi' ? hi : en;

  switch (visualKey) {
    case 'inward-identify':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('માલ ઓળખ ચાર્ટ', 'माल पहचान चार्ट', 'Visual Material Guide')}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-sky-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                RM
              </div>
              <div className="text-xs">
                <div className="font-extrabold text-slate-900">
                  {L('કાચો માલ (RM)', 'कच्चा माल (RM)', 'Raw Material')}
                </div>
                <div className="text-slate-600">{L('કેમિકલ ડ્રમ / કેરબા', 'केमिकल ड्रम / कैरबॉय', 'Liquid Drums')}</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                PM
              </div>
              <div className="text-xs">
                <div className="font-extrabold text-slate-900">
                  {L('પેકિંગ માલ (PM)', 'पैकिंग माल (PM)', 'Packing Material')}
                </div>
                <div className="text-slate-600">{L('બોટલ / કેપ / બોક્સ', 'बोतल / कैप / बॉक्स', 'Bottles & Caps')}</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'inward-challan':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('ચલણ અને માલ સરખામણી', 'चालान और माल मिलान', 'Document Match Check')}
          </div>
          <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl p-3">
            <div className="text-center flex-1">
              <FileCheck2 className="h-6 w-6 text-slate-800 mx-auto" />
              <div className="text-xs font-bold text-slate-900 mt-1">Challan + PO</div>
              <div className="text-[11px] text-slate-500">PO00189 · 20 Drums</div>
            </div>
            <div className="font-mono font-extrabold text-emerald-700 text-lg px-2">=</div>
            <div className="text-center flex-1">
              <Boxes className="h-6 w-6 text-sky-700 mx-auto" />
              <div className="text-xs font-bold text-slate-900 mt-1">
                {L('ગાડીમાં આવેલ માલ', 'गाड़ी में आया माल', 'Truck Goods')}
              </div>
              <div className="text-[11px] text-slate-500">SLES 70% · 20 Drums</div>
            </div>
          </div>
        </div>
      );

    case 'inward-count':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('ગણતરી અને વજન તપાસ', 'गिनती और वजन जांच', 'Count & Weigh Rule')}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5">
              <ClipboardList className="h-6 w-6 text-orange-600 shrink-0" />
              <div className="text-xs">
                <div className="font-extrabold text-slate-900">1, 2, 3 ... 20</div>
                <div className="text-slate-600">{L('એક-એક ગણો', 'एक-एक गिनें', 'Count every unit')}</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5">
              <Scale className="h-6 w-6 text-emerald-700 shrink-0" />
              <div className="text-xs">
                <div className="font-extrabold text-slate-900 font-mono">184.6 Kg</div>
                <div className="text-slate-600">{L('વજનકાંટા પર તપાસો', 'तराजू पर जांचें', 'Check drum weight')}</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'inward-damage':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('ખરાબ માલ અલગ કરવાની રીત', 'खराब माल अलग करने का तरीका', 'Damage Segregation')}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs">
              <div className="font-extrabold text-amber-900 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-amber-700 shrink-0" />
                <span>{L('૧૯ સારા ડ્રમ', '19 अच्छे ड्रम', '19 Good Drums')}</span>
              </div>
              <div className="text-amber-800 mt-0.5 font-mono">→ QC-Quarantine</div>
            </div>
            <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs">
              <div className="font-extrabold text-red-900 flex items-center gap-1">
                <AlertTriangle className="h-4 w-4 text-red-700 shrink-0" />
                <span>{L('૧ લીક ડ્રમ', '1 लीक ड्रम', '1 Leaking Drum')}</span>
              </div>
              <div className="text-red-800 mt-0.5 font-mono">→ Red Damaged Zone</div>
            </div>
          </div>
        </div>
      );

    case 'inward-quarantine':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('માલ મૂકવાનો સાચો રસ્તો', 'माल रखने का सही रास्ता', 'Quarantine Flow')}
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex-1 p-2.5 rounded-xl bg-white border border-slate-300 text-center font-bold text-slate-800">
              {L('ટ્રક અનલોડ', 'ट्रक अनलोड', 'Truck Unload')}
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
            <div className="flex-1 p-2.5 rounded-xl bg-amber-100 border-2 border-amber-500 text-center font-extrabold text-amber-950">
              QC Quarantine
            </div>
            <XCircle className="h-5 w-5 text-red-600 shrink-0" />
            <div className="flex-1 p-2.5 rounded-xl bg-slate-100 border border-dashed border-slate-400 text-center font-semibold text-slate-400">
              Main Rack
            </div>
          </div>
        </div>
      );

    case 'inward-handover':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('Odoo અને QC હેન્ડઓવર', 'Odoo और QC हैंडओवर', 'Receipt & QC Handover')}
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex-1 p-2.5 rounded-xl bg-white border border-slate-200 text-center font-bold">
              1. {L('ગણતરી સ્લિપ', 'गिनती पर्ची', 'Count Slip')}
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
            <div className="flex-1 p-2.5 rounded-xl bg-[#714B67]/10 border border-[#714B67]/30 text-center font-bold text-[#714B67]">
              2. Odoo Validate
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
            <div className="flex-1 p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-center font-bold text-amber-950">
              3. QC Check
            </div>
          </div>
        </div>
      );

    case 'qc-pending':
    case 'qc-approved':
    case 'qc-rejected': {
      const states = [
        {
          id: 'qc-pending',
          color: 'bg-amber-100 border-amber-500 text-amber-950',
          tag: 'QC PENDING',
          sub: L('પીળું — રોકી રાખો', 'पीला — रोक कर रखें', 'Yellow — Hold'),
        },
        {
          id: 'qc-approved',
          color: 'bg-emerald-100 border-emerald-600 text-emerald-950',
          tag: 'QC APPROVED',
          sub: L('લીલું — રેકમાં મૂકો', 'हरा — रैक में रखें', 'Green — Release'),
        },
        {
          id: 'qc-rejected',
          color: 'bg-red-100 border-red-600 text-red-950',
          tag: 'QC REJECTED',
          sub: L('લાલ — અલગ મૂકો', 'लाल — अलग रखें', 'Red — Reject'),
        },
      ];
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('૩ QC ટેગ રંગ ઓળખો', '3 QC टैग रंग पहचानें', '3 QC Status Tags')}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {states.map((s) => {
              const isFocus = s.id === visualKey;
              return (
                <div
                  key={s.id}
                  className={`p-2.5 rounded-xl border-2 text-center transition-all ${s.color} ${
                    isFocus ? 'ring-2 ring-slate-900 scale-[1.02]' : 'opacity-65'
                  }`}
                >
                  <Tag className="h-4 w-4 mx-auto mb-1" />
                  <div className="font-mono font-extrabold text-[11px]">{s.tag}</div>
                  <div className="text-[11px] font-bold mt-0.5">{s.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 'qc-lock':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <div className="p-3 rounded-xl bg-red-50 border border-red-300 flex items-center gap-3">
            <Lock className="h-7 w-7 text-red-700 shrink-0" />
            <div className="text-xs">
              <div className="font-extrabold text-red-950">
                {L(
                  'ફક્ત QC અધિકારી જ માલ પાસ કરી શકે',
                  'केवल QC अधिकारी ही माल पास कर सकते हैं',
                  'Authorized QC Personnel Only'
                )}
              </div>
              <div className="text-red-800 mt-0.5">
                {L(
                  'પીળા ટેગવાળો માલ પ્રોડક્શનમાં વાપરવો સખત મનાઈ છે.',
                  'पीले टैग वाला माल प्रोडक्शन में देना सख्त मना है।',
                  'Unapproved stock is locked from Production Issue.'
                )}
              </div>
            </div>
          </div>
        </div>
      );

    case 'putaway-release':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex-1 p-2.5 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-center">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 mx-auto" />
              <div className="font-extrabold text-emerald-950 mt-1">Green QC Tag</div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-600 shrink-0" />
            <div className="flex-1 p-2.5 rounded-xl bg-sky-50 border border-sky-300 text-center">
              <PackageCheck className="h-5 w-5 text-sky-700 mx-auto" />
              <div className="font-extrabold text-sky-950 mt-1">
                {L('Putaway શરૂ કરો', 'Putaway शुरू करें', 'Start Putaway')}
              </div>
            </div>
          </div>
        </div>
      );

    case 'putaway-location':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('રેક લોકેશન મેળવો', 'रैक लोकेशन मिलाएं', 'Rack Code Matching')}
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-300 font-mono">
              <div className="font-extrabold text-sky-950">RM-Rack-A02</div>
              <div className="text-sky-800 font-sans mt-0.5">
                {L('પ્રવાહી કેમિકલ ડ્રમ', 'लिक्विड केमिकल ड्रम', 'Liquid Chemical Drums')}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-300 font-mono">
              <div className="font-extrabold text-orange-950">PM-Rack-B02</div>
              <div className="text-orange-800 font-sans mt-0.5">
                {L('બોટલ અને ઢાંકણા બોક્સ', 'बोतल और कैप बॉक्स', 'Bottles & Caps Cartons')}
              </div>
            </div>
          </div>
        </div>
      );

    case 'putaway-stack':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('રેકમાં મૂકવાનો નિયમ', 'रैक में रखने का नियम', 'Rack Weight & Safety Guide')}
          </div>
          <div className="border border-slate-300 rounded-xl overflow-hidden text-xs">
            <div className="bg-orange-50 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
              <span className="font-bold text-slate-900">
                ↑ {L('ઉપરનો લેવલ: હલકા બોક્સ (PM)', 'ऊपर का लेवल: हल्के बॉक्स (PM)', 'Upper Level: Light Cartons')}
              </span>
              <Layers className="h-4 w-4 text-orange-600" />
            </div>
            <div className="bg-sky-50 px-3 py-2 flex items-center justify-between">
              <span className="font-bold text-slate-900">
                ↓ {L('નીચેનો લેવલ: ભારે 200L ડ્રમ (RM)', 'नीचे का लेवल: भारी 200L ड्रम (RM)', 'Ground Level: Heavy 200L Drums')}
              </span>
              <span className="font-mono font-bold text-sky-800">FIFO</span>
            </div>
          </div>
        </div>
      );

    case 'putaway-confirm':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex-1 p-2.5 rounded-xl bg-white border border-slate-300 text-center font-bold">
              {L('રેકમાં મૂક્યું (A02)', 'रैक में रखा (A02)', 'Placed on Rack A02')}
            </div>
            <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
            <div className="flex-1 p-2.5 rounded-xl bg-[#714B67]/10 border border-[#714B67]/40 text-center font-extrabold text-[#714B67]">
              {L('Odoo ઓપરેટરને કન્ફર્મ', 'Odoo ऑपरेटर को कन्फर्म', 'Confirm to Operator')}
            </div>
          </div>
        </div>
      );

    case 'issue-request':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300">
            <div className="font-extrabold text-emerald-900 flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              <span>{L('લિખિત રિક્વેસ્ટ સ્લિપ', 'लिखित रिक्वेस्ट पर्ची', 'Official Slip')}</span>
            </div>
            <div className="text-emerald-800 mt-0.5 font-mono">WH/PROD/00188</div>
          </div>
          <div className="p-3 rounded-xl bg-red-50 border border-red-300">
            <div className="font-extrabold text-red-900 flex items-center gap-1">
              <XCircle className="h-4 w-4 text-red-700 shrink-0" />
              <span>{L('મૌખિક માંગણી', 'जुबानी मांग', 'Verbal Request')}</span>
            </div>
            <div className="text-red-800 mt-0.5">{L('માલ ન આપો', 'माल न दें', 'Do NOT issue')}</div>
          </div>
        </div>
      );

    case 'issue-verify':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('૩ વસ્તુ બે વાર તપાસો', '3 चीज़ें दो बार जांचें', '3-Point Label Check')}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-white border border-slate-300">
              <div className="font-extrabold text-slate-900">Citric Acid</div>
              <div className="text-[11px] text-slate-500">{L('સાચું નામ', 'सही नाम', 'Exact Name')}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-300">
              <div className="font-extrabold font-mono text-orange-700">150 Kg</div>
              <div className="text-[11px] text-slate-500">Kg ≠ Liters</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-300">
              <div className="font-extrabold font-mono text-emerald-700">LOT-2409</div>
              <div className="text-[11px] text-slate-500">Batch / Lot</div>
            </div>
          </div>
        </div>
      );

    case 'issue-fifo':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('FIFO: જૂનો બેચ પહેલા આપો', 'FIFO: पुराना बैच पहले दें', 'FIFO Batch Priority')}
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-emerald-50 border-2 border-emerald-500">
              <div className="font-mono font-extrabold text-emerald-950">LOT-2409 (Nov)</div>
              <div className="text-emerald-800 font-bold">
                1. {L('પહેલા આપો (QC Pass)', 'पहले दें (QC Pass)', 'Issue First')}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-300 opacity-75">
              <div className="font-mono font-bold text-slate-700">LOT-2615 (Dec)</div>
              <div className="text-slate-500">2. {L('પછી આપો', 'बाद में दें', 'Use Later')}</div>
            </div>
          </div>
        </div>
      );

    case 'issue-confirm':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
          <div className="flex-1 p-2.5 rounded-xl bg-white border border-slate-300 text-center font-bold">
            {L('ટ્રોલી + લેનારની સહી', 'ट्रॉली + लेने वाले के साइन', 'Trolley + Receiver Sign')}
          </div>
          <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
          <div className="flex-1 p-2.5 rounded-xl bg-[#714B67]/10 border border-[#714B67]/40 text-center font-extrabold text-[#714B67]">
            Odoo Issue Validate
          </div>
        </div>
      );

    case 'return-receive':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-violet-700 shrink-0" />
            <div>
              <div className="font-bold text-slate-900">Return Slip</div>
              <div className="text-slate-600">{L('બેચ નંબર મેળવો', 'बैच नंबर मिलाएं', 'Match batch')}</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
            <Scale className="h-5 w-5 text-violet-700 shrink-0" />
            <div>
              <div className="font-bold text-slate-900">{L('ફરી વજન/ગણતરી', 'दोबारा वजन/गिनती', 'Re-weigh / Count')}</div>
              <div className="text-slate-600">{L('અંદાજ નહીં', 'अंदाजा नहीं', 'Exact returned qty')}</div>
            </div>
          </div>
        </div>
      );

    case 'return-condition':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="font-extrabold text-emerald-900">
              {L('સીલબંધ + સૂકા બોક્સ', 'सीलबंद + सूखे बॉक्स', 'Sealed & Dry')}
            </div>
            <div className="text-emerald-800 mt-0.5">{L('સ્વીકારી શકાય', 'स्वीकार योग्य', 'Acceptable Return')}</div>
          </div>
          <div className="p-3 rounded-xl bg-red-50 border border-red-200">
            <div className="font-extrabold text-red-900">
              {L('ખુલ્લું / ભીનું / ગંદું', 'खुला / गीला / गंदा', 'Open / Wet / Dirty')}
            </div>
            <div className="text-red-800 mt-0.5">{L('અલગ રાખો', 'अलग रखें', 'Segregate Immediately')}</div>
          </div>
        </div>
      );

    case 'return-segregate':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-violet-50 border border-violet-300">
            <div className="font-extrabold text-violet-950">3 Intact Cartons</div>
            <div className="font-mono text-violet-800 mt-0.5">→ WH/Return-Hold</div>
          </div>
          <div className="p-3 rounded-xl bg-red-50 border border-red-300">
            <div className="font-extrabold text-red-950">2 Wet Cartons</div>
            <div className="font-mono text-red-800 mt-0.5">→ WH/Rejected-Zone</div>
          </div>
        </div>
      );

    case 'stock-count':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2 text-xs">
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
            <div>
              <div className="font-extrabold text-slate-900">Aisle 04 · Bay B3</div>
              <div className="text-slate-600">
                {L('આગળ + પાછળની બધી લાઈન ગણો', 'आगे + पीछे की सभी लाइन गिनें', 'Count front & back rows')}
              </div>
            </div>
            <span className="font-mono font-bold text-teal-800">Good Stock Only</span>
          </div>
        </div>
      );

    case 'stock-mismatch':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2 text-xs">
          <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wide">
            {L('સ્ટોક તફાવત ઉદાહરણ', 'स्टॉक अंतर उदाहरण', 'Stock Mismatch Example')}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500">Odoo</div>
              <div className="font-mono font-extrabold text-lg text-slate-900">40</div>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200">
              <div className="text-slate-500">{L('ગણતરી', 'गिनती', 'Physical')}</div>
              <div className="font-mono font-extrabold text-lg text-amber-700">38</div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-100 border border-amber-400">
              <div className="text-amber-900 font-bold">Mismatch</div>
              <div className="font-mono font-extrabold text-lg text-red-700">-2</div>
            </div>
          </div>
        </div>
      );

    case 'stock-report':
      return (
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 flex items-center gap-3 text-xs">
            <ShieldAlert className="h-6 w-6 text-amber-800 shrink-0" />
            <div>
              <div className="font-extrabold text-amber-950">
                {L(
                  'તફાવત સુપરવાઇઝરને રિપોર્ટ કરો',
                  'अंतर सुपरवाइज़र को रिपोर्ट करें',
                  'Report Honest Count to Supervisor'
                )}
              </div>
              <div className="text-amber-900 mt-0.5">
                {L(
                  'કર્મચારી જાતે Odoo સ્ટોક બદલી શકે નહીં.',
                  'कर्मचारी खुद Odoo स्टॉक नहीं बदल सकते।',
                  'Only authorized supervisors apply Inventory Adjustments.'
                )}
              </div>
            </div>
          </div>
        </div>
      );
  }
}
