# General civic, welfare, digital, legal & everyday citizen Q&A knowledge base (keyless mode)
# Covers en, hi, te, ta, kn, ml, bn, mr

CIVIC_TOPICS = [
    {
        "id": "greeting",
        "keywords": {
            "hello", "hi", "hey", "namaste", "namaskaram", "vanakkam", "who are you",
            "what can you do", "help me", "సహాయం", "నమస్కారం", "నువ్వు ఎవరు", "नमस्ते",
            "आप कौन", "क्या कर सकते", "मदद", "வணக்கம்", "ನಮಸ್ಕಾರ", "നമസ്കാരം", "নমস্কার", "नमस्कार",
        },
        "replies": {
            "en": "Hello! I am JANSAHAYAK. I can help you discover government welfare schemes, check eligibility, understand documents like Aadhaar, DBT, PAN, or Ration Card, and answer everyday civic, banking, cyber-safety, and helpline questions. Ask me anything in your language!",
            "hi": "नमस्ते! मैं जनसहायक हूँ। मैं आपको सरकारी कल्याण योजनाएं खोजने, पात्रता जांचने, आधार, DBT, पैन या राशन कार्ड जैसे दस्तावेज़ समझने और रोज़मर्रा के नागरिक, बैंकिंग व हेल्पलाइन सवालों के जवाब देने में मदद कर सकता हूँ। आप अपनी भाषा में कुछ भी पूछें!",
            "te": "నమస్కారం! నేను జనసహాయక్. ప్రభుత్వ సంక్షేమ పథకాలు, అర్హత తనిఖీ, ఆధార్, DBT, రేషన్ కార్డు, బ్యాంక్, సైబర్ భద్రత మరియు హెల్ప్‌లైన్ వివరాల గురించి మీ భాషలో ఏదైనా అడగండి. నేను సహాయం చేస్తాను!",
            "ta": "வணக்கம்! நான் ஜனசஹாயக். அரசு நலத்திட்டங்கள், தகுதி சரிபார்ப்பு, ஆதார், ரேஷன் கார்டு, வங்கி மற்றும் உதவி எண்கள் பற்றி உங்கள் மொழியில் எதையும் கேளுங்கள்.",
            "kn": "ನಮಸ್ಕಾರ! ನಾನು ಜನಸಹಾಯಕ್. ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಅರ್ಹತೆ, ಆಧಾರ್, ರೇಷನ್ ಕಾರ್ಡ್, ಬ್ಯಾಂಕ್ ಮತ್ತು ಸಹಾಯವಾಣಿ ಬಗ್ಗೆ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ.",
            "ml": "നമസ്കാരം! ഞാൻ ജനസഹായക്. സർക്കാർ പദ്ധതികൾ, യോഗ്യത, ആധാർ, റേഷൻ കാർഡ്, ബാങ്ക്, ഹെൽപ്പ്‌ലൈൻ എന്നിവയെക്കുറിച്ച് നിങ്ങളുടെ ഭാഷയിൽ എന്തും ചോദിക്കാം.",
            "bn": "নমস্কার! আমি জনসহায়ক। সরকারি প্রকল্প, যোগ্যতা, আধার, রেশন কার্ড, ব্যাংক এবং হেল্পলাইন সম্পর্কে আপনার ভাষায় যেকোনো প্রশ্ন করুন।",
            "mr": "नमस्कार! मी जनसहायक आहे. सरकारी योजना, पात्रता, आधार, रेशन कार्ड, बँक आणि हेल्पलाइनबद्दल तुमच्या भाषेत काहीही विचारा.",
        },
    },
    {
        "id": "aadhaar_dbt",
        "keywords": {
            "dbt", "seeding", "npci", "bank link", "aadhaar link", "ifsc", "aadhar", "aadhaar update",
            "ఆధార్", "బ్యాంక్", "సీడింగ్", "आधार", "सीडिंग", "एनपीसीआई", "ஆதார்", "ಆಧಾರ್", "ആധാർ", "আধার",
        },
        "replies": {
            "en": "Aadhaar DBT seeding links your Aadhaar to your bank account via NPCI so welfare money arrives directly without middlemen. Visit your bank branch with your Aadhaar card and passbook and ask for 'NPCI Aadhaar DBT mapping'. Never share your OTP or UPI PIN.",
            "hi": "आधार DBT सीडिंग आपके आधार को NPCI के माध्यम से बैंक खाते से जोड़ती है ताकि योजना का पैसा सीधे खाते में आए। अपनी बैंक शाखा में आधार कार्ड और पासबुक लेकर जाएं और 'NPCI Aadhaar DBT लिंक' करने को कहें। कभी भी OTP या UPI PIN साझा न करें।",
            "te": "ఆధార్ DBT సీడింగ్ ద్వారా మీ ఆధార్ మరియు బ్యాంక్ ఖాతా NPCI తో లింక్ అవుతాయి, తద్వారా పథకం డబ్బు నేరుగా మీ ఖాతాలో జమ అవుతుంది. మీ ఆధార్ కార్డు మరియు పాస్‌బుక్‌తో బ్యాంక్ బ్రాంచ్‌కు వెళ్లి 'NPCI Aadhaar DBT seeding' చేయమని అడగండి. ఎప్పుడೂ OTP లేదా UPI PIN చెప్పకండి.",
            "ta": "ஆதார் DBT இணைப்பு மூலம் நலத்திட்டப் பணம் நேரடியாக வங்கி கணக்கில் வரும். ஆதார் மற்றும் வங்கி பாஸ்புக்குடன் வங்கிக்குச் சென்று NPCI Aadhaar seeding செய்யவும்.",
            "kn": "ಆಧಾರ್ DBT ಸೀಡಿಂಗ್ ಮೂಲಕ ಹಣ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುತ್ತದೆ. ಆಧಾರ್ ಮತ್ತು ಪಾಸ್‌ಬುಕ್‌ನೊಂದಿಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಭೇಟಿ ನೀಡಿ NPCI ಮ್ಯಾಪಿಂಗ್ ಮಾಡಿಸಿ.",
            "ml": "ആധാർ DBT സീഡിംഗ് വഴി ആനുകൂല്യങ്ങൾ നേരിട്ട് ബാങ്ക് അക്കൗണ്ടിൽ എത്തും. ആധാറും പാസ്ബുക്കുമായി ബാങ്കിൽ പോയി NPCI ലിങ്ക് ചെയ്യുക.",
            "bn": "আধার DBT সিডিং-এর মাধ্যমে টাকা সরাসরি ব্যাংক অ্যাকাউন্টে আসে। আধার ও পাসবুক নিয়ে ব্যাংকে গিয়ে NPCI লিংক করুন।",
            "mr": "आधार DBT सीडिंगमुळे पैसे थेट बँक खात्यात येतात. आधार आणि पासबुक घेऊन बँकेत जा आणि NPCI मॅपिंग करून घ्या.",
        },
    },
    {
        "id": "income_caste_cert",
        "keywords": {
            "income certificate", "caste certificate", "birth certificate", "death certificate", "residence",
            "domicile", "meeseva", "tehsil", "tahsildar", "mro", "ఆదాయ", "కులం", "జనన", "మీసేవ",
            "आय प्रमाण", "जाति प्रमाण", "निवास प्रमाण", "जन्म प्रमाण", "வருமான", "சாதி", "ಆದಾಯ", "ജാതി", "আয়", "उत्पन्न", "जात",
        },
        "replies": {
            "en": "Income, Caste, Residence, Birth, and Death certificates are issued by your state Revenue / Tehsildar / Municipal office via Common Service Centres (CSC), MeeSeva, or e-District portals. Carry your Aadhaar card, Ration Card, and a passport photo.",
            "hi": "आय, जाति, निवास, जन्म और मृत्यु प्रमाण पत्र तहसीलदार / राजस्व / नगर पालिका कार्यालय द्वारा कॉमन सर्विस सेंटर (CSC) या ई-डिस्ट्रिक्ट पोर्टल से बनते हैं। इसके लिए आधार कार्ड, राशन कार्ड और फोटो साथ ले जाएं।",
            "te": "ఆదాయ, కుల, నివాస, జనన మరియు మరణ ధృవీకరణ పత్రాలు మీసేవ (MeeSeva), CSC లేదా తహశీల్దార్ (MRO) కార్యాలయం ద్వారా జారీ చేయబడతాయి. ఆధార్ కార్డు, రేషన్ కార్డు మరియు ఫోటో తీసుకెళ్లండి.",
            "ta": "வருமானம், சாதி, இருப்பிட மற்றும் பிறப்புச் சான்றிதழ்கள் e-Sevai / CSC மையம் வழியாக வட்டாட்சியர் அலுவலகத்தில் வழங்கப்படும்.",
            "kn": "ಆದಾಯ, ಜಾತಿ ಮತ್ತು ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ನಾಡಕಚೇರಿ ಅಥವಾ CSC ಮೂಲಕ ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿಯಿಂದ ಪಡೆಯಬಹುದು.",
            "ml": "വരുമാന, ജാതി, ജനന സർട്ടിഫിക്കറ്റുകൾ അക്ഷയ കേന്ദ്രം (Akshaya / CSC) വഴി വില്ലേജ്/താലൂക്ക് ഓഫീസിൽ നിന്ന് ലഭിക്കും.",
            "bn": "আয়, জাতিগত ও জন্ম শংসাপত্র বিডিও (BDO) অফিস এবং CSC-র মাধ্যমে পাওয়া যায়।",
            "mr": "उत्पन्न, जात, रहिवासी व जन्म प्रमाणपत्र महा-ई-सेवा / CSC केंद्राद्वारे तहसीलदार कार्यालयातून मिळते.",
        },
    },
    {
        "id": "ekyc_rejection",
        "keywords": {
            "ekyc", "e-kyc", "rejected", "pending", "not received", "stopped", "installment", "biometric",
            "ఆగిపోయింది", "పెండింగ్", "రాలేదు", "తిరస్కరించబడింది", "रुक गया", "क्यों नहीं आया", "अस्वीकृत",
        },
        "replies": {
            "en": "Most scheme delays or rejections happen due to: (1) incomplete Aadhaar e-KYC, (2) bank account not seeded with NPCI DBT, or (3) name/age mismatch between Aadhaar and Ration/Land records. Check your status on the Tracker page or visit a CSC with Aadhaar and passbook.",
            "hi": "अधिकांश योजनाओं में देरी या अस्वीकृति के 3 मुख्य कारण हैं: (1) आधार e-KYC अधूरा होना, (2) बैंक खाते में NPCI DBT लिंक न होना, या (3) आधार और राशन/जमीन रिकॉर्ड में नाम की गलती। ट्रैकर पेज देखें या CSC पर जाएं।",
            "te": "పథకాల డబ్బు ఆగిపోవడానికి లేదా తిరస్కరణకు 3 ప్రధాన కారణాలు: (1) ఆధార్ e-KYC పూర్తి కాకపోవడం, (2) బ్యాంక్ ఖాతాకు NPCI DBT లింక్ లేకపోవడం, (3) ఆధార్ మరియు రేషన్/భూమి రికార్డులలో పేరు తేడా ఉండటం. వివరాల కోసం CSC ని సందర్శించండి.",
            "ta": "பெரும்பாலான திட்டத் தாமதங்களுக்கு e-KYC நிலுவை, வங்கி ஆதார் இணைப்பு இல்லாதது அல்லது பெயர் வித்தியாசம் காரணமாகும். அருகிலுள்ள CSC மையத்தில் சரிபார்க்கவும்.",
            "kn": "ಹೆಚ್ಚಿನ ವಿಳಂಬಕ್ಕೆ e-KYC ಬಾಕಿ, ಬ್ಯಾಂಕ್ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಇಲ್ಲದಿರುವುದು ಅಥವಾ ಹೆಸರಿನ ವ್ಯತ್ಯಾಸ ಕಾರಣವಾಗಿರುತ್ತದೆ.",
            "ml": "പലപ്പോഴും e-KYC പൂർത്തിയാകാത്തതോ ബാങ്ക് ആധാർ ലിങ്ക് ഇല്ലാത്തതോ പേരിലെ വ്യത്യാസമോ ആണ് കാലതാമസത്തിന് കാരണം.",
            "bn": "বেশিরভাগ ক্ষেত্রে e-KYC বাকি থাকা, ব্যাংক-আধার লিঙ্ক না থাকা বা নামের বানান ভুলের কারণে টাকা আটকে যায়।",
            "mr": "बऱ्याचदा e-KYC अपूर्ण असणे, बँक-आधार लिंक नसणे किंवा नावातील तफावतीमुळे पैसे अडकतात.",
        },
    },
    {
        "id": "pan_voter_passport",
        "keywords": {
            "pan card", "pan", "voter id", "voter", "epic", "passport", "driving license", "dl", "parivahan",
            "पैन कार्ड", "वोटर", "मतदाता", "पासपोर्ट", "ड्राइविंग", "పాన్ కార్డు", "ఓటర్", "పాస్‌పోర్ట్", "డ్రైవింగ్",
            "பான்", "வாக்காளர்", "ಪ್ಯಾನ್", "ಮತದಾರ", "പാൻ", "വോട്ടർ", "প্যান", "ভোটার", "पॅन", "मतदार",
        },
        "replies": {
            "en": "Key citizen IDs: (1) PAN Card: apply at NSDL/UTIITSL or CSC with Aadhaar. (2) Voter ID (EPIC): register free on voters.eci.gov.in (Form 6). (3) Driving License: apply on parivahan.gov.in. (4) Passport: passportindia.gov.in. Never pay extra to middlemen.",
            "hi": "मुख्य पहचान पत्र: (1) पैन कार्ड: NSDL/UTIITSL या CSC से आधार द्वारा बनवाएं। (2) वोटर आईडी: voters.eci.gov.in पर फॉर्म 6 से मुफ्त बनवाएं। (3) ड्राइविंग लाइसेंस: parivahan.gov.in पर आवेदन करें। (4) पासपोर्ट: passportindia.gov.in देखें।",
            "te": "ముఖ్యమైన గుర్తింపు కార్డులు: (1) పాన్ కార్డు (PAN): NSDL/UTIITSL లేదా CSC ద్వారా ఆధార్‌తో దరఖాస్తు చేయండి. (2) ఓటర్ ఐడి: voters.eci.gov.in లో ఉచితంగా ఫారం 6 నింపండి. (3) డ్రైవింగ్ లైసెన్స్: parivahan.gov.in. (4) పాస్‌పోర్ట్: passportindia.gov.in. మధ్యవర్తులకు డబ్బు ఇవ్వకండి.",
            "ta": "PAN கார்டுக்கு NSDL/CSC, வாக்காளர் அட்டைக்கு voters.eci.gov.in (Form 6), ஓட்டுநர் உரிமத்திற்கு parivahan.gov.in ஆகிய அதிகாரப்பூர்வ தளங்களில் விண்ணப்பிக்கவும்.",
            "kn": "ಪ್ಯಾನ್ ಕಾರ್ಡ್‌ಗೆ NSDL/CSC, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿಗೆ voters.eci.gov.in ಮತ್ತು ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್‌ಗೆ parivahan.gov.in ಬಳಸಿ.",
            "ml": "പാൻ കാർഡിന് NSDL/CSC, വോട്ടർ ഐഡിക്ക് voters.eci.gov.in, ഡ്രൈവിംഗ് ലൈസൻസിന് parivahan.gov.in എന്നിവ വഴി അപേക്ഷിക്കാം.",
            "bn": "প্যান কার্ডের জন্য NSDL/CSC, ভোটার আইডির জন্য voters.eci.gov.in এবং ড্রাইভিং লাইসেন্সের জন্য parivahan.gov.in ব্যবহার করুন।",
            "mr": "पॅन कार्डसाठी NSDL/CSC, मतदार ओळखपत्रासाठी voters.eci.gov.in आणि ड्रायव्हिंग लायसन्ससाठी parivahan.gov.in वापरा.",
        },
    },
    {
        "id": "bank_jandhan_upi",
        "keywords": {
            "bank account", "jan dhan", "pmjdy", "zero balance", "upi", "pin", "atm", "passbook", "rupay",
            "बैंक खाता", "जन धन", "यूपीआई", "బ్యాంక్ ఖాతా", "జన్ ధన్", "యూపీఐ", "జీరో బ్యాలెన్స్",
            "வங்கி கணக்கு", "ಬ್ಯಾಂಕ್ ಖಾತೆ", "ബാങ്ക് അക്കൗണ്ട്", "ব্যাংক অ্যাকাউন্ট", "बँक खाते",
        },
        "replies": {
            "en": "Under PM Jan Dhan Yojana (PMJDY), any Indian citizen can open a zero-balance bank account with Aadhaar & photo at any bank branch or Bank Mitra, getting a free RuPay card and ₹2 lakh accident cover. For UPI, never share your PIN or scan a QR code to 'receive' money.",
            "hi": "पीएम जन धन योजना (PMJDY) के तहत कोई भी नागरिक आधार और फोटो से किसी भी बैंक या बैंक मित्र के पास जीरो-बैलेंस खाता खुलवा सकता है (मुफ्त RuPay कार्ड और ₹2 लाख दुर्घटना बीमा सहित)। UPI में पैसे पाने के लिए कभी भी PIN न डालें।",
            "te": "పీఎం జన్ ధన్ యోజన (PMJDY) కింద ఆధార్ మరియు ఫోటోతో ఏ బ్యాంకులోనైనా జీరో బ్యాలెన్స్ ఖాతా తెరవవచ్చు. ఉచిత RuPay కార్డు మరియు ₹2 లక్షల ప్రమాద బీమా లభిస్తుంది. UPI ద్వారా డబ్బు రావడానికి ఎప్పుడూ PIN ఎంటర్ చేయకండి.",
            "ta": "பிரதமர் ஜன் தன் திட்டத்தில் ஆதார் மற்றும் புகைப்படத்துடன் பூஜ்ஜிய இருப்பு வங்கி கணக்கு தொடங்கலாம். பணம் பெற எப்போதும் UPI PIN உள்ளிடத் தேவையில்லை.",
            "kn": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ್ ಧನ್ ಯೋಜನೆಯಡಿ ಆಧಾರ್ ಮತ್ತು ಫೋಟೋದೊಂದಿಗೆ ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಬಹುದು. ಹಣ ಪಡೆಯಲು UPI PIN ಹಾಕಬೇಡಿ.",
            "ml": "ജൻ ധൻ യോജന പ്രകാരം ആധാറും ഫോട്ടോയും ഉപയോഗിച്ച് സീറോ ബാലൻസ് ബാങ്ക് അക്കൗണ്ട് തുടങ്ങാം. പണം ലഭിക്കാൻ UPI PIN നൽകേണ്ടതില്ല.",
            "bn": "প্রধানমন্ত্রী জন ধন যোজনায় আধার ও ছবি দিয়ে জিরো ব্যালেন্স ব্যাংক অ্যাকাউন্ট খোলা যায়। টাকা পাওয়ার জন্য কখনোই UPI PIN দেবেন না।",
            "mr": "पीएम जन धन योजनेअंतर्गत आधार आणि फोटोसह झिरो बॅलन्स बँक खाते उघडता येते. पैसे मिळवण्यासाठी कधीही UPI PIN टाकू नका.",
        },
    },
    {
        "id": "cyber_fraud",
        "keywords": {
            "scam", "fraud", "cyber", "otp", "hacked", "fake call", "1930", "money stolen", "phishing",
            "धोखाधड़ी", "फ्रॉड", "साइबर", "ठगी", "ओटीपी", "మోసం", "సైబర్", "డబ్బు పోయింది", "ఓటీపీ",
            "மோசடி", "சைபர்", "ವಂಚನೆ", "ಸೈಬರ್", "തട്ടിപ്പ്", "പ്രতারণা", "फसवणूक",
        },
        "replies": {
            "en": "CYBER SAFETY ALERT: Never share OTP, UPI PIN, ATM CVV, or click unknown links. No government officer asks for OTP or money to release scheme funds. If you lost money to online fraud, immediately call 1930 or report at cybercrime.gov.in.",
            "hi": "साइबर सुरक्षा चेतावनी: कभी भी OTP, UPI PIN या ATM CVV साझा न करें। कोई भी सरकारी अधिकारी योजना के पैसे देने के लिए OTP या पैसे नहीं मांगता। ऑनलाइन ठगी होने पर तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत दर्ज करें।",
            "te": "సైబర్ భద్రత హెచ్చరిక: ఎప్పుడూ OTP, UPI PIN లేదా ATM వివరాలు చెప్పకండి. ఏ ప్రభుత్వ అధికారి పథకం డబ్బు కోసం OTP అడగరు. ఆన్‌లైన్ మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి లేదా cybercrime.gov.in లో ఫిర్యాదు చేయండి.",
            "ta": "சைபர் பாதுகாப்பு: OTP அல்லது UPI PIN-ஐ யாருக்கும் சொல்லாதீர்கள். ஆன்லைன் மோசடி நடந்தால் உடனே 1930 என்ற எண்ணிற்கு அழைக்கவும் அல்லது cybercrime.gov.in-ல் புகார் செய்யவும்.",
            "kn": "ಸೈಬರ್ ಎಚ್ಚರಿಕೆ: OTP ಅಥವಾ UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಆನ್‌ಲೈನ್ ವಂಚನೆಯಾದರೆ ತಕ್ಷಣ 1930 ಕ್ಕೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ.",
            "ml": "സൈബർ സുരക്ഷ: ഒരിക്കലും OTP അല്ലെങ്കിൽ UPI PIN പങ്കിടരുത്. തട്ടിപ്പ് നടന്നാൽ ഉടൻ 1930-ൽ വിളിക്കുക അല്ലെങ്കിൽ cybercrime.gov.in-ൽ പരാതിപ്പെടുക.",
            "bn": "সাইবার সতর্কতা: কখনোই OTP বা UPI PIN শেয়ার করবেন না। প্রতারণার শিকার হলে সাথে সাথে 1930 নম্বরে কল করুন বা cybercrime.gov.in-এ অভিযোগ করুন।",
            "mr": "सायबर सुरक्षा: कधीही OTP किंवा UPI PIN शेअर करू नका. ऑनलाइन फसवणूक झाल्यास ताबडतोब 1930 वर कॉल करा किंवा cybercrime.gov.in वर तक्रार नोंदवा.",
        },
    },
    {
        "id": "emergency_police",
        "keywords": {
            "emergency", "police", "fir", "ambulance", "112", "108", "100", "fire", "accident",
            "पुलिस", "आपातकाल", "एम्बुलेंस", "एफआईआर", "పోలీసు", "అత్యవసర", "అంబులెన్స్", "ప్రమాదం",
            "காவல்துறை", "ஆம்புலன்ஸ்", "ಪೊಲೀಸ್", "ಆಂಬ್ಯುಲೆನ್ಸ್", "പോലീസ്", "ആംബുലൻസ്", "পুলিশ", "अॅम्ब्युलन्स",
        },
        "replies": {
            "en": "India Emergency Helplines (Free 24x7): Dial 112 for Police/Fire/Emergency, 108 for Ambulance, 101 for Fire, 1098 for Childline, 181 for Women Helpline, and 1930 for Cyber Fraud.",
            "hi": "भारत आपातकालीन हेल्पलाइन (24x7 मुफ्त): पुलिस/आपातकाल के लिए 112, एम्बुलेंस के लिए 108, आग के लिए 101, चाइल्डलाइन 1098, महिला हेल्पलाइन 181 और साइबर धोखाधड़ी के लिए 1930 डायल करें।",
            "te": "భారత అత్యవసర హెల్ప్‌లైన్లు (24x7 ఉచితం): పోలీసు/అత్యవసర సహాయానికి 112, అంబులెన్స్ 108, ఫైర్ 101, చైల్డ్‌లైన్ 1098, మహిళా హెల్ప్‌లైన్ 181, సైబర్ మోసం 1930 కి కాల్ చేయండి.",
            "ta": "அவசர உதவி எண்கள் (24x7 இலவசம்): காவல்துறை/அவசரம் 112, ஆம்புலன்ஸ் 108, தீயணைப்பு 101, குழந்தைகள் 1098, பெண்கள் 181, சைபர் 1930.",
            "kn": "ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು (24x7 ಉಚಿತ): ಪೊಲೀಸ್/ತುರ್ತು 112, ಆಂಬ್ಯುಲೆನ್ಸ್ 108, ಅಗ್ನಿಶಾಮಕ 101, ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ 1098, ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181.",
            "ml": "അടിയന്തര ഹെൽപ്പ്‌ലൈൻ (24x7 സൗജന്യം): പോലീസ് 112, ആംബുലൻസ് 108, ഫയർ 101, ചൈൽഡ്‌ലൈൻ 1098, വനിതാ ഹെൽപ്പ്‌ലൈൻ 181.",
            "bn": "জরুরি হেল্পলাইন (২৪x৭ বিনামূল্যে): পুলিশ/জরুরি ১১২, অ্যাম্বুলেন্স ১০৮, দমকল ১০১, চাইল্ডলাইন ১০৯৮, মহিলা হেল্পলাইন ১৮১।",
            "mr": "आपत्कालीन हेल्पलाइन (24x7 मोफत): पोलीस 112, रुग्णवाहिका 108, अग्निशमन 101, चाइल्डलाइन 1098, महिला हेल्पलाइन 181.",
        },
    },
    {
        "id": "women_child_senior",
        "keywords": {
            "women helpline", "domestic violence", "child", "senior citizen", "elderly", "181", "1098", "14567",
            "महिला हेल्पलाइन", "बुजुर्ग", "बच्चे", "మహిళా", "వృద్ధుల", "పిల్లల",
        },
        "replies": {
            "en": "Dedicated Support Helplines: Women Helpline 181 (or 1091), Childline 1098 (for children in distress), Senior Citizen Elderline 14567 (for pension, shelter & abuse support). All are free across India.",
            "hi": "विशेष सहायता हेल्पलाइन: महिला हेल्पलाइन 181 (या 1091), चाइल्डलाइन 1098 (बच्चों की मदद के लिए), वरिष्ठ नागरिक हेल्पलाइन 14567 (बुजुर्गों की पेंशन और सुरक्षा के लिए)। ये सभी सेवाएं पूरे भारत में मुफ्त हैं।",
            "te": "ప్రత్యేక సహాయ హెల్ప్‌లైన్లు: మహిళా హెల్ప్‌లైన్ 181 (లేదా 1091), చైల్డ్‌లైన్ 1098 (పిల్లల రక్షణ కోసం), సీనియర్ సిటిజన్ ఎల్డర్‌లైన్ 14567 (వృద్ధుల పెన్షన్ మరియు రక్షణ కోసం). ఇవన్నీ ఉచితం.",
            "ta": "பெண்கள் உதவி எண் 181, குழந்தைகள் உதவி எண் 1098, மூத்த குடிமக்கள் உதவி எண் 14567. இவை அனைத்தும் இலவசம்.",
            "kn": "ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181, ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ 1098, ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯವಾಣಿ 14567. ಇವೆಲ್ಲವೂ ಉಚಿತ.",
            "ml": "വനിതാ ഹെൽപ്പ്‌ലൈൻ 181, ചൈൽഡ്‌ലൈൻ 1098, മുതിർന്ന പൗരന്മാർക്ക് 14567. ഇവയെല്ലാം സൗജന്യമാണ്.",
            "bn": "মহিলা হেল্পলাইন ১৮১, চাইল্ডলাইন ১০৯৮, প্রবীণ নাগরিক হেল্পলাইন ১৪৫৬৭। এগুলো সম্পূর্ণ বিনামূল্যে।",
            "mr": "महिला हेल्पलाइन 181, चाइल्डलाइन 1098, ज्येष्ठ नागरिक हेल्पलाइन 14567. या सर्व सेवा मोफत आहेत.",
        },
    },
    {
        "id": "crop_insurance_kcc",
        "keywords": {
            "crop insurance", "pmfby", "fasal bima", "kcc", "kisan credit", "loan", "msp", "mandi", "rain", "drought",
            "फसल बीमा", "कर्ज", "केसीसी", "మండి", "పంట బీమా", "రుణం", "పంట నష్టం", "பயிர் காப்பீடு", "ಬೆಳೆ ವಿಮೆ",
        },
        "replies": {
            "en": "For Farmers: (1) PM Fasal Bima Yojana (PMFBY) insures crops against rain, drought & pests—apply at pmfby.gov.in, bank, or CSC. (2) Kisan Credit Card (KCC) gives low-interest farm loans (effective 4% on timely repayment). Call Kisan Call Centre 1800-180-1551 (toll-free) for crop advice.",
            "hi": "किसानों के लिए: (1) पीएम फसल बीमा योजना (PMFBY) बारिश, सूखा या कीट से फसल नुकसान पर बीमा देती है—बैंक या CSC से जुड़ें। (2) किसान क्रेडिट कार्ड (KCC) से सस्ता कृषि ऋण मिलता है। खेती की सलाह के लिए किसान कॉल सेंटर 1800-180-1551 (मुफ्त) पर कॉल करें।",
            "te": "రైతుల కోసం: (1) పీఎం ఫసల్ బీమా యోజన (PMFBY) వర్షం, కరువు వల్ల పంట నష్టానికి బీమా ఇస్తుంది—బ్యాంక్ లేదా CSC లో చేరండి. (2) కిసాన్ క్రెడిట్ కార్డు (KCC) ద్వారా తక్కువ వడ్డీకి వ్యవసాయ రుణం లభిస్తుంది. పంట సలహాకు కిసాన్ కాల్ సెంటర్ 1800-180-1551 కు కాల్ చేయండి.",
            "ta": "விவசாயிகளுக்கு: பயிர் காப்பீட்டுக்கு PMFBY (வங்கி/CSC), குறைந்த வட்டி விவசாயக் கடனுக்கு KCC மற்றும் பயிர் ஆலோசனைக்கு கிசான் கால் சென்டர் 1800-180-1551-ஐ அழைக்கவும்.",
            "kn": "ರೈತರಿಗಾಗಿ: ಬೆಳೆ ವಿಮೆಗಾಗಿ PMFBY, ಕಡಿಮೆ ಬಡ್ಡಿ ಕೃಷಿ ಸಾಲಕ್ಕಾಗಿ KCC ಮತ್ತು ಸಲಹೆಗಾಗಿ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ 1800-180-1551 ಗೆ ಕರೆ ಮಾಡಿ.",
            "ml": "കർഷകർക്ക്: വിള ഇൻഷുറൻസിനായി PMFBY, കുറഞ്ഞ പലിശ കാർഷിക വായ്പയ്ക്കായി KCC, ഉപദേശത്തിനായി കിസാൻ കോൾ സെന്റർ 1800-180-1551 ഉപയോഗിക്കാം.",
            "bn": "কৃষকদের জন্য: ফসল বীমার জন্য PMFBY, কম সুদে কৃষি ঋণের জন্য KCC এবং পরামর্শের জন্য কিষাণ কল সেন্টার ১৮০০-১৮০-১৫৫১-এ কল করুন।",
            "mr": "शेतकऱ्यांसाठी: पीक विम्यासाठी PMFBY, कमी व्याजाच्या शेती कर्जासाठी KCC आणि सल्ल्यासाठी किसान कॉल सेंटर 1800-180-1551 वर कॉल करा.",
        },
    },
    {
        "id": "electricity_solar_water",
        "keywords": {
            "electricity", "solar", "surya ghar", "water", "tap", "jal jeevan", "bill", "meter",
            "बिजली", "सोलर", "पानी", "नल", "కరెంట్", "సోలార్", "నీరు", "విద్యుత్", "மின்சாரம்", "ವಿದ್ಯುತ್",
        },
        "replies": {
            "en": "Utility & Clean Energy Schemes: (1) PM Surya Ghar Muft Bijli Yojana gives rooftop solar subsidy (up to 300 free units/month) via pmsuryaghar.gov.in. (2) Jal Jeevan Mission provides household tap water via your Gram Panchayat. For billing issues, contact your state DISCOM helpline (1912).",
            "hi": "बिजली और पानी योजनाएं: (1) पीएम सूर्य घर मुफ्त बिजली योजना (pmsuryaghar.gov.in) से छत पर सोलर लगवाने पर सब्सिडी और 300 यूनिट मुफ्त बिजली मिलती है। (2) जल जीवन मिशन से गांव में हर घर नल जल मिलता है। बिजली शिकायत के लिए 1912 पर कॉल करें।",
            "te": "విద్యుత్ మరియు నీటి పథకాలు: (1) పీఎం సూర్య ఘర్ ముఫ్త్ బిజిలీ యోజన (pmsuryaghar.gov.in) ద్వారా ఇంటి పైకప్పు సోలార్‌కు సబ్సిడీ మరియు నెలకి 300 యూనిట్ల వరకు ఉచిత విద్యుత్ లభిస్తుంది. (2) జల్ జీవన్ మిషన్ ద్వారా ఇంటింటికీ కుళాయి నీరు అందుతుంది. విద్యుత్ సమస్యలకు 1912 కు కాల్ చేయండి.",
            "ta": "PM Surya Ghar திட்டத்தில் வீட்டு கூரை சோலார் மானியம் பெறலாம். மின்சார புகார்களுக்கு 1912-ஐ அழைக்கவும்.",
            "kn": "PM Surya Ghar ಯೋಜನೆಯಡಿ ಮನೆ ಮೇಲ್ಛಾವಣಿ ಸೋಲಾರ್ ಸಬ್ಸಿಡಿ ಪಡೆಯಬಹುದು. ವಿದ್ಯುತ್ ದೂರುಗಳಿಗೆ 1912 ಗೆ ಕರೆ ಮಾಡಿ.",
            "ml": "PM Surya Ghar പദ്ധതിയിലൂടെ സോളാർ സബ്സിഡി ലഭിക്കും. വൈദ്യുതി പരാതികൾക്ക് 1912-ൽ വിളിക്കുക.",
            "bn": "PM Surya Ghar প্রকল্পে ছাদে সোলার বসানোর ভর্তুকি পাওয়া যায়। বিদ্যুৎ সংক্রান্ত অভিযোগের জন্য ১৯১২-তে কল করুন।",
            "mr": "PM Surya Ghar योजनेतून घरावर सोलर बसवण्यासाठी सबसिडी मिळते. वीज तक्रारीसाठी 1912 वर कॉल करा.",
        },
    },
    {
        "id": "skill_business_loan",
        "keywords": {
            "mudra", "svanidhi", "street vendor", "business", "shop", "skill", "eshram", "e-shram", "labour", "worker",
            "मुद्रा", "दुकान", "व्यवसाय", "ई-श्रम", "मजदूर", "ముద్ర", "వ్యాపారం", "ఈ-శ్రమ్", "కూలీ", "రుణం",
        },
        "replies": {
            "en": "Livelihood & Small Business: (1) PM Mudra Yojana gives collateral-free loans up to ₹10–20 lakh for small shops/businesses at banks. (2) PM SVANidhi helps street vendors with ₹10,000–₹50,000 working capital. (3) Unorganized workers (16–59 yrs) can register free for an e-Shram card at eshram.gov.in or CSC.",
            "hi": "रोजगार और छोटा व्यवसाय: (1) पीएम मुद्रा योजना से छोटी दुकान/व्यापार के लिए बिना गारंटी बैंक लोन मिलता है। (2) पीएम स्वनिधि से रेहड़ी-पटरी वालों को ₹10,000–₹50,000 पूंजी मिलती है। (3) असंगठित श्रमिक eshram.gov.in या CSC पर मुफ्त ई-श्रम कार्ड बनवा सकते हैं।",
            "te": "చిన్న వ్యాపారం మరియు ఉపాధి: (1) పీఎం ముద్రా యోజన ద్వారా చిన్న దుకాణాలు/వ్యాపారాలకు పూచీకత్తు లేని బ్యాంక్ రుణం లభిస్తుంది. (2) పీఎం స్వనిధి ద్వారా వీధి వ్యాపారులకు ₹10,000–₹50,000 రుణం అందుతుంది. (3) అసంఘటిత కార్మికులు eshram.gov.in లేదా CSC లో ఉచిత e-Shram కార్డు పొందవచ్చు.",
            "ta": "சிறு தொழிலுக்கு PM Mudra கடன், சாலையோர வியாபாரிகளுக்கு PM SVANidhi மற்றும் தொழிலாளர்களுக்கு eshram.gov.in-ல் e-Shram அட்டை பெறலாம்.",
            "kn": "ಸಣ್ಣ ವ್ಯಾಪಾರಕ್ಕೆ PM Mudra ಸಾಲ, ಬೀದಿ ವ್ಯಾಪಾರಿಗಳಿಗೆ PM SVANidhi ಮತ್ತು ಕಾರ್ಮಿಕರಿಗೆ eshram.gov.in ನಲ್ಲಿ e-Shram ಕಾರ್ಡ್ ಪಡೆಯಬಹುದು.",
            "ml": "ചെറുകിട ബിസിനസിന് PM Mudra വായ്പയും തൊഴിലാളികൾക്ക് eshram.gov.in വഴി e-Shram കാർഡും ലഭിക്കും.",
            "bn": "ক্ষুদ্র ব্যবসার জন্য PM Mudra ঋণ এবং অসংগঠিত শ্রমিকদের জন্য eshram.gov.in-এ বিনামূল্যে e-Shram কার্ড পাওয়া যায়।",
            "mr": "लहान व्यवसायासाठी PM Mudra कर्ज, फेरीवाल्यांसाठी PM SVANidhi आणि कामगारांसाठी eshram.gov.in वर मोफत e-Shram कार्ड मिळते.",
        },
    },
    {
        "id": "digilocker_umang",
        "keywords": {
            "digilocker", "umang", "download certificate", "digital", "app", "portal",
            "डिजिलॉकर", "उमंग", "డిజిలాకర్", "ఉమంగ్",
        },
        "replies": {
            "en": "DigiLocker (digilocker.gov.in) stores valid digital Aadhaar, PAN, Driving License, and school marksheets recognized across India. UMANG (umang.gov.in) brings hundreds of Central and State welfare services into one official app.",
            "hi": "डिजिलॉकर (digilocker.gov.in) में आपका डिजिटल आधार, पैन, ड्राइविंग लाइसेंस और मार्कशीट सुरक्षित और मान्य रहते हैं। उमंग ऐप (umang.gov.in) पर सैकड़ों सरकारी सेवाएं एक ही जगह मिलती हैं।",
            "te": "డిజిలాకర్ (digilocker.gov.in) లో మీ ఆధార్, పాన్, డ్రైవింగ్ లైసెన్స్ మరియు సర్టిఫికేట్లు డిజిటల్‌గా భద్రపరుచుకోవచ్చు. UMANG యాప్ (umang.gov.in) లో వందలాది ప్రభుత్వ సేవలు ఒకే చోట లభిస్తాయి.",
            "ta": "DigiLocker (digilocker.gov.in) மூலம் டிஜிட்டல் ஆவணங்களையும், UMANG மூலம் அரசு சேவைகளையும் பெறலாம்.",
            "kn": "DigiLocker (digilocker.gov.in) ನಲ್ಲಿ ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳನ್ನು ಮತ್ತು UMANG ನಲ್ಲಿ ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಪಡೆಯಬಹುದು.",
            "ml": "DigiLocker-ൽ ഡിജിറ്റൽ രേഖകളും UMANG ആപ്പിൽ സർക്കാർ സേവനങ്ങളും ലഭ്യമാണ്.",
            "bn": "DigiLocker-এ ডিজিটাল নথি এবং UMANG অ্যাপে সরকারি পরিষেবা পাওয়া যায়।",
            "mr": "DigiLocker मध्ये डिजिटल कागदपत्रे आणि UMANG अॅपवर सरकारी सेवा मिळतात.",
        },
    },
    {
        "id": "rti_grievance",
        "keywords": {
            "rti", "complaint", "grievance", "cpgrams", "corruption", "bribe", "consumer", "1915",
            "शिकायत", "रिश्वत", "भ्रष्टाचार", "आरटीआई", "ఫిర్యాదు", "లంచం", "అవినీతి", "ఆర్టీఐ",
        },
        "replies": {
            "en": "Citizen Grievance & Rights: (1) File public service complaints online at pgportal.gov.in (CPGRAMS) or your state CM grievance helpline. (2) Demand official info under RTI at rtionline.gov.in (₹10 fee; BPL citizens are exempt). (3) Consumer disputes: call 1915. Never pay bribes.",
            "hi": "शिकायत और नागरिक अधिकार: (1) सरकारी सेवा की शिकायत pgportal.gov.in (CPGRAMS) या राज्य हेल्पलाइन पर करें। (2) आरटीआई (rtionline.gov.in) से सरकारी जानकारी मांगें (BPL के लिए मुफ्त)। (3) उपभोक्ता शिकायत के लिए 1915 पर कॉल करें। रिश्वत न दें।",
            "te": "ఫిర్యాదులు & పౌర హక్కులు: (1) ప్రభుత్వ సేవలపై ఫిర్యాదుకు pgportal.gov.in (CPGRAMS) లేదా రాష్ట్ర స్పందన/ప్రజావాణి పోర్టల్ ఉపయోగించండి. (2) RTI కోసం rtionline.gov.in (BPL వారికి ఉచితం). (3) వినియోగదారుల ఫిర్యాదులకు 1915 కు కాల్ చేయండి. లంచం ఇవ్వకండి.",
            "ta": "அரசு சேவை புகார்களுக்கு pgportal.gov.in, தகவல் அறியும் உரிமைக்கு rtionline.gov.in, நுகர்வோர் புகார்களுக்கு 1915-ஐப் பயன்படுத்தவும்.",
            "kn": "ಸರ್ಕಾರಿ ದೂರುಗಳಿಗೆ pgportal.gov.in, RTI ಗಾಗಿ rtionline.gov.in ಮತ್ತು ಗ್ರಾಹಕ ದೂರುಗಳಿಗೆ 1915 ಬಳಸಿ.",
            "ml": "പരാതികൾക്ക് pgportal.gov.in, വിവരാവകാശത്തിന് rtionline.gov.in, ഉപഭോക്തൃ പരാതികൾക്ക് 1915 ഉപയോഗിക്കുക.",
            "bn": "সরকারি অভিযোগের জন্য pgportal.gov.in, তথ্যের অধিকারের (RTI) জন্য rtionline.gov.in এবং ক্রেতা সুরক্ষায় ১৯১৫ নম্বরে কল করুন।",
            "mr": "तक्रारींसाठी pgportal.gov.in, माहिती अधिकारासाठी rtionline.gov.in आणि ग्राहक तक्रारींसाठी 1915 वर कॉल करा.",
        },
    },
    {
        "id": "health_vaccines",
        "keywords": {
            "medicine", "jan aushadhi", "doctor", "phc", "clinic", "vaccine", "104", "fever", "tb", "hospital",
            "दवाई", "डॉक्टर", "अस्पताल", "जन औषधि", "మందులు", "డాక్టర్", "ఆసుపత్రి", "జన ఔషధి", "వైద్యం",
        },
        "replies": {
            "en": "Affordable Healthcare: (1) Visit your nearest Primary Health Centre (PHC) or Ayushman Arogya Mandir for free checkups & vaccines. (2) Buy quality generic medicines at 50–90% lower prices at Pradhan Mantri Bhartiya Janaushadhi Kendras. (3) Call 104 for 24x7 medical advice in most states.",
            "hi": "सस्ता और मुफ्त इलाज: (1) मुफ्त जांच और टीकाकरण के लिए नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC) या आयुष्मान आरोग्य मंदिर जाएं। (2) प्रधानमंत्री जन औषधि केंद्र से 50–90% सस्ती दवाएं खरीदें। (3) मेडिकल सलाह के लिए 104 हेल्पलाइन पर कॉल करें।",
            "te": "ఉచిత & చౌక వైద్యం: (1) ఉచిత పరీక్షలు మరియు టీకాల కోసం సమీపంలోని ప్రాథమిక ఆరోగ్య కేంద్రం (PHC) కు వెళ్లండి. (2) ప్రధానమంత్రి జన ఔషధి కేంద్రంలో 50–90% తక్కువ ధరకు మందులు లభిస్తాయి. (3) ఆరోగ్య సలహాకు 104 హెల్ప్‌లైన్‌కు కాల్ చేయండి.",
            "ta": "இலவச சிகிச்சைக்கு அருகிலுள்ள ஆரம்ப சுகாதார நிலையம் (PHC) செல்லவும். குறைந்த விலை மருந்துகளுக்கு மக்கள் மருந்தகம் (Jan Aushadhi) மற்றும் ஆலோசನೆக்கு 104-ஐ அழைக்கவும்.",
            "kn": "ಉಚಿತ ಚಿಕಿತ್ಸೆಗಾಗಿ ಸಮೀಪದ PHC ಗೆ ಭೇಟಿ ನೀಡಿ. ಕಡಿಮೆ ದರದ ಔಷಧಿಗಳಿಗೆ ಜನೌಷಧಿ ಕೇಂದ್ರ ಮತ್ತು ಆರೋಗ್ಯ ಸಲಹೆಗೆ 104 ಬಳಸಿ.",
            "ml": "സൗജന്യ ചികിത്സയ്ക്ക് അടുത്തുള്ള PHC സന്ദർശിക്കുക. കുറഞ്ഞ വിലയ്ക്ക് മരുന്നുകൾക്ക് ജൻ ഔഷധി കേന്ദ്രവും 104 ഹെൽപ്പ്‌ലൈനും ഉപയോഗിക്കുക.",
            "bn": "বিনামূল্যে চিকিৎসার জন্য নিকটতম PHC-তে যান। কম দামে ওষুধের জন্য জন ঔষধি কেন্দ্র এবং স্বাস্থ্য পরামর্শের জন্য ১০৪-এ কল করুন।",
            "mr": "मोफत उपचारासाठी जवळच्या प्राथमिक आरोग्य केंद्रात (PHC) जा. स्वस्त औषधांसाठी जन औषधी केंद्र आणि सल्ल्यासाठी 104 वर कॉल करा.",
        },
    },
]

