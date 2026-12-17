import { TrainingModule } from '../types/warehouse';

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'inward',
    order: 1,
    code: 'INWARD',
    shortTitle: {
      gu: 'INWARD – માલ આવવો',
      hi: 'INWARD – माल आना',
      en: 'INWARD – Material Receiving',
    },
    title: {
      gu: 'માલ આવવાની પ્રક્રિયા (Material Inward)',
      hi: 'माल आने की प्रक्रिया (Material Inward)',
      en: 'Material Inward Process',
    },
    subtitle: {
      gu: 'ટ્રકમાંથી માલ ઉતારવો, ચલણ તપાસવું, ગણતરી કરવી અને QC માટે અલગ મૂકવો',
      hi: 'ट्रक से माल उतारना, चालान जांचना, गिनती करना और QC के लिए अलग रखना',
      en: 'Unload trucks, match delivery documents, count stock, separate damaged items & hand over to QC',
    },
    imageUrl: '/src/assets/images/warehouse_inward_1797384307708.jpg',
    accentHex: '#EA580C',
    durationMins: 12,
    odooExerciseId: 'receipt',
    keyRule: {
      gu: 'નવો આવેલો માલ ક્યારેય સીધો મેઈન સ્ટોકમાં ન મૂકો. પહેલા ગણતરી કરો અને QC એરિયામાં મૂકો.',
      hi: 'नया आया माल कभी सीधे मेन स्टॉक में न रखें। पहले गिनती करें और QC एरिया में रखें।',
      en: 'Never mix newly received material into main stock. Count it first and place it in the QC Quarantine zone.',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          gu: 'આવનાર માલ ઓળખો',
          hi: 'आने वाले माल की पहचान करें',
          en: '1. Identify Incoming Material',
        },
        explanation: {
          gu: 'ગાડી આવે ત્યારે સૌથી પહેલા જુઓ કે કયો માલ આવ્યો છે — કાચો માલ (RM જેમ કે કેમિકલ ડ્રમ) કે પેકિંગ માલ (PM જેમ કે બોટલ, ઢાંકણા, બોક્સ). ડ્રમ કે બોક્સ પરનું લેબલ વાંચો.',
          hi: 'गाड़ी आने पर सबसे पहले देखें कि कौन सा माल आया है — कच्चा माल (RM जैसे केमिकल ड्रम) या पैकिंग माल (PM जैसे बोतल, ढक्कन, बॉक्स)। ड्रम या बॉक्स का लेबल ध्यान से देखें।',
          en: 'When a delivery truck arrives, identify whether the items are Raw Material (RM drums/carboys) or Packaging Material (PM bottles/caps/cartons) by checking the supplier label.',
        },
        doAction: {
          gu: 'દરેક ડ્રમ અને બોક્સ પરનું નામ અને બેચ નંબર લેબલ તપાસો.',
          hi: 'हर ड्रम और बॉक्स पर लिखा नाम और बैच नंबर लेबल जांचें।',
          en: 'Check product name and batch label on every drum and carton.',
        },
        dontAction: {
          gu: 'લેબલ વગરનો અથવા અજાણ્યો માલ પૂછ્યા વગર ઉતારશો નહીં.',
          hi: 'बिना लेबल वाला या अनजान माल बिना पूछे न उतारें।',
          en: 'Do not unload unlabeled or unknown material without informing the store supervisor.',
        },
        odooNote: {
          gu: 'Odoo માં આવનાર માલ માટે Purchase Order (PO) મુજબ Receipt બનેલી હોય છે.',
          hi: 'Odoo में आने वाले माल के लिए Purchase Order (PO) के अनुसार Receipt बनी होती है।',
          en: 'In Odoo, incoming goods have a Receipt document linked to the Purchase Order.',
        },
        imageUrl: '/src/assets/images/warehouse_inward_1797384307708.jpg',
        visualKey: 'inward-identify',
      },
      {
        stepNumber: 2,
        title: {
          gu: 'સપ્લાયર અને બિલ/ચલણ તપાસો',
          hi: 'सप्लायर और चालान/बिल की जांच करें',
          en: '2. Check Supplier & Documents',
        },
        explanation: {
          gu: 'ડ્રાઈવર પાસેથી ડિલિવરી ચલણ (Challan) અને બિલ લો. ચલણમાં સપ્લાયરનું નામ, માલનું નામ અને PO નંબર આપણા ઓર્ડર સાથે મેળવો.',
          hi: 'ड्राइवर से डिलीवरी चालान और बिल लें। चालान में सप्लायर का नाम, माल का नाम और PO नंबर हमारे ऑर्डर से मिलाएं।',
          en: 'Collect the Delivery Challan and Invoice from the driver. Match supplier name, item name, and PO number against the store receiving list.',
        },
        doAction: {
          gu: 'ચલણ પર લખેલો માલ અને ગાડીમાં આવેલો માલ એકસરખો છે તે ખાતરી કરો.',
          hi: 'चालान पर लिखा माल और गाड़ी में आया माल एक जैसा है, यह पक्का करें।',
          en: 'Verify that physical goods match the supplier challan and PO.',
        },
        dontAction: {
          gu: 'ચલણ તપાસ્યા વગર ડ્રાઈવરના કાગળ પર સહી ન કરો.',
          hi: 'चालान जांचे बिना ड्राइवर के कागज पर साइन न करें।',
          en: 'Never sign the delivery challan before verifying documents and items.',
        },
        odooNote: {
          gu: 'Odoo Receipt માં "Receive From" માં સપ્લાયરનું નામ અને "Source Document" માં PO નંબર દેખાય છે.',
          hi: 'Odoo Receipt में "Receive From" में सप्लायर का नाम और "Source Document" में PO नंबर दिखता है।',
          en: 'Odoo Receipt shows the Supplier in "Receive From" and PO reference in "Source Document".',
        },
        imageUrl: '/src/assets/images/warehouse_inward_1797384307708.jpg',
        visualKey: 'inward-challan',
      },
      {
        stepNumber: 3,
        title: {
          gu: 'માલની સાચી ગણતરી (Physical Quantity) કરો',
          hi: 'माल की सही गिनती (Physical Quantity) करें',
          en: '3. Check Physical Quantity',
        },
        explanation: {
          gu: 'બધા ડ્રમ, કેરબા કે કાર્ટન એક-એક કરીને ગણો. પ્રવાહી કેમિકલ ડ્રમનું વજન (Kg) જરૂર મુજબ વજનકાંટા પર તપાસો. ચલણ કરતાં ઓછો કે વધારે માલ હોય તો તરત નોંધો.',
          hi: 'सभी ड्रम, कैरबॉय या कार्टन एक-एक करके गिनें। लिक्विड केमिकल ड्रम का वजन (Kg) तराजू पर जांचें। चालान से कम या ज्यादा माल हो तो तुरंत लिखें।',
          en: 'Count every drum, jerrycan, or carton physically. Weigh liquid raw material drums where required. Immediately note any shortage or excess.',
        },
        doAction: {
          gu: 'ઉતારેલા દરેક પેલેટની સાચી સંખ્યા ગણીને કાગળ પર લખો.',
          hi: 'उतारे गए हर पैलेट की सही संख्या गिनकर कागज पर लिखें।',
          en: 'Count every pallet carefully and write the actual received quantity.',
        },
        dontAction: {
          gu: 'અંદાજથી અથવા ડ્રાઈવરના કહેવા મુજબ સંખ્યા ન લખો.',
          hi: 'अंदाजे से या ड्राइवर के कहने पर संख्या न लिखें।',
          en: 'Never guess quantities or trust verbal counts without physical counting.',
        },
        odooNote: {
          gu: 'Odoo Receipt માં Demand (મંગાવેલ) અને Done/Quantity (સાચો મળેલો માલ) અલગ કોલમમાં હોય છે.',
          hi: 'Odoo Receipt में Demand (मंगाया गया) और Quantity (असली मिला माल) अलग कॉलम में होते हैं।',
          en: 'In Odoo Receipt, ordered quantity (Demand) is checked against actual received Quantity.',
        },
        imageUrl: '/src/assets/images/inward_weighing_count_1797470597388.jpg',
        visualKey: 'inward-count',
      },
      {
        stepNumber: 4,
        title: {
          gu: 'તૂટેલો કે લીક થતો માલ ઓળખો',
          hi: 'टूटा या लीक होता माल पहचानें',
          en: '4. Identify Damaged Material',
        },
        explanation: {
          gu: 'પ્રવાહી બનાવતી કંપનીમાં ડ્રમનું સીલ તૂટેલું હોય, લીકેજ હોય, કે બોટલના બોક્સ ભીના/દબાયેલા હોય તો તે માલ ખરાબ ગણાય છે. તેને સારા માલથી તરત અલગ મૂકો.',
          hi: 'लिक्विड बनाने वाली कंपनी में अगर ड्रम की सील टूटी हो, लीकेज हो, या बोतल के बॉक्स गीले/दबे हों तो वह माल खराब माना जाता है। उसे अच्छे माल से तुरंत अलग रखें।',
          en: 'Check for broken drum seals, liquid leaks, wet cartons, or crushed bottles. Segregate damaged units immediately and alert the supervisor.',
        },
        doAction: {
          gu: 'લીક થતા ડ્રમ કે ફાટેલા બોક્સને લાલ પટ્ટીવાળા Damaged એરિયામાં અલગ મૂકો.',
          hi: 'लीक होते ड्रम या फटे बॉक्स को लाल पट्टी वाले Damaged एरिया में अलग रखें।',
          en: 'Move leaking drums or torn cartons to the marked Damaged/Hold area and photograph/report them.',
        },
        dontAction: {
          gu: 'લીક થતો ડ્રમ સારા ડ્રમ સાથે ન મૂકો — બીજા માલને પણ નુકસાન થશે.',
          hi: 'लीक होता ड्रम अच्छे ड्रम के साथ न रखें — दूसरे माल को भी नुकसान होगा।',
          en: 'Never stack leaking drums next to clean stock or packaging cartons.',
        },
        odooNote: {
          gu: 'ખરાબ માલની નોંધ સુપરવાઇઝરને આપો જેથી Odoo માં ઓછી/સાચી સંખ્યા અને નોંધ દાખલ થાય.',
          hi: 'खराब माल की जानकारी सुपरवाइज़र को दें ताकि Odoo में सही संख्या और नोट दर्ज हो सके।',
          en: 'Report damaged items to the authorized operator so Odoo reflects only good received stock and damage remarks.',
        },
        imageUrl: '/src/assets/images/inward_damaged_leak_1797470597862.jpg',
        visualKey: 'inward-damage',
      },
      {
        stepNumber: 5,
        title: {
          gu: 'QC માટેનો માલ અલગ મૂકો (Quarantine)',
          hi: 'QC के लिए माल अलग रखें (Quarantine)',
          en: '5. Separate Material Awaiting QC',
        },
        explanation: {
          gu: 'ઉતારેલો બધો નવો માલ પીળી લાઇનવાળા "QC Pending / Quarantine" એરિયામાં પેલેટ પર મૂકો. તેની ઉપર પીળું "QC PENDING" ટેગ લગાવો.',
          hi: 'उतारा गया सारा नया माल पीली लाइन वाले "QC Pending / Quarantine" एरिया में पैलेट पर रखें। उस पर पीला "QC PENDING" टैग लगाएं।',
          en: 'Place all newly received stock on pallets inside the yellow-marked QC Pending / Quarantine zone and attach a yellow QC Pending tag.',
        },
        doAction: {
          gu: 'ડ્રમ અને બોક્સને જમીન પર નહીં પણ પેલેટ પર પીળા QC ઝોનમાં મૂકો.',
          hi: 'ड्रम और बॉक्स को जमीन पर नहीं बल्कि पैलेट पर पीले QC ज़ोन में रखें।',
          en: 'Always place incoming stock on pallets inside the marked QC Quarantine zone.',
        },
        dontAction: {
          gu: 'QC પાસ થયા વગર માલ રેકમાં કે પ્રોડક્શનમાં ન મોકલો.',
          hi: 'QC पास हुए बिना माल रैक में या प्रोडक्शन में न भेजें।',
          en: 'Never shift uninspected inward goods to storage racks or production.',
        },
        odooNote: {
          gu: 'Odoo માં Destination Location "WH/QC-Quarantine" હોય છે, મેઈન સ્ટોક નહીં.',
          hi: 'Odoo में Destination Location "WH/QC-Quarantine" होता है, मेन स्टॉक नहीं।',
          en: 'In Odoo, the receipt destination location must be WH/QC-Quarantine, not Main Stock.',
        },
        imageUrl: '/src/assets/images/warehouse_qc_1797384309260.jpg',
        visualKey: 'inward-quarantine',
      },
      {
        stepNumber: 6,
        title: {
          gu: 'Odoo Receipt અને Validation સમજો અને QC ને સોંપો',
          hi: 'Odoo Receipt और Validation समझें और QC को सौंपें',
          en: '6. Understand Odoo Receipt, Validation & QC Handover',
        },
        explanation: {
          gu: 'તમારી ગણતરી પૂરી થાય એટલે સ્ટોર ઓપરેટરને ચલણ અને ગણતરીની સ્લિપ આપો. અધિકૃત ઓપરેટર Odoo માં Receipt તપાસીને "Validate" કરશે અને QC ટીમને સેમ્પલ તપાસવા માટે જાણ કરશે.',
          hi: 'आपकी गिनती पूरी होने पर स्टोर ऑपरेटर को चालान और गिनती की पर्ची दें। अधिकृत ऑपरेटर Odoo में Receipt जांचकर "Validate" करेंगे और QC टीम को सैंपल जांच के लिए सूचित करेंगे।',
          en: 'Hand the signed count slip and challan to the authorized Odoo operator. They verify the receipt and click Validate in Odoo, then hand the batch over to the QC team for sampling.',
        },
        doAction: {
          gu: 'ગણતરીની સ્લિપ ઓપરેટરને આપીને QC ઇન્સ્પેક્ટરને માલ બતાવો.',
          hi: 'गिनती की पर्ची ऑपरेटर को देकर QC इंस्पेक्टर को माल दिखाएं।',
          en: 'Submit your verified count slip to the Odoo operator and hand over the batch for QC inspection.',
        },
        dontAction: {
          gu: 'અધિકાર વગર જાતે Odoo માં Validate બટન દબાવશો નહીં.',
          hi: 'बिना अधिकार के खुद Odoo में Validate बटन न दबाएं।',
          en: 'Never click Validate in live Odoo without authorization.',
        },
        odooNote: {
          gu: 'Validate થવાથી સ્ટોક QC-Quarantine લોકેશનમાં દેખાય છે અને QC ઇન્સ્પેક્શન શરૂ થાય છે.',
          hi: 'Validate होने से स्टॉक QC-Quarantine लोकेशन में दिखने लगता है और QC जांच शुरू होती है।',
          en: 'Validating a Receipt records the stock inside QC-Quarantine and triggers QC handover.',
        },
        imageUrl: '/src/assets/images/warehouse_inward_1797384307708.jpg',
        visualKey: 'inward-handover',
      },
    ],
    mistakeScenario: {
      title: {
        gu: 'ભૂલ ઓળખો: ઉતાવળમાં માલ ઉતારવો',
        hi: 'गलती पहचानें: जल्दबाजी में माल उतारना',
        en: 'Spot the Mistake: Rushed Unloading',
      },
      situation: {
        gu: 'ટ્રકમાંથી SLES 70% કેમિકલના ૨૦ ડ્રમ આવ્યા. તેમાંથી ૧ ડ્રમનું ઢાંકણું લીક થાય છે અને બિલમાં ૨૦ ડ્રમ લખ્યા છે. એક કર્મચારીએ લીક થતા ડ્રમ સહિત બધા ૨૦ ડ્રમ સીધા મેઈન સ્ટોક રેકમાં મૂકી દીધા.',
        hi: 'ट्रक से SLES 70% केमिकल के 20 ड्रम आए। उनमें से 1 ड्रम का ढक्कन लीक हो रहा है और बिल में 20 ड्रम लिखे हैं। एक कर्मचारी ने लीक होते ड्रम सहित सभी 20 ड्रम सीधे मेन स्टॉक रैक में रख दिए।',
        en: 'A truck delivered 20 drums of SLES 70% Liquid. One drum lid is leaking. A worker skipped counting, put all 20 drums including the leaking one directly into the Main Stock rack.',
      },
      question: {
        gu: 'આ પરિસ્થિતિમાં સાચું કામ શું કરવું જોઈએ?',
        hi: 'इस स्थिति में सही काम क्या करना चाहिए?',
        en: 'What is the RIGHT action in this situation?',
      },
      options: [
        {
          id: 'a',
          label: {
            gu: 'બધા ૨૦ ડ્રમ મેઈન સ્ટોકમાં રાખવા અને પછી જોવું',
            hi: 'सभी 20 ड्रम मेन स्टॉक में रख देना और बाद में देखना',
            en: 'Keep all 20 drums in Main Stock and check later',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખોટું! QC પાસ થયા વગર કોઈ માલ મેઈન સ્ટોકમાં ન જાય, અને લીક થતો ડ્રમ બીજા માલને બગાડશે.',
            hi: 'गलत! QC पास हुए बिना कोई माल मेन स्टॉक में नहीं जाता, और लीक होता ड्रम दूसरे माल को खराब करेगा।',
            en: 'Incorrect! Unapproved goods never go to Main Stock, and a leaking drum contaminates good stock.',
          },
        },
        {
          id: 'b',
          label: {
            gu: '૧૯ સારા ડ્રમ QC Quarantine માં મૂકવા, ૧ લીક ડ્રમ અલગ રાખવો અને સુપરવાઇઝરને તરત જાણ કરવી',
            hi: '19 अच्छे ड्रम QC Quarantine में रखना, 1 लीक ड्रम अलग रखना और सुपरवाइज़र को तुरंत बताना',
            en: 'Place 19 good drums in QC Quarantine, isolate the 1 leaking drum, and report to supervisor immediately',
          },
          isCorrect: true,
          feedback: {
            gu: 'બિલકુલ સાચું! સારો માલ QC એરિયામાં જાય છે, લીક થતો માલ અલગ રખાય છે અને ચલણ પર તેની નોંધ થાય છે.',
            hi: 'बिल्कुल सही! अच्छा माल QC एरिया में जाता है, लीक होता माल अलग रखा जाता है और चालान पर नोट किया जाता है।',
            en: 'Correct! Good stock goes to QC Quarantine, damaged items are isolated, and discrepancies are reported immediately.',
          },
        },
        {
          id: 'c',
          label: {
            gu: 'લીક થતો ડ્રમ તરત પ્રોડક્શનને વાપરવા આપી દેવો',
            hi: 'लीक होता ड्रम तुरंत प्रोडक्शन को इस्तेमाल करने के लिए दे देना',
            en: 'Send the leaking drum immediately to Production to use up',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખોટું! QC ની મંજૂરી વગર અને લીક થયેલો માલ ક્યારેય પ્રોડક્શનને આપી શકાય નહીં.',
            hi: 'गलत! QC की मंजूरी के बिना और लीक हुआ माल कभी प्रोडक्शन को नहीं दिया जा सकता।',
            en: 'Incorrect! Damaged or unapproved material must never be issued to Production.',
          },
        },
      ],
    },
    quiz: [
      {
        id: 'inw-q1',
        question: {
          gu: 'ગાડીમાંથી નવો માલ ઉતાર્યા પછી સૌથી પહેલા ક્યાં મૂકવો જોઈએ?',
          hi: 'गाड़ी से नया माल उतारने के बाद सबसे पहले कहां रखना चाहिए?',
          en: 'Where should newly unloaded material be placed first?',
        },
        options: [
          { id: 'a', text: { gu: 'સીધો પ્રોડક્શન ફ્લોર પર', hi: 'सीधे प्रोडक्शन फ्लोर पर', en: 'Directly on Production floor' } },
          { id: 'b', text: { gu: 'પીળા QC Pending / Quarantine એરિયામાં', hi: 'पीले QC Pending / Quarantine एरिया में', en: 'In the yellow QC Pending / Quarantine zone' } },
          { id: 'c', text: { gu: 'કોઈ પણ ખાલી રેકમાં', hi: 'किसी भी खाली रैक में', en: 'On any empty storage rack' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'બધો નવો માલ પહેલા QC Quarantine એરિયામાં મુકાય છે.',
          hi: 'सारा नया माल पहले QC Quarantine एरिया में रखा जाता है।',
          en: 'All incoming material must be kept in QC Quarantine until QC inspects it.',
        },
      },
      {
        id: 'inw-q2',
        question: {
          gu: 'ચલણમાં ૨૫ બોક્સ લખ્યા છે પણ ગાડીમાંથી ૨૩ બોક્સ નીકળ્યા. તમે શું કરશો?',
          hi: 'चालान में 25 बॉक्स लिखे हैं लेकिन गाड़ी से 23 बॉक्स निकले। आप क्या करेंगे?',
          en: 'The challan says 25 cartons, but only 23 arrived. What should you do?',
        },
        options: [
          { id: 'a', text: { gu: '૨૫ બોક્સ લખીને સહી કરી દઈશ', hi: '25 बॉक्स लिखकर साइन कर दूंगा', en: 'Sign for 25 cartons anyway' } },
          { id: 'b', text: { gu: 'સાચી સંખ્યા ૨૩ નોંધીને સુપરવાઇઝર અને Odoo ઓપરેટરને જાણ કરીશ', hi: 'सही संख्या 23 लिखकर सुपरवाइज़र और Odoo ऑपरेटर को बताऊंगा', en: 'Record actual count (23) and alert supervisor & Odoo operator' } },
          { id: 'c', text: { gu: 'કોઈને કહ્યા વગર ૨૩ બોક્સ મૂકી દઈશ', hi: 'किसी को बताए बिना 23 बॉक्स रख दूंगा', en: 'Put away 23 cartons without telling anyone' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'હંમેશા સાચી ગણતરી (૨૩) નોંધવી અને તરત સુપરવાઇઝરને જાણ કરવી.',
          hi: 'हमेशा असली गिनती (23) लिखें और तुरंत सुपरवाइज़र को बताएं।',
          en: 'Always record the true physical quantity and report shortages immediately.',
        },
      },
      {
        id: 'inw-q3',
        question: {
          gu: 'Odoo માં આવનાર માલની નોંધ કયા મેનુમાં હોય છે?',
          hi: 'Odoo में आने वाले माल की एंट्री किस मेन्यू में होती है?',
          en: 'Which menu in Odoo is used for incoming deliveries?',
        },
        options: [
          { id: 'a', text: { gu: 'Inventory → Operations → Receipts', hi: 'Inventory → Operations → Receipts', en: 'Inventory → Operations → Receipts' } },
          { id: 'b', text: { gu: 'Inventory → Scrap', hi: 'Inventory → Scrap', en: 'Inventory → Scrap' } },
          { id: 'c', text: { gu: 'Sales → Customers', hi: 'Sales → Customers', en: 'Sales → Customers' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'આવનાર માલ Odoo માં Inventory → Operations → Receipts માં હોય છે.',
          hi: 'आने वाला माल Odoo में Inventory → Operations → Receipts में होता है।',
          en: 'Incoming deliveries are recorded under Inventory → Operations → Receipts.',
        },
      },
      {
        id: 'inw-q4',
        question: {
          gu: 'જો કેમિકલ ડ્રમ લીક થતો દેખાય તો શું કરવું?',
          hi: 'अगर केमिकल ड्रम लीक होता दिखे तो क्या करना चाहिए?',
          en: 'What must you do if a liquid chemical drum is leaking during unloading?',
        },
        options: [
          { id: 'a', text: { gu: 'તેને કપડાથી લૂછીને સારા ડ્રમ સાથે મૂકી દેવો', hi: 'उसे कपड़े से पोंछकर अच्छे ड्रम के साथ रख देना', en: 'Wipe it and stack it with good drums' } },
          { id: 'b', text: { gu: 'તેને તરત Damaged એરિયામાં અલગ મૂકવો અને સુપરવાઇઝરને જાણ કરવી', hi: 'उसे तुरंत Damaged एरिया में अलग रखना और सुपरवाइज़र को बताना', en: 'Isolate it in the Damaged area and notify supervisor immediately' } },
          { id: 'c', text: { gu: 'તેને ખાલી કરીને ફેંકી દેવો', hi: 'उसे खाली करके फेंक देना', en: 'Empty it and throw it away' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'લીક થતા ડ્રમને હંમેશા અલગ Damaged એરિયામાં રાખવો અને સુપરવાઇઝરને બતાવવો.',
          hi: 'लीक होते ड्रम को हमेशा अलग Damaged एरिया में रखें और सुपरवाइज़र को दिखाएं।',
          en: 'Always segregate leaking containers into the Damaged zone and notify the supervisor.',
        },
      },
    ],
    practicalChecklistItems: [
      { gu: 'ગાડીમાંથી આવનાર માલનું નામ અને લેબલ સાચી રીતે ઓળખ્યું', hi: 'गाड़ी से आने वाले माल का नाम और लेबल सही से पहचाना', en: 'Correctly identified incoming material and supplier labels' },
      { gu: 'સપ્લાયરનું ચલણ અને PO વિગત માલ સાથે સરખાવી', hi: 'सप्लायर का चालान और PO विवरण माल से मिलाया', en: 'Matched supplier challan and PO details against physical goods' },
      { gu: 'ભૌતિક જથ્થો (Quantity) અને વજન સાચી રીતે ગણ્યા', hi: 'भौतिक मात्रा (Quantity) और वजन सही से गिना', en: 'Accurately counted physical quantity and verified drum condition' },
      { gu: 'નુકસાનગ્રસ્ત/લીક માલને સારા માલથી અલગ રાખ્યો', hi: 'क्षतिग्रस्त/लीक माल को अच्छे माल से अलग रखा', en: 'Separated damaged/leaking units from good stock' },
      { gu: 'નવો માલ પીળા QC Quarantine એરિયામાં પેલેટ પર મૂક્યો', hi: 'नया माल पीले QC Quarantine एरिया में पैलेट पर रखा', en: 'Placed incoming stock on pallets in the QC Quarantine zone' },
      { gu: 'Odoo Receipt પ્રક્રિયા અને QC હેન્ડઓવર સમજાવ્યું', hi: 'Odoo Receipt प्रक्रिया और QC हैंडओवर समझाया', en: 'Demonstrated understanding of Odoo Receipt & QC handover (no unauthorized validation)' },
    ],
  },
  {
    id: 'qc',
    order: 2,
    code: 'QC',
    shortTitle: {
      gu: 'QC – ગુણવત્તા તપાસ',
      hi: 'QC – गुणवत्ता जांच',
      en: 'QC – Quality Inspection',
    },
    title: {
      gu: 'ગુણવત્તા તપાસ પ્રક્રિયા (QC Process)',
      hi: 'गुणवत्ता जांच प्रक्रिया (QC Process)',
      en: 'Quality Control (QC) Process',
    },
    subtitle: {
      gu: 'QC Pending, Approved અને Rejected ટેગ ઓળખવા અને માલને અલગ રાખવો',
      hi: 'QC Pending, Approved और Rejected टैग पहचानना और माल अलग रखना',
      en: 'Understand QC Pending, Approved, Rejected statuses, segregation & strict QC authorization rules',
    },
    imageUrl: '/src/assets/images/warehouse_qc_1797384309260.jpg',
    accentHex: '#CA8A04',
    durationMins: 10,
    odooExerciseId: 'receipt',
    keyRule: {
      gu: 'ફક્ત અધિકૃત QC અધિકારી જ માલને Approved કે Rejected કરી શકે છે. વેરહાઉસ કર્મચારી જાતે QC પાસ ન કરી શકે.',
      hi: 'केवल अधिकृत QC अधिकारी ही माल को Approved या Rejected कर सकते हैं। वेयरहाउस कर्मचारी खुद QC पास नहीं कर सकते।',
      en: 'ONLY authorized QC personnel can Approve or Reject material. Warehouse staff must never approve QC or issue unapproved goods.',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          gu: 'QC Pending (તપાસ બાકી — પીળું ટેગ)',
          hi: 'QC Pending (जांच बाकी — पीला टैग)',
          en: '1. Understand QC Pending (Yellow)',
        },
        explanation: {
          gu: 'જ્યારે નવો માલ આવે અને લેબોરેટરીમાં તપાસ બાકી હોય ત્યારે તેને "QC Pending" કહેવાય છે. આ માલ પર પીળું ટેગ હોય છે અને તેને વાપરવાની મનાઈ છે.',
          hi: 'जब नया माल आए और लैब में जांच बाकी हो तो उसे "QC Pending" कहते हैं। इस माल पर पीला टैग होता है और इसे इस्तेमाल करना मना है।',
          en: 'QC Pending means the material has arrived and is waiting for Quality Control testing. It carries a YELLOW tag and cannot be used.',
        },
        doAction: {
          gu: 'પીળા ટેગવાળા માલને QC Quarantine એરિયામાં જ સુરક્ષિત રાખો.',
          hi: 'पीले टैग वाले माल को QC Quarantine एरिया में ही सुरक्षित रखें।',
          en: 'Keep all Yellow-tagged material strictly inside the QC Quarantine zone.',
        },
        dontAction: {
          gu: 'પીળા ટેગવાળો માલ ક્યારેય પ્રોડક્શનને ન આપો.',
          hi: 'पीले टैग वाला माल कभी प्रोडक्शन को न दें।',
          en: 'Never issue Yellow-tagged (QC Pending) stock to Production.',
        },
        odooNote: {
          gu: 'Odoo માં આ માલ "WH/QC-Quarantine" લોકેશનમાં હોય છે અને Issue માટે ઉપલબ્ધ હોતો નથી.',
          hi: 'Odoo में यह माल "WH/QC-Quarantine" लोकेशन में रहता है और Issue के लिए उपलब्ध नहीं होता।',
          en: 'In Odoo, QC Pending stock stays in WH/QC-Quarantine and is blocked from production issue.',
        },
        imageUrl: '/src/assets/images/qc_three_tags_1797470598946.jpg',
        visualKey: 'qc-pending',
      },
      {
        stepNumber: 2,
        title: {
          gu: 'QC Approved (પાસ થયેલો માલ — લીલું ટેગ)',
          hi: 'QC Approved (पास हुआ माल — हरा टैग)',
          en: '2. Understand QC Approved (Green)',
        },
        explanation: {
          gu: 'QC ઇન્સ્પેક્ટર સેમ્પલ ચેક કરીને રિપોર્ટ ઓકે આપે ત્યારે ડ્રમ/બોક્સ પર લીલું "QC APPROVED" ટેગ લગાવે છે. આ માલ હવે રેકમાં મૂકવા (Putaway) માટે તૈયાર છે.',
          hi: 'QC इंस्पेक्टर सैंपल जांचकर रिपोर्ट ओके देते हैं, तब ड्रम/बॉक्स पर हरा "QC APPROVED" टैग लगता है। अब यह माल रैक में रखने (Putaway) के लिए तैयार है।',
          en: 'Once authorized QC tests and approves the batch, they attach a GREEN "QC APPROVED" label. Only Green-tagged stock can be moved to storage racks.',
        },
        doAction: {
          gu: 'લીલું ટેગ અને QC અધિકારીની સહી/તારીખ ચકાસીને જ Putaway શરૂ કરો.',
          hi: 'हरा टैग और QC अधिकारी के साइन/तारीख देखकर ही Putaway शुरू करें।',
          en: 'Check for the signed Green QC Approved tag before moving material to main racks.',
        },
        dontAction: {
          gu: 'મૌખિક વાત પર વિશ્વાસ કરીને લીલા ટેગ વગર માલ ન ખસેડો.',
          hi: 'केवल जुबानी बात मानकर बिना हरे टैग के माल न हटाएं।',
          en: 'Never rely on verbal approval without a physical Green tag and Odoo status update.',
        },
        odooNote: {
          gu: 'QC અધિકારી Odoo માં સ્ટેટસ Approved અપડેટ કરે પછી જ Internal Transfer દ્વારા Putaway થાય છે.',
          hi: 'QC अधिकारी Odoo में स्टेटस Approved अपडेट करें, तभी Internal Transfer द्वारा Putaway होता है।',
          en: 'Authorized QC updates status in Odoo, releasing stock for Putaway Internal Transfer.',
        },
        imageUrl: '/src/assets/images/warehouse_qc_1797384309260.jpg',
        visualKey: 'qc-approved',
      },
      {
        stepNumber: 3,
        title: {
          gu: 'QC Rejected (નાપાસ માલ — લાલ ટેગ)',
          hi: 'QC Rejected (रिजेक्ट माल — लाल टैग)',
          en: '3. Understand QC Rejected (Red)',
        },
        explanation: {
          gu: 'જો પ્રવાહી કેમિકલની ગુણવત્તા ખરાબ હોય કે બોટલ/કેપ માપ મુજબ ન હોય, તો QC તેના પર લાલ "QC REJECTED" ટેગ લગાવે છે. આ માલ તરત લાલ Rejection એરિયામાં અલગ મૂકવો.',
          hi: 'अगर लिक्विड केमिकल की क्वालिटी खराब हो या बोतल/कैप सही न हों, तो QC उस पर लाल "QC REJECTED" टैग लगाता है। इसे तुरंत लाल Rejection एरिया में अलग रखें।',
          en: 'If material fails lab or packaging tests, QC attaches a RED "QC REJECTED" label. Move it immediately to the locked Red Rejection zone.',
        },
        doAction: {
          gu: 'લાલ ટેગવાળા માલને અલગ Rejection એરિયામાં રાખીને સપ્લાયર રિટર્ન માટે તૈયાર રાખો.',
          hi: 'लाल टैग वाले माल को अलग Rejection एरिया में रखकर सप्लायर रिटर्न के लिए तैयार रखें।',
          en: 'Segregate Red-tagged material in the designated Rejection zone awaiting supplier return.',
        },
        dontAction: {
          gu: 'લાલ ટેગ ક્યારેય કાઢશો નહીં અને Rejected માલ સારા માલ સાથે ન ભેળવો.',
          hi: 'लाल टैग कभी न हटाएं और Rejected माल को अच्छे माल में न मिलाएं।',
          en: 'Never remove a Red tag or mix rejected material with approved inventory.',
        },
        odooNote: {
          gu: 'Odoo માં Rejected માલ "WH/Rejected-Hold" લોકેશનમાં ખસેડવામાં આવે છે જેથી કોઈ ભૂલથી વાપરી ન શકે.',
          hi: 'Odoo में Rejected माल "WH/Rejected-Hold" लोकेशन में भेजा जाता है ताकि कोई गलती से उपयोग न करे।',
          en: 'In Odoo, rejected goods are moved to WH/Rejected-Hold so they cannot be picked.',
        },
        imageUrl: '/src/assets/images/inward_damaged_leak_1797470597862.jpg',
        visualKey: 'qc-rejected',
      },
      {
        stepNumber: 4,
        title: {
          gu: 'અપ્રૂવ થયા વગરનો માલ કેમ ન આપી શકાય?',
          hi: 'बिना अप्रूव हुआ माल क्यों नहीं दिया जा सकता?',
          en: '4. Why Unapproved Material Cannot Be Issued',
        },
        explanation: {
          gu: 'પ્રવાહી ઉત્પાદનમાં એક પણ ખરાબ કેમિકલ કે લીક બોટલ વપરાય તો આખી બેચ બગડી જાય છે, ગ્રાહકને નુકસાન થાય છે અને કંપનીને લાખોનું નુકસાન થાય છે. એટલે QC વગર માલ આપવો સખત મનાઈ છે.',
          hi: 'लिक्विड मैन्युफैक्चरिंग में एक भी खराब केमिकल या लीक बोतल इस्तेमाल हो जाए तो पूरा बैच खराब हो जाता है और कंपनी को बड़ा नुकसान होता है। इसलिए बिना QC माल देना सख्त मना है।',
          en: 'In liquid manufacturing, one untested chemical drum or faulty bottle can ruin an entire production batch and cause safety hazards. Issuing unapproved stock is strictly prohibited.',
        },
        doAction: {
          gu: 'કોઈ ઉતાવળ કરે તો પણ સ્પષ્ટ કહો: "QC પાસ થયા વગર માલ નહીં આપી શકાય."',
          hi: 'कोई जल्दबाजी करे तो भी साफ कहें: "QC पास हुए बिना माल नहीं दिया जा सकता।"',
          en: 'Politely refuse urgent requests for unapproved stock and inform the supervisor.',
        },
        dontAction: {
          gu: 'પ્રોડક્શનની ઉતાવળમાં QC Pending માલ આપશો નહીં.',
          hi: 'प्रोडक्शन की जल्दी में QC Pending माल न दें।',
          en: 'Never bypass QC rules even during urgent production runs.',
        },
        odooNote: {
          gu: 'Odoo માં ફક્ત અધિકૃત QC યુઝર પાસે જ QC પાસ/રિજેક્ટ કરવાની પરમિશન હોય છે.',
          hi: 'Odoo में केवल अधिकृत QC यूज़र के पास ही QC पास/रिजेक्ट करने की अनुमति होती है।',
          en: 'Odoo enforces strict role permissions: only authorized QC users can approve or reject stock.',
        },
        imageUrl: '/src/assets/images/qc_three_tags_1797470598946.jpg',
        visualKey: 'qc-lock',
      },
    ],
    mistakeScenario: {
      title: {
        gu: 'ભૂલ ઓળખો: પ્રોડક્શનની ઉતાવળ',
        hi: 'गलती पहचानें: प्रोडक्शन की जल्दी',
        en: 'Spot the Mistake: Urgent Production Pressure',
      },
      situation: {
        gu: 'પ્રોડક્શન ઓપરેટર સ્ટોરમાં આવીને કહે છે કે "લાઇન બંધ પડી છે, હમણાં જ આવેલા નવા ૧L બોટલના ૧૦ બોક્સ આપી દો, QC રિપોર્ટ સાંજે આવી જશે." બોક્સ પર પીળું QC Pending ટેગ છે.',
        hi: 'प्रोडक्शन ऑपरेटर स्टोर में आकर कहता है कि "लाइन बंद है, अभी आए नए 1L बोतल के 10 बॉक्स दे दो, QC रिपोर्ट शाम को आ जाएगी।" बॉक्स पर पीला QC Pending टैग है।',
        en: 'A production operator rushes in saying "Line is stopped, give me 10 cartons of the newly arrived 1L bottles now, QC report will come tonight." The cartons have Yellow QC Pending tags.',
      },
      question: {
        gu: 'તમારે શું કરવું જોઈએ?',
        hi: 'आपको क्या करना चाहिए?',
        en: 'What must you do?',
      },
      options: [
        {
          id: 'a',
          label: {
            gu: 'લાઇન ચાલુ રાખવા માટે ૧૦ બોક્સ આપી દેવા',
            hi: 'लाइन चालू रखने के लिए 10 बॉक्स दे देना',
            en: 'Give 10 cartons immediately to keep the line running',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખોટું! જો બોટલ ખરાબ નીકળી તો આખો લિક્વિડ બેચ લીક થશે. QC Pending માલ ક્યારેય ન અપાય.',
            hi: 'गलत! अगर बोतल खराब निकली तो पूरा लिक्विड बैच लीक हो जाएगा। QC Pending माल कभी न दें।',
            en: 'Wrong! If bottles are defective, the entire liquid batch will leak. Never issue QC Pending stock.',
          },
        },
        {
          id: 'b',
          label: {
            gu: 'માલ આપવાની ના પાડવી અને સુપરવાઇઝર/QC ને તરત જાણ કરવી',
            hi: 'माल देने से मना करना और सुपरवाइज़र/QC को तुरंत सूचित करना',
            en: 'Refuse issue and immediately escalate to Supervisor & QC team',
          },
          isCorrect: true,
          feedback: {
            gu: 'સાચો નિર્ણય! માત્ર QC Approved (લીલા ટેગ) વાળો માલ જ આપી શકાય. સુપરવાઇઝર QC ટીમ સાથે વાત કરીને ઝડપી તપાસ કરાવશે.',
            hi: 'सही फैसला! केवल QC Approved (हरे टैग) वाला माल ही दिया जा सकता है। सुपरवाइज़र QC टीम से जल्दी जांच करवाएंगे।',
            en: 'Right decision! Only Green-tagged QC Approved stock can be issued. Let Supervisor coordinate priority QC testing.',
          },
        },
      ],
    },
    quiz: [
      {
        id: 'qc-q1',
        question: {
          gu: 'માલને QC Approved કે Rejected કરવાનો અધિકાર કોની પાસે હોય છે?',
          hi: 'माल को QC Approved या Rejected करने का अधिकार किसके पास होता है?',
          en: 'Who is authorized to Approve or Reject material in QC?',
        },
        options: [
          { id: 'a', text: { gu: 'કોઈ પણ વેરહાઉસ હેલ્પર', hi: 'कोई भी वेयरहाउस हेल्पर', en: 'Any warehouse helper' } },
          { id: 'b', text: { gu: 'ફક્ત અધિકૃત QC અધિકારી (Authorized QC Personnel)', hi: 'केवल अधिकृत QC अधिकारी (Authorized QC Personnel)', en: 'Only Authorized QC Personnel' } },
          { id: 'c', text: { gu: 'ટ્રક ડ્રાઈવર', hi: 'ट्रक ड्राइवर', en: 'The delivery truck driver' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'ફક્ત અધિકૃત QC અધિકારી જ માલ પાસ કે રિજેક્ટ કરી શકે છે.',
          hi: 'केवल अधिकृत QC अधिकारी ही माल पास या रिजेक्ट कर सकते हैं।',
          en: 'Only authorized QC personnel may approve or reject material.',
        },
      },
      {
        id: 'qc-q2',
        question: {
          gu: 'પીળા ટેગ (Yellow Tag) નો અર્થ શું થાય છે?',
          hi: 'पीले टैग (Yellow Tag) का क्या मतलब है?',
          en: 'What does a Yellow Tag indicate?',
        },
        options: [
          { id: 'a', text: { gu: 'QC Pending — તપાસ બાકી છે, વાપરવું નહીં', hi: 'QC Pending — जांच बाकी है, इस्तेमाल न करें', en: 'QC Pending — Inspection awaited, do not use' } },
          { id: 'b', text: { gu: 'QC Approved — વાપરવા માટે તૈયાર', hi: 'QC Approved — इस्तेमाल के लिए तैयार', en: 'QC Approved — Ready to use' } },
          { id: 'c', text: { gu: 'QC Rejected — ખરાબ માલ', hi: 'QC Rejected — खराब माल', en: 'QC Rejected — Rejected goods' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'પીળું ટેગ = QC Pending, લીલું ટેગ = Approved, લાલ ટેગ = Rejected.',
          hi: 'पीला टैग = QC Pending, हरा टैग = Approved, लाल टैग = Rejected।',
          en: 'Yellow = QC Pending, Green = QC Approved, Red = QC Rejected.',
        },
      },
      {
        id: 'qc-q3',
        question: {
          gu: 'QC Rejected (લાલ ટેગ) વાળો માલ ક્યાં મૂકવો જોઈએ?',
          hi: 'QC Rejected (लाल टैग) वाला माल कहां रखना चाहिए?',
          en: 'Where should QC Rejected (Red Tag) material be stored?',
        },
        options: [
          { id: 'a', text: { gu: 'સારા માલની બાજુમાં', hi: 'अच्छे माल के बगल में', en: 'Next to good stock' } },
          { id: 'b', text: { gu: 'અલગ માર્ક કરેલા લાલ Rejection એરિયામાં', hi: 'अलग मार्क किए गए लाल Rejection एरिया में', en: 'In the segregated Red Rejection zone' } },
          { id: 'c', text: { gu: 'ગેટની બહાર ખુલ્લામાં', hi: 'गेट के बाहर खुले में', en: 'Outside the warehouse gate' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'Rejected માલ હંમેશા અલગ લાલ Rejection એરિયામાં રાખવો જેથી ભળી ન જાય.',
          hi: 'Rejected माल हमेशा अलग लाल Rejection एरिया में रखें ताकि अच्छे माल में न मिले।',
          en: 'Segregate rejected stock in the Red Rejection zone to prevent mix-ups.',
        },
      },
      {
        id: 'qc-q4',
        question: {
          gu: 'કયા રંગનું ટેગ હોય ત્યારે જ માલ Putaway કરીને રેકમાં મૂકી શકાય?',
          hi: 'किस रंग का टैग होने पर ही माल Putaway करके रैक में रखा जा सकता है?',
          en: 'Which tag color permits Putaway to main storage racks?',
        },
        options: [
          { id: 'a', text: { gu: 'લીલું ટેગ (QC Approved)', hi: 'हरा टैग (QC Approved)', en: 'Green Tag (QC Approved)' } },
          { id: 'b', text: { gu: 'પીળું ટેગ (QC Pending)', hi: 'पीला टैग (QC Pending)', en: 'Yellow Tag (QC Pending)' } },
          { id: 'c', text: { gu: 'લાલ ટેગ (QC Rejected)', hi: 'लाल टैग (QC Rejected)', en: 'Red Tag (QC Rejected)' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'માત્ર QC Approved (લીલા ટેગ) વાળો માલ જ રેકમાં મુકાય છે.',
          hi: 'केवल QC Approved (हरे टैग) वाला माल ही रैक में रखा जाता है।',
          en: 'Only Green-tagged QC Approved goods may be put away into main stock.',
        },
      },
    ],
    practicalChecklistItems: [
      { gu: 'QC Pending (પીળું), Approved (લીલું) અને Rejected (લાલ) ટેગ બરાબર ઓળખ્યા', hi: 'QC Pending (पीला), Approved (हरा) और Rejected (लाल) टैग सही से पहचाने', en: 'Correctly identified Yellow (Pending), Green (Approved) & Red (Rejected) tags' },
      { gu: 'અલગ અલગ QC ઝોન (Quarantine vs Rejection) બતાવ્યા', hi: 'अलग-अलग QC ज़ोन (Quarantine vs Rejection) दिखाए', en: 'Demonstrated correct physical segregation between Quarantine, Approved & Rejected zones' },
      { gu: 'QC અપ્રૂવ વગર માલ કેમ ન આપી શકાય તે સમજાવ્યું', hi: 'बिना QC अप्रूवल माल क्यों नहीं दे सकते, यह समझाया', en: 'Explained why unapproved material must never be issued to production' },
      { gu: 'ફક્ત અધિકૃત QC અધિકારી જ સ્ટેટસ બદલી શકે તે નિયમની સમજ બતાવી', hi: 'केवल अधिकृत QC अधिकारी ही स्टेटस बदल सकते हैं, इस नियम की समझ दिखाई', en: 'Confirmed understanding that only authorized QC personnel update Odoo QC status' },
    ],
  },
  {
    id: 'putaway',
    order: 3,
    code: 'PUTAWAY',
    shortTitle: {
      gu: 'PUTAWAY – માલ મૂકવો',
      hi: 'PUTAWAY – माल रखना',
      en: 'PUTAWAY – Rack Storage',
    },
    title: {
      gu: 'માલ યોગ્ય જગ્યાએ મૂકવો (Putaway)',
      hi: 'माल सही जगह पर रखना (Putaway)',
      en: 'Warehouse Putaway Process',
    },
    subtitle: {
      gu: 'QC પાસ થયેલો માલ નક્કી કરેલી રેક પર મૂકવો અને Odoo લોકેશન કન્ફર્મ કરવું',
      hi: 'QC पास हुआ माल तय रैक पर रखना और Odoo लोकेशन कन्फर्म करना',
      en: 'Verify QC release, match assigned rack location, move goods safely & confirm Odoo location',
    },
    imageUrl: '/src/assets/images/warehouse_putaway_1797384310923.jpg',
    accentHex: '#0284C7',
    durationMins: 12,
    odooExerciseId: 'internal_transfer',
    keyRule: {
      gu: 'દરેક માલની પોતાની નક્કી કરેલી રેક (Location) હોય છે. માલ મૂક્યા પછી Odoo ઓપરેટરને સાચું લોકેશન કન્ફર્મ કરો.',
      hi: 'हर माल की अपनी तय रैक (Location) होती है। माल रखने के बाद Odoo ऑपरेटर को सही लोकेशन कन्फर्म करें।',
      en: 'Every item belongs to an assigned rack location. Confirm the exact rack to the Odoo operator immediately after putaway.',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          gu: 'માલ ઓળખો અને QC Release તપાસો',
          hi: 'माल पहचानें और QC Release जांचें',
          en: '1. Identify Material & Confirm QC Release',
        },
        explanation: {
          gu: 'પેલેટ ઉપાડતા પહેલા તપાસો કે માલનું નામ શું છે (RM કે PM) અને તેના પર લીલું "QC APPROVED" ટેગ લાગેલું છે કે નહીં.',
          hi: 'पैलेट उठाने से पहले देखें कि माल का नाम क्या है (RM या PM) और उस पर हरा "QC APPROVED" टैग लगा है या नहीं।',
          en: 'Before moving any pallet, verify the item name/batch and confirm the Green QC Approved release tag is present.',
        },
        doAction: {
          gu: 'લીલું QC Approved ટેગ અને બેચ નંબર જોઈને જ પેલેટ ઉપાડો.',
          hi: 'हरा QC Approved टैग और बैच नंबर देखकर ही पैलेट उठाएं।',
          en: 'Move only Green-tagged, QC-released pallets.',
        },
        dontAction: {
          gu: 'ટેગ વગરનો અથવા પીળા ટેગવાળો માલ રેકમાં ન મૂકો.',
          hi: 'बिना टैग या पीले टैग वाला माल रैक में न रखें।',
          en: 'Never put away untagged or Yellow-tagged stock.',
        },
        odooNote: {
          gu: 'Odoo માં Putaway માટે "Internal Transfer" (WH/QC-Approved → WH/RM-Stock) વપરાય છે.',
          hi: 'Odoo में Putaway के लिए "Internal Transfer" (WH/QC-Approved → WH/RM-Stock) इस्तेमाल होता है।',
          en: 'In Odoo, Putaway is performed via Internal Transfer from QC-Approved to the assigned Stock Rack.',
        },
        imageUrl: '/src/assets/images/warehouse_qc_1797384309260.jpg',
        visualKey: 'putaway-release',
      },
      {
        stepNumber: 2,
        title: {
          gu: 'નક્કી કરેલું લોકેશન (Rack Code) સમજો',
          hi: 'तय लोकेशन (Rack Code) समझें',
          en: '2. Understand Assigned Warehouse Location',
        },
        explanation: {
          gu: 'દરેક રેક પર બોર્ડ લાગેલું હોય છે જેમ કે "RM-Rack-A01" (કાચા માલના ડ્રમ) અથવા "PM-Rack-B02" (બોટલ અને બોક્સ). નક્કી કરેલી જગ્યાએ જ માલ મૂકવો.',
          hi: 'हर रैक पर बोर्ड लगा होता है जैसे "RM-Rack-A01" (कच्चे माल के ड्रम) या "PM-Rack-B02" (बोतल और बॉक्स)। तय जगह पर ही माल रखें।',
          en: 'Each rack carries a clear code such as RM-Rack-A01 (Liquid Drums) or PM-Rack-B02 (Bottles/Cartons). Match the slip location to the rack board.',
        },
        doAction: {
          gu: 'માલની સ્લિપ પર લખેલો રેક કોડ અને રેક પરનું બોર્ડ બંને મેળવો.',
          hi: 'माल की पर्ची पर लिखा रैक कोड और रैक पर लगा बोर्ड दोनों मिलाएं।',
          en: 'Match the location code on your transfer slip with the physical rack sign.',
        },
        dontAction: {
          gu: 'જ્યાં જગ્યા ખાલી દેખાય ત્યાં ગમે તે માલ મૂકી ન દો.',
          hi: 'जहां जगह खाली दिखे वहां कोई भी माल न रख दें।',
          en: 'Never drop stock in a random empty bay without updating the location.',
        },
        odooNote: {
          gu: 'Odoo માં "Destination Location" માં સાચો રેક કોડ પસંદ કરવો જરૂરી છે.',
          hi: 'Odoo में "Destination Location" में सही रैक कोड चुनना ज़रूरी है।',
          en: 'Destination Location in Odoo must exactly match the physical rack.',
        },
        imageUrl: '/src/assets/images/putaway_rack_labels_1797470598443.jpg',
        visualKey: 'putaway-location',
      },
      {
        stepNumber: 3,
        title: {
          gu: 'સલામતી સાથે ભૌતિક Putaway કરો',
          hi: 'सुरक्षा के साथ भौतिक Putaway करें',
          en: '3. Perform Safe Physical Putaway',
        },
        explanation: {
          gu: 'પેલેટ જેક (Pallet Jack) નો ઉપયોગ કરીને માલ સીધો અને સુરક્ષિત રીતે રેકમાં મૂકો. ભારે કેમિકલ ડ્રમ નીચેના લેવલ પર અને હલકા બોક્સ ઉપર મૂકો. લેબલ આગળની તરફ દેખાય તેમ રાખો.',
          hi: 'पैलेट जैक (Pallet Jack) से माल सीधा और सुरक्षित तरीके से रैक में रखें। भारी केमिकल ड्रम नीचे के लेवल पर और हल्के बॉक्स ऊपर रखें। लेबल सामने की तरफ दिखने चाहिए।',
          en: 'Use the pallet jack safely along yellow floor lanes. Keep heavy liquid drums on lower levels, lighter cartons above, and face all batch labels outward.',
        },
        doAction: {
          gu: 'લેબલ આગળની તરફ રાખો અને જૂનો બેચ આગળ (FIFO) રાખો.',
          hi: 'लेबल सामने की तरफ रखें और पुराना बैच आगे (FIFO) रखें।',
          en: 'Face labels outward and follow FIFO (older batch in front).',
        },
        dontAction: {
          gu: 'ભારે ડ્રમની ઉપર નબળા બોક્સ ન મૂકો અને પીળી લાઈન પર માલ ન રાખો.',
          hi: 'भारी ड्रम के ऊपर कमजोर बॉक्स न रखें और पीली चलने की लाइन में माल न रखें।',
          en: 'Never block yellow safety aisles or stack fragile cartons under heavy drums.',
        },
        odooNote: {
          gu: 'ભૌતિક માલ અને સિસ્ટમ લોકેશન એકસરખા હોય તો જ શોધવામાં સમય બચે છે.',
          hi: 'भौतिक माल और सिस्टम लोकेशन एक जैसा होने से माल तुरंत मिल जाता है।',
          en: 'Physical placement matching Odoo ensures fast, error-free picking later.',
        },
        imageUrl: '/src/assets/images/warehouse_putaway_1797384310923.jpg',
        visualKey: 'putaway-stack',
      },
      {
        stepNumber: 4,
        title: {
          gu: 'Odoo ઓપરેટરને લોકેશન કન્ફર્મ કરો',
          hi: 'Odoo ऑपरेटर को लोकेशन कन्फर्म करें',
          en: '4. Confirm Location to Odoo Operator & Verify',
        },
        explanation: {
          gu: 'માલ રેકમાં મુકાઈ જાય એટલે તરત જ સ્ટોર ઓપરેટરને જણાવો કે કયો માલ, કેટલો જથ્થો અને કયા રેકમાં મૂક્યો છે, જેથી Odoo માં લોકેશન અપડેટ અને વેરિફાય થઈ જાય.',
          hi: 'माल रैक में रखने के तुरंत बाद स्टोर ऑपरेटर को बताएं कि कौन सा माल, कितनी मात्रा और किस रैक में रखा है, ताकि Odoo में लोकेशन अपडेट और वेरीफाई हो जाए।',
          en: 'Immediately report item, quantity, and exact rack code to the responsible Odoo operator so the Internal Transfer is verified and updated in Odoo.',
        },
        doAction: {
          gu: 'પુટઅવે સ્લિપ પર રેક નંબર લખીને ઓપરેટરને આપો.',
          hi: 'पुटअवे पर्ची पर रैक नंबर लिखकर ऑपरेटर को दें।',
          en: 'Write the confirmed rack code on the slip and hand it to the Odoo operator.',
        },
        dontAction: {
          gu: 'માલ મૂકીને ઓપરેટરને જણાવવાનું ભૂલશો નહીં — નહીંતર સ્ટોક ખોટો દેખાશે.',
          hi: 'माल रखकर ऑपरेटर को बताना न भूलें — वरना सिस्टम में स्टॉक गलत दिखेगा।',
          en: 'Never forget to confirm putaway; otherwise Odoo stock location remains outdated.',
        },
        odooNote: {
          gu: 'Odoo માં Internal Transfer Validate થયા પછી નવો સ્ટોક તે રેકમાં દેખાશે.',
          hi: 'Odoo में Internal Transfer Validate होने के बाद स्टॉक उस रैक में दिखेगा।',
          en: 'Once the Internal Transfer is validated, Odoo reflects stock in the new rack.',
        },
        imageUrl: '/src/assets/images/putaway_rack_labels_1797470598443.jpg',
        visualKey: 'putaway-confirm',
      },
    ],
    mistakeScenario: {
      title: {
        gu: 'ભૂલ ઓળખો: ખોટી રેકમાં માલ મૂકવો',
        hi: 'गलती पहचानें: गलत रैक में माल रखना',
        en: 'Spot the Mistake: Wrong Rack Placement',
      },
      situation: {
        gu: 'RM-Rack-A01 ભરેલું હતું. એટલે કર્મચારીએ કેમિકલના ૧૦ ડ્રમ PM-Rack-B04 માં મૂકી દીધા અને ઓપરેટરને કશું જણાવ્યું નહીં.',
        hi: 'RM-Rack-A01 भरा हुआ था। इसलिए कर्मचारी ने केमिकल के 10 ड्रम PM-Rack-B04 में रख दिए और ऑपरेटर को कुछ नहीं बताया।',
        en: 'RM-Rack-A01 was full, so a worker placed 10 chemical drums in PM-Rack-B04 (Packaging zone) without telling the Odoo operator.',
      },
      question: {
        gu: 'આનાથી શું નુકસાન થશે અને સાચી રીત શું છે?',
        hi: 'इससे क्या नुकसान होगा और सही तरीका क्या है?',
        en: 'What is the problem and the right way to handle a full rack?',
      },
      options: [
        {
          id: 'a',
          label: {
            gu: 'કંઈ વાંધો નહીં, બીજા દિવસે શોધી લઈશું',
            hi: 'कोई बात नहीं, अगले दिन ढूंढ लेंगे',
            en: 'No problem, we can search for it tomorrow',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખોટું! RM કેમિકલને PM બોટલ પાસે ન રખાય અને Odoo લોકેશન ખોટું થવાથી પ્રોડક્શન સમયે માલ મળશે નહીં.',
            hi: 'गलत! RM केमिकल को PM बोतल के पास नहीं रख सकते और Odoo लोकेशन गलत होने से माल नहीं मिलेगा।',
            en: 'Wrong! Chemical RM must never mix with PM racks, and unrecorded moves break Odoo inventory accuracy.',
          },
        },
        {
          id: 'b',
          label: {
            gu: 'સુપરવાઇઝર/ઓપરેટરને પૂછીને બીજું RM લોકેશન લેવું અને Odoo માં તે જ લોકેશન અપડેટ કરાવવું',
            hi: 'सुपरवाइज़र/ऑपरेटर से पूछकर दूसरी RM लोकेशन लेना और Odoo में वही लोकेशन अपडेट करवाना',
            en: 'Ask supervisor for an alternate RM rack and confirm the updated location to the Odoo operator',
          },
          isCorrect: true,
          feedback: {
            gu: 'સાચો જવાબ! RM હંમેશા RM ઝોનમાં જ રહે અને બદલાયેલું લોકેશન Odoo માં અપડેટ થવું જરૂરી છે.',
            hi: 'सही जवाब! RM हमेशा RM ज़ोन में ही रहे और बदली हुई लोकेशन Odoo में अपडेट होनी ज़रूरी है।',
            en: 'Correct! Keep RM inside RM storage and always update the exact destination in Odoo.',
          },
        },
      ],
    },
    quiz: [
      {
        id: 'put-q1',
        question: {
          gu: 'Putaway કરતા પહેલા માલ પર કયું ટેગ હોવું જરૂરી છે?',
          hi: 'Putaway करने से पहले माल पर कौन सा टैग होना ज़रूरी है?',
          en: 'Which tag must be checked before starting Putaway?',
        },
        options: [
          { id: 'a', text: { gu: 'લીલું QC Approved ટેગ', hi: 'हरा QC Approved टैग', en: 'Green QC Approved tag' } },
          { id: 'b', text: { gu: 'પીળું QC Pending ટેગ', hi: 'पीला QC Pending टैग', en: 'Yellow QC Pending tag' } },
          { id: 'c', text: { gu: 'કોઈ ટેગની જરૂર નથી', hi: 'किसी टैग की ज़रूरत नहीं', en: 'No tag is required' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'ફક્ત QC Approved માલ જ Putaway થાય છે.',
          hi: 'केवल QC Approved माल का ही Putaway होता है।',
          en: 'Only QC Approved goods can be put away.',
        },
      },
      {
        id: 'put-q2',
        question: {
          gu: 'ભારે ૨૦૦ લિટરના કેમિકલ ડ્રમ રેકમાં કયા લેવલ પર મૂકવા જોઈએ?',
          hi: 'भारी 200 लीटर के केमिकल ड्रम रैक में किस लेवल पर रखने चाहिए?',
          en: 'On which rack level should heavy 200L liquid drums be placed?',
        },
        options: [
          { id: 'a', text: { gu: 'સૌથી ઉપરના લેવલ પર', hi: 'सबसे ऊपर के लेवल पर', en: 'Top-most level' } },
          { id: 'b', text: { gu: 'નીચેના (Ground/Lower) લેવલ પર', hi: 'नीचे के (Ground/Lower) लेवल पर', en: 'Lower / Ground level' } },
          { id: 'c', text: { gu: 'ચાલવાના રસ્તામાં', hi: 'चलने के रास्ते में', en: 'In the walking aisle' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'ભારે પ્રવાહી ડ્રમ સલામતી માટે નીચેના લેવલ પર મુકાય છે.',
          hi: 'भारी लिक्विड ड्रम सुरक्षा के लिए नीचे के लेवल पर रखे जाते हैं।',
          en: 'Heavy drums go on lower rack levels for safety.',
        },
      },
      {
        id: 'put-q3',
        question: {
          gu: 'Odoo માં માલને QC માંથી રેકમાં ખસેડવા કયું ઓપરેશન વપરાય છે?',
          hi: 'Odoo में माल को QC से रैक में शिफ्ट करने के लिए कौन सा ऑपरेशन उपयोग होता है?',
          en: 'Which Odoo operation moves stock from QC-Approved to a Storage Rack?',
        },
        options: [
          { id: 'a', text: { gu: 'Internal Transfers', hi: 'Internal Transfers', en: 'Internal Transfers' } },
          { id: 'b', text: { gu: 'Customer Invoice', hi: 'Customer Invoice', en: 'Customer Invoice' } },
          { id: 'c', text: { gu: 'Scrap Order', hi: 'Scrap Order', en: 'Scrap Order' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'વેરહાઉસની અંદર એક લોકેશનથી બીજા લોકેશન માટે Internal Transfers વપરાય છે.',
          hi: 'वेयरहाउस के अंदर एक लोकेशन से दूसरी लोकेशन के लिए Internal Transfers उपयोग होता है।',
          en: 'Internal Transfers record warehouse movements between internal locations.',
        },
      },
      {
        id: 'put-q4',
        question: {
          gu: 'માલ રેકમાં મૂક્યા પછી સૌથી મહત્વનું છેલ્લું પગલું શું છે?',
          hi: 'माल रैक में रखने के बाद सबसे ज़रूरी आखिरी कदम क्या है?',
          en: 'What is the final critical step after placing material on the rack?',
        },
        options: [
          { id: 'a', text: { gu: 'Odoo ઓપરેટરને સાચું લોકેશન કન્ફર્મ કરવું', hi: 'Odoo ऑपरेटर को सही लोकेशन कन्फर्म करना', en: 'Confirm exact rack location to the Odoo operator' } },
          { id: 'b', text: { gu: 'લેબલ ફાડી નાખવું', hi: 'लेबल फाड़ देना', en: 'Remove the product label' } },
          { id: 'c', text: { gu: 'કંઈ કરવાની જરૂર નથી', hi: 'कुछ करने की ज़रूरत नहीं', en: 'Nothing else needed' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'ઓપરેટરને લોકેશન કન્ફર્મ કરવાથી Odoo માં સાચો સ્ટોક અપડેટ થાય છે.',
          hi: 'ऑपरेटर को लोकेशन कन्फर्म करने से Odoo में सही स्टॉक अपडेट होता है।',
          en: 'Confirming the rack to the Odoo operator keeps system stock accurate.',
        },
      },
    ],
    practicalChecklistItems: [
      { gu: 'માલ ઉપાડતા પહેલા લીલું QC Approved ટેગ તપાસ્યું', hi: 'माल उठाने से पहले हरा QC Approved टैग जांचा', en: 'Verified Green QC Approved tag before moving material' },
      { gu: 'માલ અને નક્કી કરેલો રેક કોડ સાચી રીતે મેળવ્યો', hi: 'माल और तय रैक कोड सही से मिलाया', en: 'Matched material and assigned rack location code correctly' },
      { gu: 'પેલેટ જેક વડે સલામતી સાથે અને લેબલ બહાર દેખાય તેમ મૂક્યું', hi: 'पैलेट जैक से सुरक्षा के साथ और लेबल बाहर दिखे ऐसे रखा', en: 'Performed safe physical putaway with outward-facing labels (FIFO)' },
      { gu: 'Odoo ઓપરેટરને સાચો રેક કોડ અને જથ્થો કન્ફર્મ કર્યો', hi: 'Odoo ऑपरेटर को सही रैक कोड और मात्रा कन्फर्म की', en: 'Confirmed final rack location & quantity to responsible Odoo operator' },
    ],
  },
  {
    id: 'issue',
    order: 4,
    code: 'ISSUE',
    shortTitle: {
      gu: 'ISSUE – માલ આપવો',
      hi: 'ISSUE – माल देना',
      en: 'ISSUE – Production Issue',
    },
    title: {
      gu: 'પ્રોડક્શનને માલ આપવો (Material Issue)',
      hi: 'प्रोडक्शन को माल देना (Material Issue)',
      en: 'Production Material Issue',
    },
    subtitle: {
      gu: 'માલની રિક્વેસ્ટ તપાસવી, બેચ અને વજન ચકાસવું અને સાચો માલ ઇશ્યૂ કરવો',
      hi: 'माल की रिक्वेस्ट जांचना, बैच और वजन चेक करना और सही माल इश्यू करना',
      en: 'Verify production request, product, quantity/unit, batch/lot & confirm Odoo issue',
    },
    imageUrl: '/src/assets/images/warehouse_issue_1797384310486.jpg',
    accentHex: '#15803D',
    durationMins: 12,
    odooExerciseId: 'material_issue',
    keyRule: {
      gu: 'રિક્વેસ્ટ સ્લિપ વગર કોઈને માલ ન આપો. પ્રોડક્ટ, જથ્થો (Kg/L/Pcs) અને બેચ નંબર બે વાર તપાસો.',
      hi: 'रिक्वेस्ट पर्ची के बिना किसी को माल न दें। प्रोडक्ट, मात्रा (Kg/L/Pcs) और बैच नंबर दो बार जांचें।',
      en: 'Never issue material without an authorized production request. Double-check product, quantity, unit, and batch number.',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          gu: 'પ્રોડક્શન માલની રિક્વેસ્ટ (Request) તપાસો',
          hi: 'प्रोडक्शन माल की रिक्वेस्ट (Request) जांचें',
          en: '1. Receive Production Material Request',
        },
        explanation: {
          gu: 'પ્રોડક્શન તરફથી આવેલી અધિકૃત Material Request Slip અથવા Odoo Pick Slip જુઓ. તેમાં બેચ નંબર અને કયો માલ જોઈએ છે તે લખેલું હોય છે.',
          hi: 'प्रोडक्शन से आई अधिकृत Material Request Slip या Odoo Pick Slip देखें। इसमें बैच नंबर और कौन सा माल चाहिए, यह लिखा होता है।',
          en: 'Receive the official Material Issue Request or Odoo Transfer Slip from Production. Never issue items based only on verbal messages.',
        },
        doAction: {
          gu: 'લિખિત સ્લિપ કે Odoo ઓર્ડર નંબર તપાસીને જ માલ કાઢો.',
          hi: 'लिखित पर्ची या Odoo ऑर्डर नंबर देखकर ही माल निकालें।',
          en: 'Pick goods only against an approved request slip or Odoo reference.',
        },
        dontAction: {
          gu: 'મૌખિક કહેવાથી ("એક ડ્રમ આપી દે") માલ ક્યારેય ન આપો.',
          hi: 'जुबानी कहने पर ("एक ड्रम दे दो") माल कभी न दें।',
          en: 'Never hand over stock on informal verbal requests.',
        },
        odooNote: {
          gu: 'Odoo માં આ "Material Issue / Internal Transfer to Production" માં દેખાય છે.',
          hi: 'Odoo में यह "Material Issue / Internal Transfer to Production" में दिखता है।',
          en: 'In Odoo, production issues appear as Internal Transfers / Delivery to WH/Production.',
        },
        imageUrl: '/src/assets/images/issue_label_batch_check_1797470599958.jpg',
        visualKey: 'issue-request',
      },
      {
        stepNumber: 2,
        title: {
          gu: 'પ્રોડક્ટ, જથ્થો (Qty) અને યુનિટ (Kg / L / Pcs) તપાસો',
          hi: 'प्रोडक्ट, मात्रा (Qty) और यूनिट (Kg / L / Pcs) जांचें',
          en: '2. Verify Product, Quantity & Unit',
        },
        explanation: {
          gu: 'પ્રવાહી કંપનીમાં યુનિટ બહુ મહત્વનું છે — ૫૦ Kg અને ૫૦ L અલગ હોય છે! બોટલના બોક્સમાં ૧ બોક્સમાં કેટલી બોટલ છે તે ગણીને જ આપો.',
          hi: 'लिक्विड कंपनी में यूनिट बहुत ज़रूरी है — 50 Kg और 50 L अलग होते हैं! बोतल के बॉक्स में 1 बॉक्स में कितनी बोतल हैं, यह गिनकर ही दें।',
          en: 'Verify exact item code, quantity, and Unit of Measure (Kg vs Liters vs Pieces/Cartons). Never confuse similar chemical names.',
        },
        doAction: {
          gu: 'ડ્રમનું લેબલ અને યુનિટ (Kg / L / Pcs) બે વાર વાંચો.',
          hi: 'ड्रम का लेबल और यूनिट (Kg / L / Pcs) दो बार पढ़ें।',
          en: 'Read product name and UoM (Kg, L, Pcs) twice before loading the trolley.',
        },
        dontAction: {
          gu: 'એક જેવા દેખાતા બીજા કેમિકલ કે બીજા માપની બોટલ ન આપી દો.',
          hi: 'एक जैसे दिखने वाले दूसरे केमिकल या दूसरे साइज की बोतल न दे दें।',
          en: 'Never pick by container color alone—always read the label.',
        },
        odooNote: {
          gu: 'Odoo માં Product નામની બાજુમાં Unit of Measure (Kg / L / Units) સ્પષ્ટ લખેલું હોય છે.',
          hi: 'Odoo में Product नाम के पास Unit of Measure (Kg / L / Units) साफ लिखा होता है।',
          en: 'Odoo displays the exact Unit of Measure next to every product line.',
        },
        imageUrl: '/src/assets/images/issue_label_batch_check_1797470599958.jpg',
        visualKey: 'issue-verify',
      },
      {
        stepNumber: 3,
        title: {
          gu: 'બેચ / લોટ નંબર (Batch / Lot) અને QC પાસ ચકાસો',
          hi: 'बैच / लॉट नंबर (Batch / Lot) और QC पास जांचें',
          en: '3. Verify Batch/Lot & FIFO',
        },
        explanation: {
          gu: 'હંમેશા જૂની તારીખનો (FIFO) અને લીલા QC Approved ટેગવાળો બેચ પહેલા આપો. ડ્રમ પર લખેલો Lot/Batch નંબર સ્લિપ પર લખો.',
          hi: 'हमेशा पुरानी तारीख का (FIFO) और हरे QC Approved टैग वाला बैच पहले दें। ड्रम पर लिखा Lot/Batch नंबर पर्ची पर लिखें।',
          en: 'Pick the oldest QC-Approved batch first (FIFO/FEFO). Match and record the exact Batch/Lot number from the drum or carton.',
        },
        doAction: {
          gu: 'ડ્રમનો બેચ નંબર સ્લિપ સાથે મેળવો અને એક્સપાયરી તારીખ જુઓ.',
          hi: 'ड्रम का बैच नंबर पर्ची से मिलाएं और एक्सपायरी तारीख देखें।',
          en: 'Verify Lot/Batch number and expiry date before issuing.',
        },
        dontAction: {
          gu: 'એક્સપાયર થયેલો અથવા ખોટા બેચનો માલ ન આપો.',
          hi: 'एक्सपायर हुआ या गलत बैच का माल न दें।',
          en: 'Never issue expired material or an unrecorded batch.',
        },
        odooNote: {
          gu: 'Odoo માં "Lot/Serial Number" કોલમમાં સાચો બેચ નંબર સિલેક્ટ થાય છે.',
          hi: 'Odoo में "Lot/Serial Number" कॉलम में सही बैच नंबर चुना जाता है।',
          en: 'Odoo tracks liquid raw materials by Lot/Batch Number for full traceability.',
        },
        imageUrl: '/src/assets/images/warehouse_issue_1797384310486.jpg',
        visualKey: 'issue-fifo',
      },
      {
        stepNumber: 4,
        title: {
          gu: 'માલ સોંપો અને ઓપરેટર પાસે કન્ફર્મ કરાવો',
          hi: 'माल सौंपें और ऑपरेटर से कन्फर्म करवाएं',
          en: '4. Physically Issue & Confirm to Authorized Operator',
        },
        explanation: {
          gu: 'સાચો માલ ટ્રોલીમાં મૂકીને પ્રોડક્શનને આપો, લેનારની સહી લો અને અધિકૃત Odoo ઓપરેટરને સ્લિપ આપીને સિસ્ટમમાં ઇશ્યૂ કન્ફર્મ કરાવો.',
          hi: 'सही माल ट्रॉली में रखकर प्रोडक्शन को दें, लेने वाले के साइन लें और अधिकृत Odoo ऑपरेटर को पर्ची देकर सिस्टम में इश्यू कन्फर्म करवाएं।',
          en: 'Deliver the verified items safely on the trolley, take receiver acknowledgment, and confirm the issue to the authorized Odoo operator for validation.',
        },
        doAction: {
          gu: 'માલ આપ્યા પછી તરત સ્લિપ ઓપરેટરને આપીને Odoo માં સ્ટોક અપડેટ કરાવો.',
          hi: 'माल देने के तुरंत बाद पर्ची ऑपरेटर को देकर Odoo में स्टॉक अपडेट करवाएं।',
          en: 'Submit the confirmed issue slip to the Odoo operator immediately.',
        },
        dontAction: {
          gu: 'દિવસના અંતે યાદ કરીને એન્ટ્રી ન કરાવો — તરત કન્ફર્મ કરો.',
          hi: 'दिन के अंत में याद करके एंट्री न करवाएं — तुरंत कन्फर्म करें।',
          en: 'Never delay reporting issued stock until the end of the shift.',
        },
        odooNote: {
          gu: 'Odoo માં Delivery/Transfer Validate થયા પછી જ RM/PM સ્ટોક ઓછો થાય છે.',
          hi: 'Odoo में Delivery/Transfer Validate होने के बाद ही RM/PM स्टॉक कम होता है।',
          en: 'Authorized Odoo validation deducts the issued stock from warehouse shelves.',
        },
        imageUrl: '/src/assets/images/warehouse_issue_1797384310486.jpg',
        visualKey: 'issue-confirm',
      },
    ],
    mistakeScenario: {
      title: {
        gu: 'ભૂલ ઓળખો: સરખા રંગના ડ્રમની ગૂંચવણ',
        hi: 'गलती पहचानें: एक जैसे रंग के ड्रम की गलती',
        en: 'Spot the Mistake: Similar-Looking Chemical Drums',
      },
      situation: {
        gu: 'પ્રોડક્શનને ૧૦૦ Kg Citric Acid Solution જોઈતું હતું. બાજુમાં બે સરખા વાદળી ડ્રમ હતા — એક Citric Acid અને બીજું Caustic Soda. કર્મચારીએ લેબલ વાંચ્યા વગર વાદળી ડ્રમ આપી દીધો.',
        hi: 'प्रोडक्शन को 100 Kg Citric Acid Solution चाहिए था। पास में दो एक जैसे नीले ड्रम थे — एक Citric Acid और दूसरा Caustic Soda। कर्मचारी ने लेबल पढ़े बिना नीला ड्रम दे दिया।',
        en: 'Production requested 100 Kg of Citric Acid Solution. Two identical blue drums sat side-by-side (Citric Acid and Caustic Soda). A worker picked a blue drum without reading the label.',
      },
      question: {
        gu: 'આવી મોટી ભૂલ અટકાવવા શું કરવું જોઈએ?',
        hi: 'ऐसी बड़ी गलती रोकने के लिए क्या करना चाहिए?',
        en: 'How do you prevent this dangerous mistake?',
      },
      options: [
        {
          id: 'a',
          label: {
            gu: 'ડ્રમનો રંગ જોઈને ફટાફટ માલ આપી દેવો',
            hi: 'ड्रम का रंग देखकर फटाफट माल दे देना',
            en: 'Pick quickly by matching drum color',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખૂબ જ ખતરનાક! ખોટું કેમિકલ ભળવાથી કેમિકલ રિએક્શન થઈ શકે અને આખો બેચ બગડી જાય.',
            hi: 'बहुत खतरनाक! गलत केमिकल मिलने से केमिकल रिएक्शन हो सकता है और पूरा बैच खराब हो जाएगा।',
            en: 'Dangerous! Mixing the wrong liquid chemical can cause hazardous reactions and ruin the batch.',
          },
        },
        {
          id: 'b',
          label: {
            gu: 'હંમેશા પ્રોડક્ટનું નામ, કોડ, બેચ નંબર અને યુનિટ સ્લિપ સાથે મેળવીને જ માલ આપવો',
            hi: 'हमेशा प्रोडक्ट का नाम, कोड, बैच नंबर और यूनिट पर्ची से मिलाकर ही माल देना',
            en: 'Always verify Product Name, Code, Batch Number, and Unit against the slip before issuing',
          },
          isCorrect: true,
          feedback: {
            gu: 'બિલકુલ સાચું! ડ્રમના રંગ પર નહીં, હંમેશા લેબલ અને બેચ નંબર પર વિશ્વાસ રાખો.',
            hi: 'बिल्कुल सही! ड्रम के रंग पर नहीं, हमेशा लेबल और बैच नंबर की जांच करें।',
            en: 'Correct! Never pick by container color—always verify the label, batch number, and unit.',
          },
        },
      ],
    },
    quiz: [
      {
        id: 'iss-q1',
        question: {
          gu: 'પ્રોડક્શનને માલ આપતા પહેલા કઈ ૩ વસ્તુ ખાસ તપાસવી જોઈએ?',
          hi: 'प्रोडक्शन को माल देने से पहले कौन सी 3 चीज़ें ज़रूर जांचनी चाहिए?',
          en: 'Which 3 details must be verified before issuing material?',
        },
        options: [
          { id: 'a', text: { gu: 'પ્રોડક્ટ નામ, જથ્થો/યુનિટ અને બેચ નંબર', hi: 'प्रोडक्ट नाम, मात्रा/यूनिट और बैच नंबर', en: 'Product Name, Quantity/Unit & Batch/Lot Number' } },
          { id: 'b', text: { gu: 'ફક્ત ડ્રમનો રંગ', hi: 'सिर्फ ड्रम का रंग', en: 'Only the drum color' } },
          { id: 'c', text: { gu: 'ટ્રોલીનો નંબર', hi: 'ट्रॉली का नंबर', en: 'Only the trolley number' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'પ્રોડક્ટ, જથ્થો/યુનિટ અને બેચ નંબર ત્રણેય તપાસવા ફરજિયાત છે.',
          hi: 'प्रोडक्ट, मात्रा/यूनिट और बैच नंबर तीनों जांचना अनिवार्य है।',
          en: 'Always verify Product, Quantity/Unit, and Batch/Lot.',
        },
      },
      {
        id: 'iss-q2',
        question: {
          gu: 'FIFO નિયમ મુજબ કયો બેચ પહેલા આપવો જોઈએ?',
          hi: 'FIFO नियम के अनुसार कौन सा बैच पहले देना चाहिए?',
          en: 'Under FIFO rules, which approved batch should be issued first?',
        },
        options: [
          { id: 'a', text: { gu: 'જે માલ પહેલા આવ્યો હોય (જૂનો બેચ)', hi: 'जो माल पहले आया हो (पुराना बैच)', en: 'The older batch received first' } },
          { id: 'b', text: { gu: 'જે આજે જ આવ્યો હોય', hi: 'जो आज ही आया हो', en: 'The newest batch received today' } },
          { id: 'c', text: { gu: 'જે હાથમાં આવે તે', hi: 'जो हाथ में आ जाए', en: 'Whichever is closest' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'FIFO (First In First Out) મુજબ પહેલા આવેલો પાસ થયેલો માલ પહેલા વપરાય.',
          hi: 'FIFO (First In First Out) के अनुसार पहले आया पास माल पहले दिया जाता है।',
          en: 'FIFO ensures older stock is consumed before expiry.',
        },
      },
      {
        id: 'iss-q3',
        question: {
          gu: 'શું મૌખિક કહેવાથી રિક્વેસ્ટ સ્લિપ વગર માલ આપી શકાય?',
          hi: 'क्या केवल जुबानी कहने पर बिना रिक्वेस्ट पर्ची के माल दिया जा सकता है?',
          en: 'Can you issue stock on a verbal request without a slip?',
        },
        options: [
          { id: 'a', text: { gu: 'હા, જો જાણીતા હોય તો', hi: 'हां, अगर जान-पहचान हो तो', en: 'Yes, if you know the person' } },
          { id: 'b', text: { gu: 'ના, અધિકૃત રિક્વેસ્ટ વગર ક્યારેય નહીં', hi: 'नहीं, अधिकृत रिक्वेस्ट के बिना कभी नहीं', en: 'No, never without an authorized request' } },
          { id: 'c', text: { gu: 'ફક્ત નાની વસ્તુઓ આપી શકાય', hi: 'केवल छोटी चीज़ें दे सकते हैं', en: 'Only for small items' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'અધિકૃત રિક્વેસ્ટ વગર માલ આપવાથી સ્ટોકમાં મોટો તફાવત પડે છે.',
          hi: 'अधिकृत रिक्वेस्ट के बिना माल देने से स्टॉक में भारी गड़बड़ी होती है।',
          en: 'Issuing without documentation creates stock discrepancies.',
        },
      },
      {
        id: 'iss-q4',
        question: {
          gu: 'માલ આપ્યા પછી Odoo માં એન્ટ્રી કોણ વેલિડેટ કરે છે?',
          hi: 'माल देने के बाद Odoo में एंट्री कौन वैलिडेट करता है?',
          en: 'Who validates the Material Issue transaction in Odoo?',
        },
        options: [
          { id: 'a', text: { gu: 'અધિકૃત સ્ટોર Odoo ઓપરેટર', hi: 'अधिकृत स्टोर Odoo ऑपरेटर', en: 'The authorized Store Odoo Operator' } },
          { id: 'b', text: { gu: 'કોઈ પણ મહેમાન', hi: 'कोई भी विज़िटर', en: 'Any visitor' } },
          { id: 'c', text: { gu: 'સિસ્ટમમાં એન્ટ્રી કરવાની જરૂર નથી', hi: 'सिस्टम में एंट्री की ज़रूरत नहीं', en: 'No system entry needed' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'અધિકૃત ઓપરેટર પાસે તરત કન્ફર્મ કરાવીને Odoo માં વેલિડેટ કરાવવું.',
          hi: 'अधिकृत ऑपरेटर से तुरंत कन्फर्म करवाकर Odoo में वैलिडेट करवाएं।',
          en: 'Always confirm to the authorized Odoo operator for validation.',
        },
      },
    ],
    practicalChecklistItems: [
      { gu: 'પ્રોડક્શનની લિખિત રિક્વેસ્ટ સ્લિપ તપાસી', hi: 'प्रोडक्शन की लिखित रिक्वेस्ट पर्ची जांची', en: 'Verified official production material request slip' },
      { gu: 'સાચું પ્રોડક્ટ, જથ્થો અને યુનિટ (Kg/L/Pcs) ચકાસ્યા', hi: 'सही प्रोडक्ट, मात्रा और यूनिट (Kg/L/Pcs) की जांच की', en: 'Checked exact product, quantity, and Unit of Measure' },
      { gu: 'FIFO અને સાચો બેચ/લોટ નંબર તથા લીલું QC ટેગ ચકાસ્યું', hi: 'FIFO और सही बैच/लॉट नंबर तथा हरा QC टैग जांचा', en: 'Verified FIFO order, Batch/Lot number, and Green QC Approved status' },
      { gu: 'સાચો માલ ઇશ્યૂ કરીને અધિકૃત Odoo ઓપરેટરને કન્ફર્મ કર્યું', hi: 'सही माल इश्यू करके अधिकृत Odoo ऑपरेटर को कन्फर्म किया', en: 'Issued stock safely and confirmed transaction to authorized Odoo operator' },
    ],
  },
  {
    id: 'return',
    order: 5,
    code: 'RETURN',
    shortTitle: {
      gu: 'RETURN – માલ પાછો લેવો',
      hi: 'RETURN – माल वापस लेना',
      en: 'RETURN – Material Return',
    },
    title: {
      gu: 'પાછો આવેલો માલ સ્વીકારવો (Material Return)',
      hi: 'वापस आया माल स्वीकार करना (Material Return)',
      en: 'Material Return Process',
    },
    subtitle: {
      gu: 'પ્રોડક્શનમાંથી વધેલો કે ખરાબ માલ તપાસવો, અલગ રાખવો અને Return લોકેશનમાં મૂકવો',
      hi: 'प्रोडक्शन से बचा या खराब माल जांचना, अलग रखना और Return लोकेशन में रखना',
      en: 'Inspect returned material, check condition, segregate damaged stock & confirm Odoo return',
    },
    imageUrl: '/src/assets/images/warehouse_return_1797384312396.jpg',
    accentHex: '#7C3AED',
    durationMins: 10,
    odooExerciseId: 'return_stock',
    keyRule: {
      gu: 'પાછો આવેલો માલ તપાસ્યા વગર મેઈન સ્ટોકમાં ન ભેળવો. સારો અને ખરાબ માલ અલગ કરો.',
      hi: 'वापस आया माल जांचे बिना मेन स्टॉक में न मिलाएं। अच्छा और खराब माल अलग रखें।',
      en: 'Never mix returned items straight into main racks. Inspect condition, separate damaged stock, and record the Odoo Return.',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          gu: 'પાછો આવેલો માલ અને રિટર્ન સ્લિપ મેળવો',
          hi: 'वापस आया माल और रिटर्न पर्ची लें',
          en: '1. Receive Returned Material & Verify Details',
        },
        explanation: {
          gu: 'પ્રોડક્શન બેચ પૂરી થયા પછી વધેલા કેમિકલ કે પેકિંગ બોક્સ પાછા આવે ત્યારે Return Slip લો. પ્રોડક્ટનું નામ, બેચ નંબર અને કેટલો જથ્થો પાછો આવ્યો તે તપાસો.',
          hi: 'प्रोडक्शन बैच पूरा होने के बाद बचा हुआ केमिकल या पैकिंग बॉक्स वापस आने पर Return Slip लें। प्रोडक्ट का नाम, बैच नंबर और वापस आई मात्रा जांचें।',
          en: 'When excess or unused RM/PM returns from Production, collect the Material Return Slip and verify product name, batch number, and exact returned quantity/weight.',
        },
        doAction: {
          gu: 'વધેલા પ્રવાહી ડ્રમનું ફરીથી વજન કરો અને બોટલની સંખ્યા ગણો.',
          hi: 'बचे हुए लिक्विड ड्रम का फिर से वजन करें और बोतलों की गिनती करें।',
          en: 'Re-weigh partially used liquid drums and recount returned cartons.',
        },
        dontAction: {
          gu: 'વજન કે ગણતરી કર્યા વગર અંદાજથી માલ પાછો ન લો.',
          hi: 'वजन या गिनती किए बिना अंदाजे से माल वापस न लें।',
          en: 'Never accept returns without physical verification and a return slip.',
        },
        odooNote: {
          gu: 'Odoo માં મૂળ Issue Transfer ખોલીને "Return" બટન દ્વારા રિટર્ન એન્ટ્રી બને છે.',
          hi: 'Odoo में मूल Issue Transfer खोलकर "Return" बटन द्वारा रिटर्न एंट्री बनती है।',
          en: 'In Odoo, returns are created using the Return action linked to the original transfer.',
        },
        imageUrl: '/src/assets/images/inward_weighing_count_1797470597388.jpg',
        visualKey: 'return-receive',
      },
      {
        stepNumber: 2,
        title: {
          gu: 'માલની હાલત (Condition) તપાસો',
          hi: 'माल की हालत (Condition) जांचें',
          en: '2. Check Material Condition',
        },
        explanation: {
          gu: 'જુઓ કે ડ્રમનું ઢાંકણું બરાબર બંધ છે કે નહીં, અંદર કોઈ કચરો કે ભેળસેળ નથી ને, અને પેકિંગ બોક્સ સૂકા અને સાજા છે કે નહીં.',
          hi: 'देखें कि ड्रम का ढक्कन ठीक से बंद है या नहीं, अंदर कोई गंदगी या मिलावट तो नहीं है, और पैकिंग बॉक्स सूखे व सही सलामत हैं।',
          en: 'Inspect every returned container: check cap seals, cleanliness, contamination risk, leaks, and carton integrity.',
        },
        doAction: {
          gu: 'ખૂલેલા ડ્રમનું ઢાંકણું ચુસ્ત બંધ કરાવીને જ સ્વીકારો.',
          hi: 'खुले ड्रम का ढक्कन कसकर बंद करवाकर ही स्वीकार करें।',
          en: 'Ensure caps are tightly sealed and batch labels are still legible.',
        },
        dontAction: {
          gu: 'ખુલ્લું, ગંદું કે લેબલ વગરનું કેમિકલ સારા સ્ટોકમાં ન લો.',
          hi: 'खुला, गंदा या बिना लेबल वाला केमिकल अच्छे स्टॉक में न लें।',
          en: 'Never accept unsealed, contaminated, or unlabeled returns as good stock.',
        },
        odooNote: {
          gu: 'માલની હાલત મુજબ જ Odoo માં સારું Return Location કે Rejected Location પસંદ થાય છે.',
          hi: 'माल की हालत के अनुसार ही Odoo में सही Return Location या Rejected Location चुना जाता है।',
          en: 'Condition determines whether stock returns to usable stock or Rejected/Scrap location.',
        },
        imageUrl: '/src/assets/images/warehouse_return_1797384312396.jpg',
        visualKey: 'return-condition',
      },
      {
        stepNumber: 3,
        title: {
          gu: 'ખરાબ માલ અલગ કરો અને સાચા Return Location માં મૂકો',
          hi: 'खराब माल अलग करें और सही Return Location में रखें',
          en: '3. Separate Damaged Stock & Place in Return Location',
        },
        explanation: {
          gu: 'સારા અને સીલબંધ માલને Return Hold / Approved લોકેશનમાં મૂકો. દબાયેલા, લીક થતા કે ખરાબ માલને તરત લાલ Damaged/Rejected ઝોનમાં અલગ મૂકો.',
          hi: 'अच्छे और सीलबंद माल को Return Hold / Approved लोकेशन में रखें। दबे, लीक होते या खराब माल को तुरंत लाल Damaged/Rejected ज़ोन में अलग रखें।',
          en: 'Place intact returns in the Return Hold area for verification, and move any damaged/crushed items directly to the Red Damaged/Rejected zone.',
        },
        doAction: {
          gu: 'સારો અને ખરાબ પાછો આવેલો માલ અલગ અલગ ટેબલ/ઝોનમાં મૂકો.',
          hi: 'अच्छा और खराब वापस आया माल अलग-अलग ज़ोन में रखें।',
          en: 'Segregate good returns from damaged/rejected items immediately.',
        },
        dontAction: {
          gu: 'દબાયેલા બોટલ બોક્સને સારા બોક્સની થપ્પીમાં ન મૂકો.',
          hi: 'दबे हुए बोतल बॉक्स को अच्छे बॉक्स के ढेर में न रखें।',
          en: 'Never stack damaged cartons with clean stock.',
        },
        odooNote: {
          gu: 'અધિકૃત ઓપરેટર Odoo Return Validate કરે ત્યારે જ સ્ટોક અપડેટ થાય છે.',
          hi: 'अधिकृत ऑपरेटर Odoo Return Validate करेंगे तभी स्टॉक अपडेट होगा।',
          en: 'Stock updates only after authorized validation of the Odoo Return transfer.',
        },
        imageUrl: '/src/assets/images/inward_damaged_leak_1797470597862.jpg',
        visualKey: 'return-segregate',
      },
    ],
    mistakeScenario: {
      title: {
        gu: 'ભૂલ ઓળખો: દબાયેલા બોક્સ પાછા આવવા',
        hi: 'गलती पहचानें: दबे हुए बॉक्स वापस आना',
        en: 'Spot the Mistake: Mixed Good & Damaged Returns',
      },
      situation: {
        gu: 'પ્રોડક્શનમાંથી ૫ બોક્સ ૧L બોટલ પાછા આવ્યા. તેમાંથી ૩ બોક્સ એકદમ સાજા છે પણ ૨ બોક્સ ભીના અને ફાટેલા છે. કર્મચારીએ બધા ૫ બોક્સ સીધા PM-Rack-B02 માં મૂકી દીધા.',
        hi: 'प्रोडक्शन से 5 बॉक्स 1L बोतल वापस आए। उनमें से 3 बॉक्स बिल्कुल सही हैं लेकिन 2 बॉक्स गीले और फटे हैं। कर्मचारी ने सभी 5 बॉक्स सीधे PM-Rack-B02 में रख दिए।',
        en: 'Production returned 5 cartons of 1L bottles: 3 are intact, but 2 are wet and crushed. A worker put all 5 cartons straight onto PM-Rack-B02.',
      },
      question: {
        gu: 'આમાં સાચું પગલું શું હોવું જોઈએ?',
        hi: 'इसमें सही कदम क्या होना चाहिए?',
        en: 'What is the correct return procedure here?',
      },
      options: [
        {
          id: 'a',
          label: {
            gu: '૩ સારા બોક્સ Return Hold/Good સ્ટોકમાં અને ૨ ભીના બોક્સ લાલ Damaged/Rejected ઝોનમાં અલગ મૂકીને ઓપરેટરને જાણ કરવી',
            hi: '3 अच्छे बॉक्स Return Hold/Good स्टॉक में और 2 गीले बॉक्स लाल Damaged/Rejected ज़ोन में अलग रखकर ऑपरेटर को बताना',
            en: 'Separate 3 intact cartons to Return Hold and 2 wet cartons to Red Rejected zone, then inform operator',
          },
          isCorrect: true,
          feedback: {
            gu: 'શાબાશ! સારો અને ખરાબ માલ અલગ કરવાથી ગુણવત્તા જળવાય છે અને Odoo માં સાચો સ્ટોક નોંધાય છે.',
            hi: 'शाबाश! अच्छा और खराब माल अलग करने से क्वालिटी बनी रहती है और Odoo में सही स्टॉक दर्ज होता है।',
            en: 'Well done! Segregating good and damaged returns protects quality and keeps Odoo stock true.',
          },
        },
        {
          id: 'b',
          label: {
            gu: 'બધા ૫ બોક્સ સુકાવા દઈને મેઈન રેકમાં મૂકી દેવા',
            hi: 'सभी 5 बॉक्स सुखाकर मेन रैक में रख देना',
            en: 'Let all 5 cartons dry and keep them on the main rack',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખોટું! ભીના અને ફાટેલા બોક્સમાં ધૂળ કે ભેજ આવી શકે છે, તેને અલગ જ રાખવા પડે.',
            hi: 'गलत! गीले और फटे बॉक्स में धूल या नमी आ सकती है, उन्हें अलग ही रखना चाहिए।',
            en: 'Incorrect! Wet, torn cartons risk contamination and must be segregated into the Rejected zone.',
          },
        },
      ],
    },
    quiz: [
      {
        id: 'ret-q1',
        question: {
          gu: 'પ્રોડક્શનમાંથી વધેલું પ્રવાહી કેમિકલ પાછું આવે ત્યારે સૌથી પહેલા શું કરવું?',
          hi: 'प्रोडक्शन से बचा लिक्विड केमिकल वापस आने पर सबसे पहले क्या करना चाहिए?',
          en: 'What should you do first when leftover liquid RM returns from Production?',
        },
        options: [
          { id: 'a', text: { gu: 'લેબલ, બેચ નંબર, સીલ અને સાચું વજન તપાસવું', hi: 'लेबल, बैच नंबर, सील और सही वजन जांचना', en: 'Verify label, batch number, cap seal & actual weight' } },
          { id: 'b', text: { gu: 'તરત મેઈન રેકમાં મૂકી દેવું', hi: 'तुरंत मेन रैक में रख देना', en: 'Put it immediately on the main rack' } },
          { id: 'c', text: { gu: 'જૂનું લેબલ કાઢી નાખવું', hi: 'पुराना लेबल हटा देना', en: 'Peel off the old label' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'પાછા આવેલા માલનું લેબલ, સીલ અને વજન તપાસવું ફરજિયાત છે.',
          hi: 'वापस आए माल का लेबल, सील और वजन जांचना अनिवार्य है।',
          en: 'Always inspect label, seal condition, and weight/quantity first.',
        },
      },
      {
        id: 'ret-q2',
        question: {
          gu: 'પાછા આવેલા ખરાબ કે તૂટેલા માલને ક્યાં રાખવો જોઈએ?',
          hi: 'वापस आए खराब या टूटे माल को कहां रखना चाहिए?',
          en: 'Where should damaged returned material be placed?',
        },
        options: [
          { id: 'a', text: { gu: 'લાલ Damaged / Rejected ઝોનમાં', hi: 'लाल Damaged / Rejected ज़ोन में', en: 'In the Red Damaged / Rejected zone' } },
          { id: 'b', text: { gu: 'સારા સ્ટોકની ઉપર', hi: 'अच्छे स्टॉक के ऊपर', en: 'On top of good stock' } },
          { id: 'c', text: { gu: 'ઑફિસની બહાર', hi: 'ऑफिस के बाहर', en: 'Outside the office' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'ખરાબ માલ હંમેશા લાલ Damaged/Rejected ઝોનમાં અલગ મુકાય.',
          hi: 'खराब माल हमेशा लाल Damaged/Rejected ज़ोन में अलग रखा जाता है।',
          en: 'Segregate all damaged returns in the Red Rejected zone.',
        },
      },
      {
        id: 'ret-q3',
        question: {
          gu: 'પાછા આવેલા માલનો સ્ટોક Odoo માં ક્યારે અપડેટ થાય છે?',
          hi: 'वापस आए माल का स्टॉक Odoo में कब अपडेट होता है?',
          en: 'When does returned stock update in Odoo?',
        },
        options: [
          { id: 'a', text: { gu: 'અધિકૃત ઓપરેટર દ્વારા Return Validate થયા પછી', hi: 'अधिकृत ऑपरेटर द्वारा Return Validate होने के बाद', en: 'After authorized validation of the Odoo Return' } },
          { id: 'b', text: { gu: 'માલ ટેબલ પર મૂકતા જ આપમેળે', hi: 'माल टेबल पर रखते ही अपने आप', en: 'Automatically when placed on the table' } },
          { id: 'c', text: { gu: 'ક્યારેય નહીં', hi: 'कभी नहीं', en: 'Never' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'ઓપરેટર દ્વારા Odoo Return Validate થયા પછી જ સ્ટોક અપડેટ થાય.',
          hi: 'ऑपरेटर द्वारा Odoo Return Validate होने के बाद ही स्टॉक अपडेट होता है।',
          en: 'Stock updates only after authorized Odoo Return validation.',
        },
      },
      {
        id: 'ret-q4',
        question: {
          gu: 'લેબલ વગરનો ખુલ્લો ડ્રમ પાછો આવે તો શું કરશો?',
          hi: 'बिना लेबल वाला खुला ड्रम वापस आए तो क्या करेंगे?',
          en: 'What if an open drum without a label is returned?',
        },
        options: [
          { id: 'a', text: { gu: 'મેઈન સ્ટોકમાં મૂકી દઈશ', hi: 'मेन स्टॉक में रख दूंगा', en: 'Place it in Main Stock' } },
          { id: 'b', text: { gu: 'અલગ Hold/Rejected ઝોનમાં મૂકી સુપરવાઇઝર અને QC ને જાણ કરીશ', hi: 'अलग Hold/Rejected ज़ोन में रखकर सुपरवाइज़र और QC को बताऊंगा', en: 'Isolate in Hold/Rejected zone and inform Supervisor & QC' } },
          { id: 'c', text: { gu: 'અંદાજથી નવું લેબલ લગાવી દઈશ', hi: 'अंदाजे से नया लेबल लगा दूंगा', en: 'Stick a guessed label on it' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'લેબલ વગરનો માલ ક્યારેય અંદાજથી ન સ્વીકારવો — સુપરવાઇઝર અને QC ને જાણ કરવી.',
          hi: 'बिना लेबल का माल कभी अंदाजे से न लें — सुपरवाइज़र और QC को बताएं।',
          en: 'Never guess unknown chemicals; isolate and report to Supervisor & QC.',
        },
      },
    ],
    practicalChecklistItems: [
      { gu: 'રિટર્ન સ્લિપ સાથે પ્રોડક્ટ, બેચ અને જથ્થો/વજન તપાસ્યા', hi: 'रिटर्न पर्ची के साथ प्रोडक्ट, बैच और मात्रा/वजन जांचा', en: 'Verified product, batch, and actual quantity/weight against Return Slip' },
      { gu: 'માલની હાલત (સીલ, લીકેજ, ભેજ) તપાસી', hi: 'माल की हालत (सील, लीकेज, नमी) जांची', en: 'Inspected physical condition (seal, leakage, carton damage)' },
      { gu: 'ખરાબ માલને લાલ Rejected ઝોનમાં અને સારા માલને Return લોકેશનમાં અલગ મૂક્યો', hi: 'खराब माल को लाल Rejected ज़ोन और अच्छे माल को Return लोकेशन में अलग रखा', en: 'Separated damaged items from good stock into correct locations' },
      { gu: 'અધિકૃત ઓપરેટરને Odoo Return એન્ટ્રી માટે રિપોર્ટ આપ્યો', hi: 'अधिकृत ऑपरेटर को Odoo Return एंट्री के लिए रिपोर्ट दी', en: 'Reported verified return to authorized operator for Odoo validation' },
    ],
  },
  {
    id: 'stock',
    order: 6,
    code: 'STOCK',
    shortTitle: {
      gu: 'STOCK – સ્ટોક તપાસવો',
      hi: 'STOCK – स्टॉक जांचना',
      en: 'STOCK – Inventory Count',
    },
    title: {
      gu: 'સ્ટોક ગણતરી અને વ્યવસ્થાપન (Inventory)',
      hi: 'स्टॉक गिनती और प्रबंधन (Inventory)',
      en: 'Inventory Management & Stock Count',
    },
    subtitle: {
      gu: 'ભૌતિક સ્ટોક ગણવો, તફાવત (Mismatch) ઓળખવો અને સુપરવાઇઝરને રિપોર્ટ કરવો',
      hi: 'भौतिक स्टॉक गिनना, अंतर (Mismatch) पहचानना और सुपरवाइज़र को रिपोर्ट करना',
      en: 'Count physical stock by location, identify stock mismatches & report for authorized Odoo adjustment',
    },
    imageUrl: '/src/assets/images/warehouse_stock_1797384313766.jpg',
    accentHex: '#0F766E',
    durationMins: 10,
    odooExerciseId: 'return_stock',
    keyRule: {
      gu: 'ભૌતિક ગણતરી અને Odoo સ્ટોકમાં તફાવત આવે તો ક્યારેય જાતે સ્ટોક બદલશો નહીં. તરત સુપરવાઇઝરને રિપોર્ટ કરો.',
      hi: 'भौतिक गिनती और Odoo स्टॉक में अंतर आने पर कभी खुद स्टॉक न बदलें। तुरंत सुपरवाइज़र को रिपोर्ट करें।',
      en: 'If physical count and Odoo stock do not match, never adjust stock on your own. Recount and report immediately to the Supervisor.',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          gu: 'પ્રોડક્ટ અને લોકેશન મુજબ ગણતરી કરો',
          hi: 'प्रोडक्ट और लोकेशन के अनुसार गिनती करें',
          en: '1. Identify Product & Location Before Counting',
        },
        explanation: {
          gu: 'સ્ટોક ગણતી વખતે એક-એક રેક (જેમ કે Aisle 04, Bay B3) પસંદ કરો. દરેક પ્રોડક્ટનો કોડ, બેચ નંબર અને યુનિટ ચેક કરીને ગણતરી શીટ પર લખો.',
          hi: 'स्टॉक गिनते समय एक-एक रैक (जैसे Aisle 04, Bay B3) चुनें। हर प्रोडक्ट का कोड, बैच नंबर और यूनिट चेक करके गिनती शीट पर लिखें।',
          en: 'Count systematically rack by rack (e.g., Aisle 04, Bay B3). Verify the item code, batch number, and unit before writing the physical quantity.',
        },
        doAction: {
          gu: 'પાછળની લાઇનમાં રહેલા ડ્રમ કે બોક્સ પણ ગણો — ફક્ત આગળથી અંદાજ ન મારો.',
          hi: 'पीछे की लाइन में रखे ड्रम या बॉक्स भी गिनें — केवल सामने से अंदाजा न लगाएं।',
          en: 'Count full rows including back pallets—never estimate from the front row.',
        },
        dontAction: {
          gu: 'QC Pending કે Rejected માલને સારા ઉપલબ્ધ સ્ટોકમાં સાથે ન ગણો.',
          hi: 'QC Pending या Rejected माल को अच्छे उपलब्ध स्टॉक के साथ न गिनें।',
          en: 'Do not mix QC Pending or Rejected items into Available Good Stock counts.',
        },
        odooNote: {
          gu: 'Odoo માં Inventory → Reporting → Locations માં દરેક રેકનો સ્ટોક અલગ દેખાય છે.',
          hi: 'Odoo में Inventory → Reporting → Locations में हर रैक का स्टॉक अलग दिखता है।',
          en: 'Odoo tracks stock separately for every warehouse location and batch.',
        },
        imageUrl: '/src/assets/images/warehouse_stock_1797384313766.jpg',
        visualKey: 'stock-count',
      },
      {
        stepNumber: 2,
        title: {
          gu: 'સ્ટોકનો તફાવત (Stock Mismatch) સમજો',
          hi: 'स्टॉक का अंतर (Stock Mismatch) समझें',
          en: '2. Understand & Verify Stock Mismatch',
        },
        explanation: {
          gu: 'ધારો કે Odoo માં ૪૦ ડ્રમ દેખાય છે પણ રેક પર ૩૮ ડ્રમ જ છે — આને "Stock Mismatch" કહેવાય. ગભરાયા વગર ફરીથી ગણતરી કરો અને બાજુના રેક કે ઇશ્યૂ સ્લિપ તપાસો.',
          hi: 'मान लें कि Odoo में 40 ड्रम दिखते हैं लेकिन रैक पर 38 ड्रम ही हैं — इसे "Stock Mismatch" कहते हैं। घबराए बिना दोबारा गिनती करें और पास की रैक या इश्यू पर्ची जांचें।',
          en: 'When physical count (e.g., 38 drums) differs from Odoo book stock (40 drums), that is a Stock Mismatch. Recount carefully and check if a recent issue slip is pending entry.',
        },
        doAction: {
          gu: 'તફાવત દેખાય તો બીજી વાર શાંતિથી ગણતરી (Recount) કરો.',
          hi: 'अंतर दिखे तो दूसरी बार शांति से दोबारा गिनती (Recount) करें।',
          en: 'Always recount once more and check pending issue/return slips.',
        },
        dontAction: {
          gu: 'ભૂલ છુપાવવા માટે ખોટી સંખ્યા લખશો નહીં.',
          hi: 'गलती छुपाने के लिए गलत संख्या न लिखें।',
          en: 'Never falsify count numbers to make them match Odoo.',
        },
        odooNote: {
          gu: 'સાચો તફાવત જણાવવાથી જ પ્રોડક્શન બંધ થતું અટકી શકે છે.',
          hi: 'सही अंतर बताने से ही प्रोडक्शन बंद होने से बच सकता है।',
          en: 'Honest discrepancy reporting prevents unexpected stockouts during production.',
        },
        imageUrl: '/src/assets/images/stock_mismatch_recount_1797470599779.jpg',
        visualKey: 'stock-mismatch',
      },
      {
        stepNumber: 3,
        title: {
          gu: 'તફાવતનો રિપોર્ટ કરો અને અધિકૃત Odoo Adjustment સમજો',
          hi: 'अंतर की रिपोर्ट करें और अधिकृत Odoo Adjustment समझें',
          en: '3. Report Discrepancies & Authorized Odoo Adjustment',
        },
        explanation: {
          gu: 'તફાવત પાકો થાય એટલે ગણતરીની શીટ સુપરવાઇઝરને આપો. સુપરવાઇઝર કારણ તપાસશે અને ફક્ત અધિકૃત મેનેજર/સુપરવાઇઝર જ Odoo માં "Inventory Adjustment" કરશે.',
          hi: 'अंतर पक्का होने पर गिनती की शीट सुपरवाइज़र को दें। सुपरवाइज़र कारण जांचेंगे और केवल अधिकृत मैनेजर/सुपरवाइज़र ही Odoo में "Inventory Adjustment" करेंगे।',
          en: 'Submit your discrepancy count sheet to the Supervisor. Only authorized supervisors/managers can investigate and apply an Inventory Adjustment in Odoo.',
        },
        doAction: {
          gu: 'સાચી ગણતરી લખીને સુપરવાઇઝરને રિપોર્ટ કરો.',
          hi: 'सही गिनती लिखकर सुपरवाइज़र को रिपोर्ट करें।',
          en: 'Write the true physical count and escalate discrepancies to the Supervisor.',
        },
        dontAction: {
          gu: 'કોઈ પણ કર્મચારી અધિકાર વગર Odoo માં Inventory Adjustment કરી શકતો નથી.',
          hi: 'कोई भी कर्मचारी बिना अधिकार के Odoo में Inventory Adjustment नहीं कर सकता।',
          en: 'No warehouse worker may apply Inventory Adjustments without authorization.',
        },
        odooNote: {
          gu: 'Odoo માં Inventory Adjustments પર ઓડિટ લોગ રહે છે — કોણે, ક્યારે અને કેમ સ્ટોક બદલ્યો તે નોંધાય છે.',
          hi: 'Odoo में Inventory Adjustments का ऑडिट लॉग रहता है — किसने, कब और क्यों स्टॉक बदला।',
          en: 'Odoo logs every Inventory Adjustment with user, timestamp, and reason for audit compliance.',
        },
        imageUrl: '/src/assets/images/warehouse_stock_1797384313766.jpg',
        visualKey: 'stock-report',
      },
    ],
    mistakeScenario: {
      title: {
        gu: 'ભૂલ ઓળખો: સ્ટોક તફાવત છુપાવવો',
        hi: 'गलती पहचानें: स्टॉक का अंतर छुपाना',
        en: 'Spot the Mistake: Hiding a Stock Discrepancy',
      },
      situation: {
        gu: 'સ્ટોક ગણતરી સમયે Odoo શીટમાં Flip-Top Caps ના ૫૦ બોક્સ લખ્યા હતા, પણ રેક પર ૪૬ બોક્સ જ મળ્યા. કર્મચારીએ ડરના માર્યા શીટ પર ૫૦ લખી દીધા.',
        hi: 'स्टॉक गिनती के समय Odoo शीट में Flip-Top Caps के 50 बॉक्स लिखे थे, लेकिन रैक पर 46 बॉक्स ही मिले। कर्मचारी ने डर के मारे शीट पर 50 लिख दिए।',
        en: 'During stock count, the Odoo sheet listed 50 cartons of Flip-Top Caps, but only 46 were physically on the rack. Afraid of trouble, the worker wrote 50 on the sheet.',
      },
      question: {
        gu: 'સાચું કામ શું કરવું જોઈએ?',
        hi: 'सही काम क्या करना चाहिए?',
        en: 'What should the worker have done?',
      },
      options: [
        {
          id: 'a',
          label: {
            gu: 'ફરીથી ગણતરી કરીને સાચી સંખ્યા ૪૬ લખવી અને સુપરવાઇઝરને જાણ કરવી જેથી કારણ શોધી શકાય',
            hi: 'दोबारा गिनती करके सही संख्या 46 लिखना और सुपरवाइज़र को बताना ताकि कारण पता चल सके',
            en: 'Recount, record the honest count (46), and report to the supervisor to investigate',
          },
          isCorrect: true,
          feedback: {
            gu: 'બિલકુલ સાચું! કદાચ ૪ બોક્સની ઇશ્યૂ એન્ટ્રી બાકી હશે. સાચો રિપોર્ટ કરવાથી જ સમયસર માલ મંગાવી શકાય.',
            hi: 'बिल्कुल सही! शायद 4 बॉक्स की इश्यू एंट्री बाकी होगी। सही रिपोर्ट करने से ही समय पर माल मंगाया जा सकता है।',
            en: 'Correct! Maybe 4 cartons had a pending issue slip. Honest reporting protects production from stockouts.',
          },
        },
        {
          id: 'b',
          label: {
            gu: '૫૦ લખી દેવા જેથી કોઈ પૂછપરછ ન થાય',
            hi: '50 लिख देना ताकि कोई पूछताछ न हो',
            en: 'Write 50 so nobody asks questions',
          },
          isCorrect: false,
          feedback: {
            gu: 'ખોટું! આનાથી બીજા દિવસે પેકિંગ લાઇન ઢાંકણા વગર બંધ પડી જશે.',
            hi: 'गलत! इससे अगले दिन पैकिंग लाइन ढक्कन के बिना बंद पड़ जाएगी।',
            en: 'Wrong! Hiding a shortage causes sudden packing line shutdowns the next day.',
          },
        },
      ],
    },
    quiz: [
      {
        id: 'stk-q1',
        question: {
          gu: 'ભૌતિક સ્ટોક (૩૮) અને Odoo સ્ટોક (૪૦) અલગ હોય તેને શું કહેવાય?',
          hi: 'भौतिक स्टॉक (38) और Odoo स्टॉक (40) अलग होने को क्या कहते हैं?',
          en: 'What is it called when physical count (38) differs from Odoo stock (40)?',
        },
        options: [
          { id: 'a', text: { gu: 'Stock Mismatch (સ્ટોક તફાવત)', hi: 'Stock Mismatch (स्टॉक अंतर)', en: 'Stock Mismatch / Discrepancy' } },
          { id: 'b', text: { gu: 'Putaway', hi: 'Putaway', en: 'Putaway' } },
          { id: 'c', text: { gu: 'QC Approval', hi: 'QC Approval', en: 'QC Approval' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'ભૌતિક અને સિસ્ટમ સ્ટોક વચ્ચેના ફેરને Stock Mismatch કહેવાય છે.',
          hi: 'भौतिक और सिस्टम स्टॉक के फर्क को Stock Mismatch कहते हैं।',
          en: 'A difference between physical and Odoo stock is a Stock Mismatch.',
        },
      },
      {
        id: 'stk-q2',
        question: {
          gu: 'Odoo માં Inventory Adjustment કરવાની પરમિશન કોની પાસે હોય છે?',
          hi: 'Odoo में Inventory Adjustment करने की अनुमति किसके पास होती है?',
          en: 'Who is authorized to perform Inventory Adjustments in Odoo?',
        },
        options: [
          { id: 'a', text: { gu: 'કોઈ પણ હેલ્પર', hi: 'कोई भी हेल्पर', en: 'Any helper' } },
          { id: 'b', text: { gu: 'ફક્ત અધિકૃત સુપરવાઇઝર / મેનેજર', hi: 'केवल अधिकृत सुपरवाइज़र / मैनेजर', en: 'Only Authorized Supervisor / Manager' } },
          { id: 'c', text: { gu: 'સિક્યુરિટી ગાર્ડ', hi: 'सिक्योरिटी गार्ड', en: 'Security guard' } },
        ],
        correctOptionId: 'b',
        explanation: {
          gu: 'સ્ટોકમાં ફેરફાર ફક્ત અધિકૃત સુપરવાઇઝર કે મેનેજર જ કરી શકે.',
          hi: 'स्टॉक में बदलाव केवल अधिकृत सुपरवाइज़र या मैनेजर ही कर सकते हैं।',
          en: 'Only authorized supervisors/managers may execute Inventory Adjustments.',
        },
      },
      {
        id: 'stk-q3',
        question: {
          gu: 'સ્ટોક તફાવત દેખાય ત્યારે પહેલું પગલું શું કરવું?',
          hi: 'स्टॉक अंतर दिखने पर पहला कदम क्या उठाना चाहिए?',
          en: 'What is the first step when you spot a stock mismatch?',
        },
        options: [
          { id: 'a', text: { gu: 'શાંતિથી ફરી ગણતરી (Recount) કરવી અને સુપરવાઇઝરને જાણ કરવી', hi: 'शांति से दोबारा गिनती (Recount) करना और सुपरवाइज़र को बताना', en: 'Recount carefully and report to Supervisor' } },
          { id: 'b', text: { gu: 'કાગળ ફાડી નાખવો', hi: 'कागज फाड़ देना', en: 'Throw away the count sheet' } },
          { id: 'c', text: { gu: 'જાતે સિસ્ટમમાં સંખ્યા બદલી નાખવી', hi: 'खुद सिस्टम में संख्या बदल देना', en: 'Change the number in Odoo yourself' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'ફરી ગણતરી કરીને સાચી માહિતી સુપરવાઇઝરને આપવી.',
          hi: 'दोबारा गिनती करके सही जानकारी सुपरवाइज़र को दें।',
          en: 'Recount to confirm and immediately report to the Supervisor.',
        },
      },
      {
        id: 'stk-q4',
        question: {
          gu: 'સ્ટોક ગણતી વખતે Rejected (લાલ ટેગ) માલને સારા સ્ટોકમાં ગણવો જોઈએ?',
          hi: 'स्टॉक गिनते समय Rejected (लाल टैग) माल को अच्छे स्टॉक में गिनना चाहिए?',
          en: 'Should Rejected (Red Tag) items be counted inside Good Available Stock?',
        },
        options: [
          { id: 'a', text: { gu: 'ના, Rejected માલની ગણતરી અલગ લોકેશનમાં થાય છે', hi: 'नहीं, Rejected माल की गिनती अलग लोकेशन में होती है', en: 'No, Rejected stock is counted separately in its own location' } },
          { id: 'b', text: { gu: 'હા, બધું ભેગું ગણવું', hi: 'हां, सब एक साथ गिनना चाहिए', en: 'Yes, count everything together' } },
          { id: 'c', text: { gu: 'Rejected માલ ગણવો જ નહીં', hi: 'Rejected माल गिनना ही नहीं चाहिए', en: 'Never count rejected stock at all' } },
        ],
        correctOptionId: 'a',
        explanation: {
          gu: 'દરેક લોકેશન (Good Stock, QC Pending, Rejected) ની ગણતરી અલગ થાય છે.',
          hi: 'हर लोकेशन (Good Stock, QC Pending, Rejected) की गिनती अलग होती है।',
          en: 'Each location (Good, QC Pending, Rejected) must be counted separately.',
        },
      },
    ],
    practicalChecklistItems: [
      { gu: 'પ્રોડક્ટ કોડ, બેચ અને રેક લોકેશન સાચી રીતે ઓળખ્યા', hi: 'प्रोडक्ट कोड, बैच और रैक लोकेशन सही से पहचाने', en: 'Correctly identified product code, batch, and rack location' },
      { gu: 'ભૌતિક સ્ટોકની સાચી અને સંપૂર્ણ ગણતરી કરી', hi: 'भौतिक स्टॉक की सही और पूरी गिनती की', en: 'Performed accurate full physical stock count' },
      { gu: 'સ્ટોક તફાવત (Mismatch) ઓળખીને ફરી ગણતરી કરી', hi: 'स्टॉक अंतर (Mismatch) पहचानकर दोबारा गिनती की', en: 'Identified stock discrepancy and verified by recounting' },
      { gu: 'તફાવતનો સાચો રિપોર્ટ સુપરવાઇઝરને આપ્યો (જાતે બદલાવ ન કર્યો)', hi: 'अंतर की सही रिपोर्ट सुपरवाइज़र को दी (खुद बदलाव नहीं किया)', en: 'Reported discrepancy honestly for authorized Odoo Inventory Adjustment' },
    ],
  },
];

export function getModuleById(id: string): TrainingModule {
  return TRAINING_MODULES.find((m) => m.id === id) || TRAINING_MODULES[0];
}