GENERAL_FALLBACK_TEMPLATES = {
    "en": "Here is what I can share on \"{query}\" in Demo Mode: I do not have a live internet or AI-key connection right now, so I answer from verified Indian welfare schemes and civic guides. For specific local rules or general queries on \"{query}\", please visit your nearest Common Service Centre (CSC), Gram Panchayat, or search official portals like india.gov.in / UMANG. You can also ask me about farmer support, pensions, ration cards, health cover, housing, scholarships, Aadhaar/DBT, PAN/Voter ID, or emergency helplines. (Tip: adding a GEMINI_API_KEY or OPENAI_API_KEY enables open-ended AI answers.)",
    "hi": "\"{query}\" के बारे में डेमो मोड जानकारी: अभी बिना इंटरनेट/AI कुंजी के मैं सत्यापित सरकारी योजनाओं और नागरिक गाइड से उत्तर देता हूँ। \"{query}\" की सटीक स्थानीय जानकारी के लिए अपने नजदीकी कॉमन सर्विस सेंटर (CSC), ग्राम पंचायत या india.gov.in / UMANG पोर्टल देखें। आप मुझसे किसान योजना, पेंशन, राशन कार्ड, आयुष्मान, आवास, छात्रवृत्ति, आधार/DBT, पैन/वोटर आईडी या हेल्पलाइन के बारे में भी पूछ सकते हैं।",
    "te": "\"{query}\" గురించి డెమో మోడ్ సమాచారం: ప్రస్తుతం ఇంటర్నెట్ లేదా AI కీ లేకుండా నేను ధృవీకరించిన ప్రభుత్వ పథకాలు మరియు పౌర మార్గదర్శకాల నుండి సమాధానం ఇస్తున్నాను. \"{query}\" పై పూర్తి వివరాల కోసం మీ సమీపంలోని కామన్ సర్వీస్ సెంటర్ (CSC), గ్రామ సచివాలయం లేదా india.gov.in / UMANG పోర్టల్ చూడండి. మీరు రైతు సహాయం, పెన్షన్, రేషన్ కార్డు, ఆరోగ్య బీమా, ఇల్లు, స్కాలర్‌షిప్, ఆధార్/DBT లేదా హెల్ప్‌లైన్ గురించి కూడా నన్ను అడగవచ్చు.",
    "ta": "\"{query}\" பற்றிய தகவல் (Demo Mode): தற்போது சரிபார்க்கப்பட்ட அரசு திட்டங்கள் மற்றும் குடிமக்கள் வழிகாட்டியிலிருந்து பதிலளிக்கிறேன். கூடுதல் விவரங்களுக்கு அருகிலுள்ள பொது சேவை மையம் (CSC) அல்லது india.gov.in / UMANG தளத்தைப் பார்க்கவும். விவசாய உதவி, ஓய்வூதியம், ரேஷன், மருத்துவக் காப்பீடு, ஆதார் பற்றி என்னிடம் கேட்கலாம்.",
    "kn": "\"{query}\" ಕುರಿತು ಮಾಹಿತಿ (Demo Mode): ಪ್ರಸ್ತುತ ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶಿಗಳಿಂದ ಉತ್ತರಿಸುತ್ತಿದ್ದೇನೆ. ಹೆಚ್ಚಿನ ವಿವರಗಳಿಗಾಗಿ ಹತ್ತಿರದ ಕಾಮನ್ ಸರ್ವಿಸ್ ಸೆಂಟರ್ (CSC) ಅಥವಾ india.gov.in / UMANG ನೋಡಿ.",
    "ml": "\"{query}\" സംബന്ധിച്ച വിവരം (Demo Mode): നിലവിൽ സർക്കാർ പദ്ധതികളെയും പൗര സേവനങ്ങളെയും കുറിച്ചുള്ള വിവരങ്ങളാണ് നൽകുന്നത്. കൂടുതൽ വിവരങ്ങൾക്ക് അടുത്തുള്ള CSC / അക്ഷയ കേന്ദ്രം അല്ലെങ്കിൽ india.gov.in / UMANG സന്ദർശിക്കുക.",
    "bn": "\"{query}\" সম্পর্কে তথ্য (Demo Mode): বর্তমানে আমি যাচাইকৃত সরকারি প্রকল্প ও নাগরিক নির্দেশিকা থেকে উত্তর দিচ্ছি। বিস্তারিত জানতে নিকটতম কমন সার্ভিস সেন্টার (CSC) বা india.gov.in / UMANG পোর্টাল দেখুন।",
    "mr": "\"{query}\" बद्दल माहिती (Demo Mode): सध्या मी पडताळलेल्या सरकारी योजना आणि नागरी मार्गदर्शकातून उत्तरे देतो. अधिक माहितीसाठी जवळच्या कॉमन सर्व्हिस सेंटर (CSC) किंवा india.gov.in / UMANG ला भेट द्या.",
}


def match_civic_topic(query_tokens: set[str], raw_query: str, language: str) -> str | None:
    ql = (raw_query or "").lower()
    best_score = 0
    best_topic = None

    for topic in CIVIC_TOPICS:
        score = 0
        for kw in topic["keywords"]:
            if " " in kw:
                if kw in ql:
                    score += 3
            elif kw in query_tokens or kw in ql:
                score += 1
        if score > best_score:
            best_score = score
            best_topic = topic

    if best_topic and best_score > 0:
        return best_topic["replies"].get(language) or best_topic["replies"]["en"]
    return None


def build_general_fallback(raw_query: str, language: str) -> str:
    code = language if language in GENERAL_FALLBACK_TEMPLATES else "en"
    snippet = (raw_query or "").strip()[:80]
    return GENERAL_FALLBACK_TEMPLATES[code].format(query=snippet)
