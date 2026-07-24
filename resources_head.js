const resourcesData = {
  guides: [
    {
      id: "guide_deposit",
      title: {
        en: "Action Plan: Recovering Unreturned Rental Deposit",
        hi: "कार्य योजना: बिना लौटी किराये की जमा राशि वसूल करना",
        bn: "ভাড়া জমার টাকা ফেরত পাওয়ার অ্যাকশন প্ল্যান",
        te: "కార్యాచరణ ప్రణాళిక: అద్దె డిపాజిట్ తిరిగి పొందడం",
        mr: "कृती आराखडा: सुरक्षा ठेव परत मिळवणे",
        ta: "செயல் திட்டம்: வாடகை முன்பணத்தை மீட்டெடுத்தல்",
        kn: "ಕಾರ್ಯ ಯೋಜನೆ: ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್ ಮರಳಿ ಪಡೆಯುವುದು"
      },
      steps: {
        en: [
          "Send a written follow-up (WhatsApp or Email) showing photos of the clean, vacant apartment.",
          "Request an itemized deduction sheet if the landlord claims damages.",
          "If ignored for over 15 days, draft and send a formal Legal Demand Notice via NyaySetu.",
          "File a dispute in the Rent Authority under the Model Tenancy Act in your state, or file a recovery suit in the local civil court."
        ],
        hi: [
          "साफ, खाली अपार्टमेंट की तस्वीरें दिखाते हुए एक लिखित अनुवर्ती (व्हाट्सएप या ईमेल) संदेश भेजें।",
          "यदि मकान मालिक नुकसान का दावा करता है तो मदवार कटौती पत्रक (Itemized Sheet) मांगें।",
          "यदि 15 दिनों से अधिक समय तक अनदेखा किया जाता है, तो न्यायसेतु के माध्यम से एक औपचारिक कानूनी मांग नोटिस तैयार करें और भेजें।",
          "अपने राज्य में मॉडल किरायेदारी अधिनियम के तहत रेंट अथॉरिटी में विवाद दायर करें, या स्थानीय सिविल कोर्ट में वसूली का मुकदमा दायर करें।"
        ],
        bn: [
          "পরিষ্কার, খালি ফ্ল্যাটের ছবি সহ বাড়িওয়ালাকে হোয়াটসঅ্যাপ বা ইমেল করুন।",
          "বাড়িওয়ালা যদি ক্ষয়ক্ষতির দাবি করেন, তবে খরচের বিস্তারিত বিল চান।",
          "১৫ দিনের বেশি সময় ধরে সাড়া না পেলে ন্যায়সেতুর মাধ্যমে আইনি নোটিশ তৈরি করে পাঠান।",
          "আপনার রাজ্যের মডেল টেন্যান্সি অ্যাক্টের অধীনে রেন্ট অথরিটিতে অভিযোগ জানান অথবা সিভিল কোর্টে মামলা করুন।"
        ],
        te: [
          "ఇల్లు ఖాళీ చేసినప్పటి ఫొటోలను వాట్సాప్ లేదా ఈమెయిల్ ద్వారా యజమానికి పంపండి.",
          "నష్టపరిహారం కట్ చేస్తే, దానికి సంబంధించిన రసీదులు చూపించమని అడగండి.",
          "15 రోజులు దాటినా స్పందించకపోతే, న్యాయసేతు ద్వారా లీగల్ నోటీసు పంపండి.",
          "మోడల్ టెనెన్సీ యాక్ట్ కింద రెంట్ అథారిటీలో లేదా స్థానిక సివిల్ కోర్టులో కేసు వేయండి."
        ],
        mr: [
          "स्वच्छ, मोकळ्या फ्लॅटचे फोटो काढून घरमालकाला व्हॉट्सॲप किंवा ईमेलद्वारे पाठवा.",
          "मालकाने कपात केल्यास दुरुस्तीच्या बिलांची सविस्तर मागणी करा.",
          "१५ दिवसांत उत्तर न आल्यास, न्यायसेतूद्वारे कायदेशीर मागणी नोटीस पाठवा.",
          "राज्यातील मॉडेल टेनन्सी कायद्यानुसार रेंट ऑथॉरिटीकडे किंवा स्थानिक दिवाणी न्यायालयात धाव घ्या."
        ],
        ta: [
          "வீட்டை காலி செய்த பிறகு தூய்மையாக உள்ள வீட்டின் புகைப்படங்களை வாட்ஸ்அப்/மின்னஞ்சல் மூலம் அனுப்பவும்.",
          "உரிமையாளர் சேதம் என்று கூறினால், முறையான கழிவுக் கணக்கு பில்களைக் கேட்கவும்.",
          "15 நாட்களாகியும் பதில் இல்லை எனில், நியாயசேது மூலம் சட்டப்பூர்வ நோட்டீஸ் அனுப்பவும்.",
          "மாநில வாடகை அதிகார அமைப்பில் அல்லது உரிமையியல் நீதிமன்றத்தில் வழக்கு தொடரவும்."
        ],
        kn: [
          "ಮನೆ ಖಾಲಿ ಮಾಡಿದ ನಂತರದ ಸ್ವಚ್ಛ ಫೋಟೋಗಳನ್ನು ವಾಟ್ಸಾಪ್ ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಮಾಲೀಕರಿಗೆ ಕಳುಹಿಸಿ.",
          "ಹಣ ಕಡಿತಗೊಳಿಸಿದರೆ ಖರ್ಚುಗಳ ವಿವರವಾದ ಪಟ್ಟಿಯನ್ನು ನೀಡಲು ಕೇಳಿ.",
          "15 ದಿನಗಳಾದರೂ ಸ್ಪಂದಿಸದಿದ್ದರೆ ನ್ಯಾಯಸೇತು ಮೂಲಕ ಕಾನೂನು ನೋಟಿಸ್ ಕಳುಹಿಸಿ.",
          "ರಾಜ್ಯದ ಮಾದರಿ ಬಾಡಿಗೆ ಕಾಯ್ದೆಯಡಿ ಬಾಡಿಗೆ ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ಅಥವಾ ಸಿವಿಲ್ ಕೋರ್ಟ್‌ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ."
        ]
      }
    },
    {
      id: "guide_accident",
      title: {
        en: "Action Plan: Steps After a Road Accident",
        hi: "कार्य योजना: सड़क दुर्घटना के बाद के कदम",
        bn: "অ্যাকশন প্ল্যান: সড়ক দুর্ঘটনার পরবর্তী পদক্ষেপ",
        te: "కార్యాచరణ ప్రణాళిక: రోడ్డు ప్రమాదం తర్వాత చేయాల్సిన పనులు",
        mr: "कृती आराखडा: रस्ता अपघातानंतर काय करावे",
        ta: "செயல் திட்டம்: சாலை விபத்திற்குப் பின் செய்ய வேண்டியவை",
        kn: "ಕಾರ್ಯ ಯೋಜನೆ: ರಸ್ತೆ ಅಪಘಾತದ ನಂತರದ ಹಂತಗಳು"
      },
      steps: {
        en: [
          "Ensure safety first. Take immediate photos of vehicle positions and registration numbers of all parties involved.",
          "Collect contact details of any eyewitnesses who saw the collision.",
          "File an FIR at the nearest police station immediately (crucial for third-party insurance claims).",
          "Submit a claim to your own insurance provider, and if needed, file a petition in the Motor Accidents Claims Tribunal (MACT)."
        ],
        hi: [
          "सबसे पहले सुरक्षा सुनिश्चित करें। वाहनों की स्थिति और शामिल सभी पक्षों के पंजीकरण नंबरों की तुरंत तस्वीरें लें।",
          "टक्कर देखने वाले किसी भी प्रत्यक्षदर्शी के संपर्क विवरण एकत्र करें।",
          "निकटतम पुलिस स्टेशन में तुरंत प्राथमिकी (FIR) दर्ज कराएं (यह थर्ड-पार्टी बीमा दावों के लिए अत्यंत महत्वपूर्ण है)।",
          "अपने स्वयं के बीमा प्रदाता को दावा प्रस्तुत करें, और यदि आवश्यक हो, तो मोटर दुर्घटना दावा न्यायाधिकरण (MACT) में याचिका दायर करें।"
        ],
        bn: [
          "নিরাপত্তা সবার আগে। গাড়ির পজিশন এবং দুর্ঘটনার সাথে যুক্ত সব গাড়ির নম্বর প্লেটের ছবি তুলুন।",
          "ঘটনাস্থলে কোনো প্রত্যক্ষদর্শী থাকলে তাঁর ফোন নম্বর লিখে রাখুন।",
          "নিকটবর্তী থানায় গিয়ে অবিলম্বে এফআইআর (FIR) দায়ের করুন (ইন্স্যুরেন্স দাবি করার জন্য অত্যন্ত জরুরি)।",
          "আপনার বীমা কোম্পানিতে ক্লেম ফাইল করুন এবং প্রয়োজন হলে দুর্ঘটনা ট্রাইব্যুনালে (MACT) আবেদন জানান।"
        ],
        te: [
          "ముందుగా సురక్షిత ప్రాంతానికి వెళ్ళండి. వాహనాల ఫొటోలు, నంబర్ ప్లేట్ ఫొటోలు తీసుకోండి.",
          "ప్రమాదాన్ని చూసిన సాక్షుల వివరాలు సేకరించండి.",
          "దగ్గరి పోలీస్ స్టేషన్‌లో వెంటనే ఎఫ్‌ఐఆర్ (FIR) నమోదు చేయించండి.",
          "మీ ఇన్సూరెన్స్ కంపెనీకి సమాచారం ఇవ్వండి, అవసరమైతే మోటార్ యాక్సిడెంట్ క్లెయిమ్స్ ట్రిబ్యునల్ (MACT) ను సంప్రదించండి."
        ],
        mr: [
          "सुरक्षिततेला प्राधान्य द्या. घटनास्थळाचे आणि वाहनांच्या नंबर प्लेटचे त्वरित फोटो घ्या.",
          "अपघात पाहणाऱ्या प्रत्यक्षदर्शींची नावे आणि संपर्क क्रमांक मिळवा.",
          "जवळच्या पोलीस ठाण्यात एफआयआर (FIR) नोंदवा (विमा दाव्यासाठी हे आवश्यक आहे).",
          "विमा कंपनीकडे दावा दाखल करा, गरज भासल्यास मोटार अपघात न्यायाधिकरणात (MACT) अर्ज करा."
        ],
        ta: [
          "முதலில் பாதுகாப்பை உறுதி செய்யவும். வாகனங்களின் நிலை மற்றும் பதிவெண்களை புகைப்படம் எடுக்கவும்.",
          "விபத்தைப் பார்த்த சாட்சிகளின் விவரங்களைச் சேகரிக்கவும்.",
          "உடனடியாக காவல் நிலையத்தில் FIR பதிவு செய்யவும் (காப்பீடு பெற இது மிக முக்கியம்).",
          "உங்கள் காப்பீட்டு நிறுவனத்தில் உரிமை கோரவும், தேவைப்படின் விபத்து தீர்ப்பாயத்தை (MACT) அணுகவும்."
        ],
        kn: [
          "ಮೊದಲು ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ವಾಹನಗಳ ನಿಲುಗಡೆ ಸ್ಥಿತಿ ಮತ್ತು ನಂಬರ್ ಪ್ಲೇಟ್‌ಗಳ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ.",
          "ಅಪಘಾತ ನೋಡಿದ ಪ್ರತ್ಯಕ್ಷದರ್ಶಿಗಳ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ.",
          "ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ತಕ್ಷಣ FIR ದಾಖಲಿಸಿ (ವಿಮಾ ಕ್ಲೈಮ್ ಪಡೆಯಲು ಇದು ಅತ್ಯಗತ್ಯ).",
          "ನಿಮ್ಮ ವಿಮಾ ಕಂಪನಿಗೆ ಕ್ಲೈಮ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ, ಅಗತ್ಯವಿದ್ದರೆ ಮೋಟಾರು ಅಪಘಾತ ನ್ಯಾಯಾಧಿಕರಣಕ್ಕೆ (MACT) ದೂರು ನೀಡಿ."
        ]
      }
    },
    {
      id: "guide_eviction",
      title: {
        en: "Action Plan: Evicting a Defaulting Tenant",
        hi: "कार्य योजना: डिफ़ॉल्ट करने वाले किरायेदार को बेदखल करना",
        bn: "বকেয়া ভাড়ার কারণে ভাড়াটিয়া উচ্ছেদের পদক্ষেপ",
        te: "కార్యాచరణ ప్రణాళిక: అద్దె కట్టని కిరాయిదారుని ఖాళీ చేయించడం",
        mr: "कृती आराखडा: भाडे थकवणाऱ्या भाडेकरूला बाहेर काढणे",
        ta: "செயல் திட்டம்: வாடகை செலுத்தாத வாடகைதாரரை வெளியேற்றுதல்",
        kn: "ಕಾರ್ಯ ಯೋಜನೆ: ಬಾಡಿಗೆ ನೀಡದ ಬಾಡಿಗೆದಾರರನ್ನು ಒಕ್ಕಲೆಬ್ಬಿಸುವುದು"
      },
      steps: {
        en: [
          "Send a friendly written reminder stating the unpaid months and total rent arrears.",
          "If rent remains unpaid, draft and serve a formal 15-day notice of default requiring immediate payment.",
          "If the tenant fails to clear dues within 15 days, generate a formal Lease Termination & Eviction Notice.",
          "File an eviction petition in the state Rent Control Tribunal/Authority under the Model Tenancy Act."
        ],
        hi: [
          "अवैतनिक महीनों और कुल किराए के बकाया का विवरण देते हुए एक विनम्र लिखित अनुस्मारक (Reminder) भेजें।",
          "यदि किराया बकाया रहता है, तो तुरंत भुगतान की मांग करने वाला एक औपचारिक 15-दिवसीय नोटिस भेजें।",
          "यदि किरायेदार 15 दिनों के भीतर बकाया नहीं चुकाता है, तो एक औपचारिक लीज समाप्ति और बेदखली नोटिस तैयार करें।",
          "मॉडल किरायेदारी अधिनियम के तहत राज्य किराया नियंत्रण न्यायाधिकरण/प्राधिकरण में बेदखली याचिका दायर करें।"
        ],
        bn: [
          "বকেয়া ভাড়া ও মাসের হিসাব জানিয়ে ভাড়াটিয়াকে লিখিতভাবে মনে করিয়ে দিন।",
          "ভাড়া পরিশোধ না করলে, বকেয়া পরিশোধের জন্য ১৫ দিনের সময় দিয়ে আইনি নোটিশ পাঠান।",
          "১৫ দিনের মধ্যেও বকেয়া না মিটালে, লিজ বাতিল ও উচ্ছেদের আনুষ্ঠানিক নোটিশ তৈরি করুন।",
          "মডেল টেন্যান্সি অ্যাক্টের অধীনে সংশ্লিষ্ট রেন্ট কন্ট্রোল ট্রাইব্যুনালে উচ্ছেদের আবেদন জানান।"
        ],
        te: [
          "బకాయి ఉన్న అద్దె నెలలు మరియు మొత్తం బకాయి వివరాలతో కిరాయిదారునికి రిమైండర్ పంపండి.",
          "అయినా అద్దె కట్టకపోతే, బకాయిలు చెల్లించడానికి 15 రోజుల సమయం ఇస్తూ నోటీసు జారీ చేయండి.",
          "15 రోజుల్లోగా చెల్లించకపోతే, లీజు రద్దు & ఇల్లు ఖాళీ చేయవలసిందిగా నోటీసు పంపండి.",
          "మోడల్ టెనెన్సీ యాక్ట్ కింద రెంట్ కంట్రోల్ ట్రిబ్యునల్‌లో ఖాళీ చేయించేందుకు కేసు దాఖలు చేయండి."
        ],
        mr: [
          "थकलेले महिने आणि एकूण थकबाकी दर्शवणारी एक लेखी स्मरणपत्रे भाडेकरूला पाठवा.",
          "भाडे न आल्यास, थकबाकी भरण्यासाठी १५ दिवसांची औपचारिक नोटीस बजावा.",
          "१५ दिवसांत पैसे न मिळाल्यास, कायदेशीर भाडेकरार समाप्ती आणि हकालपट्टीची नोटीस पाठवा.",
          "मॉडेल टेनन्सी कायद्यांतर्गत राज्य भाडे नियंत्रण न्यायाधिकरणाकडे हकालपट्टीची याचिका दाखल करा."
        ],
        ta: [
          "வாடகை தராத மாதங்கள் மற்றும் மொத்த பாக்கித் தொகையைக் குறிப்பிட்டு வாடகைதாரருக்கு நினைவூட்டல் அனுப்பவும்.",
          "பணம் வராவிடில், பாக்கியைச் செலுத்த 15 நாட்கள் அவகாசத்துடன் கூடிய முறையான நோட்டீஸ் அனுப்பவும்.",
          "15 நாட்களுக்குப் பிறகும் பணம் தராவிடில், வாடகை ஒப்பந்தத்தை ரத்து செய்து வெளியேற்ற நோட்டீஸ் வழங்கவும்.",
          "மாதிரி வாடகைச் சட்டத்தின் கீழ் வாடகை தீர்ப்பாயத்தில் வெளியேற்றுவதற்கான மனுவைத் தாக்கல் செய்யவும்."
        ],
        kn: [
          "ಬಾಕಿ ಇರುವ ಬಾಡಿಗೆ ತಿಂಗಳುಗಳು ಮತ್ತು ಒಟ್ಟು ಬಾಕಿ ಮೊತ್ತವನ್ನು ಉಲ್ಲೇಖಿಸಿ ಬಾಡಿಗೆದಾರರಿಗೆ ಸೌಮ್ಯವಾದ ಇಮೇಲ್/ಪತ್ರ ಕಳುಹಿಸಿ.",
          "ಬಾಡಿಗೆ ಪಾವತಿಸದಿದ್ದರೆ, ಬಾಕಿ ಹಣ ತೀರಿಸಲು 15 ದಿನಗಳ ಸಮಯ ನೀಡಿ ಔಪಚಾರಿಕ ನೋಟಿಸ್ ನೀಡಿ.",
          "15 ದಿನಗಳ ಒಳಗಾಗಿ ಬಾಕಿ ಹಣ ಪಾವತಿಸದಿದ್ದರೆ, ಒಪ್ಪಂದ ರದ್ದುಪಡಿಸಿ ಒಕ್ಕಲೆಬ್ಬಿಸುವ ನೋಟಿಸ್ ನೀಡಿ.",
          "ಮಾದರಿ ಬಾಡಿಗೆ ಕಾಯ್ದೆಯಡಿ ರಾಜ್ಯ ಬಾಡಿಗೆ ನಿಯಂತ್ರಣ ನ್ಯಾಯಾಧಿಕರಣದಲ್ಲಿ ಒಕ್ಕಲೆಬ್ಬಿಸುವ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."
        ]
      }
    },
    {
      id: "guide_criminal",
      title: {
        en: "Action Plan: Defending Against Severe Criminal Allegations",
        hi: "कार्य योजना: गंभीर आपराधिक आरोपों के खिलाफ बचाव",
        bn: "অ্যাকশন প্ল্যান: গুরুতর ফৌজদারি অভিযোগের বিরুদ্ধে প্রতিরক্ষা",
        te: "కార్యాచరణ ప్రణాళిక: క్రిమినల్ ఆరోపణలను ఎదుర్కొనే విధానం",
        mr: "कृती आराखडा: गंभीर गुन्हेगारी आरोपांचा बचाव करणे",
        ta: "செயல் திட்டம்: கடுமையான குற்றச்சாட்டுகளுக்கு எதிரான தற்காப்பு",
        kn: "ಕಾರ್ಯ ಯೋಜನೆ: ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣಗಳನ್ನು ಎದುರಿಸುವುದು"
      },
      steps: {
        en: [
          "Do NOT confess or write any statements under police pressure. Invoke your constitutional Right to Silence.",
          "Immediately instruct family to hire a certified criminal defense advocate. Do not go for questioning alone.",
          "If arrest is feared, immediately file an Anticipatory Bail application in Sessions or High Court.",
          "Compile complete evidence (CCTV footage, bank receipts, call logs) proving presence elsewhere (Alibi defense) or Private Defense."
        ],
        hi: [
          "पुलिस के दबाव में कोई बयान या कबूलनामा न दें। अपने संवैधानिक मौन रहने के अधिकार का प्रयोग करें।",
          "तत्काल परिवार को एक योग्य आपराधिक बचाव वकील नियुक्त करने का निर्देश दें। अकेले पूछताछ के लिए न जाएं।",
          "यदि गिरफ्तारी की आशंका हो, तो तुरंत सत्र या उच्च न्यायालय में अग्रिम जमानत आवेदन दायर करें।",
          "अन्यत्र उपस्थिति (Alibi) या निजी रक्षा साबित करने वाले सभी सबूत (CCTV फुटेज, बैंक रसीदें, कॉल लॉग) संकलित करें।"
        ],
        bn: [
          "পুলিশের চাপে কোনো স্বীকারোক্তি দেবেন না বা কোনো বয়ান লিখবেন না। নিজের সাংবিধানিক মৌন থাকার অধিকার প্রয়োগ করুন।",
          "অবিলম্বে পরিবারকে একজন ফৌজদারি আইনজীবী নিয়োগ করতে বলুন। একা জিজ্ঞাসাবাদে যাবেন না।",
          "গ্রেফতারের আশঙ্কা থাকলে সেশন কোর্ট বা হাইকোর্টে অগ্রিম জামিনের আবেদন দায়ের করুন।",
          "ঘটনাস্থলে অনুপস্থিত থাকার প্রমাণ (CCTV ফুটেজ, লোকেশন হিস্ট্রি, কলের রেকর্ড) বা আত্মরক্ষার প্রমাণ সংগ্রহ করুন।"
        ],
        te: [
          "పోలీసుల ఒత్తిడితో ఎలాంటి స్టేట్‌మెంట్ లేదా తప్పును ఒప్పుకోవద్దు. మీ రాజ్యాంగ హక్కు అయిన మౌనంగా ఉండే హక్కును వాడండి.",
          "వెంటనే క్రిమినల్ లాయర్‌ని నియమించుకోండి. పోలీసులు పిలిచినా ఒంటరిగా వెళ్ళవద్దు.",
          "అరెస్ట్ అయ్యే ముప్పు ఉంటే, వెంటనే ముందస్తు బెయిల్ కోసం పిటిషన్ వేయండి.",
          "ప్రమాద సమయంలో మీరు అక్కడ లేరని తెలిపే ఆధారాలు (CCTV, లొకేషన్ వివరాలు) సేకరించండి."
        ],
        mr: [
          "पोलीस दबावाखाली कोणताही कबुलीजबाब देऊ नका. आपल्या घटनात्मक मौन बाळगण्याच्या अधिकाराचा वापर करा.",
          "लगेच कुटुंबाला फौजदारी वकील नियुक्त करण्यास सांगा. चौकशीसाठी एकटे जाऊ नका.",
          "अटक होण्याची भीती असल्यास, त्वरित सत्र किंवा उच्च न्यायालयात अटकपूर्व जामीन अर्ज दाखल करा.",
          "घटनेच्या वेळी इतर ठिकाणी उपस्थित असल्याचा पुरावा (CCTV फुटेज, बँक व्यवहार, कॉल लॉग) किंवा आत्मसंरक्षणाचा पुरावा गोळा करा."
        ],
        ta: [
          "போலீஸ் வற்புறுத்தலால் எந்த வாக்குமூலமும் எழுதிக் கொடுக்க வேண்டாம். உங்கள் அரசியலமைப்பு உரிமையான மௌனம் காக்கும் உரிமையைப் பயன்படுத்தவும்.",
          "உடனடியாக ஒரு குற்றவியல் வழக்கறிஞரை நியமிக்க குடும்பத்தினருக்கு அறிவுறுத்தவும். தனியாக விசாரணைக்குச் செல்ல வேண்டாம்.",
          "கைது செய்யப்பட வாய்ப்பிருந்தால், உடனடியாக நீதிமன்றத்தில் முன்பிணை மனு தாக்கல் செய்யவும்.",
          "விபத்து நடந்த போது நீங்கள் அங்கில்லை என்பதற்கான ஆதாரங்கள் (CCTV, மொபைல் லொகேஷன்) அல்லது தற்காப்பு ஆதாரங்களை சேகரிக்கவும்."
        ],
        kn: [
          "ಪೊಲೀಸರ ಒತ್ತಡಕ್ಕೆ ಮಣಿದು ಯಾವುದೇ ಒಪ್ಪಿಗೆ ಪತ್ರ ಬರೆಯಬೇಡಿ. ಸಂವಿಧಾನದ ಮೌನವಾಗಿರುವ ಹಕ್ಕನ್ನು ಚಲಾಯಿಸಿ.",
          "ತಕ್ಷಣವೇ ಕ್ರಿಮಿನಲ್ ವಕೀಲರನ್ನು ನೇಮಿಸಿಕೊಳ್ಳಿ. ಪೊಲೀಸರ ವಿಚಾರಣೆಗೆ ಒಂಟಿಯಾಗಿ ಹೋಗಬೇಡಿ.",
          "ಬಂಧನಕ್ಕೊಳಗಾಗುವ ಭಯವಿದ್ದರೆ ತಕ್ಷಣವೇ ಹೈಕೋರ್ಟ್ ಅಥವಾ ಸೆಷನ್ಸ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಮುಂಜಾಗ್ರತಾ ಜಾಮೀನು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
          "ಪ್ರಕರಣ ನಡೆದ ಸಮಯದಲ್ಲಿ ನೀವು ಬೇರೆಡೆ ಇದ್ದೀರಿ ಎಂದು ಸಾಬೀತುಪಡಿಸುವ ಪುರಾವೆಗಳನ್ನು (CCTV, ಲೊಕೇಶನ್) ಸಂಗ್ರಹಿಸಿ."
        ]
      }
    }
  ],
  checklists: {
    deposit: {
      title: {
        en: "Rental Deposit Document Checklist",
        hi: "किराया जमा दस्तावेज़ चेकलिस्ट",
        bn: "ভাড়া জমার নথিপত্র চেকলিস্ট",
        te: "అద్దె డిపాజిట్ పత్రాల చెక్‌リスト",
        mr: "सुरक्षा ठेव कागदपत्रे तपासणी सूची",
        ta: "வாடகை முன்பண ஆவண சரிபார்ப்புப் பட்டியல்",
        kn: "ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ"
      },
      items: {
        en: [
          "Signed Tenancy Agreement Copy",
          "Bank receipt or transaction statement showing security deposit transfer",
          "Copy of notice served (Email/WhatsApp/Letter) with dates",
          "Photos/Videos of the vacant apartment during key handover",
          "Itemized deduction bill provided by landlord (if any)"
        ],
        hi: [
          "हस्ताक्षरित किरायेदारी समझौते की प्रति",
          "सुरक्षा जमा हस्तांतरण दर्शाने वाली बैंक रसीद या विवरण",
          "तारीख के साथ भेजे गए नोटिस की प्रति (ईमेल/व्हाट्सएप/पत्र)",
          "चाबी सौंपने के दौरान खाली अपार्टमेंट के फोटो/वीडियो",
          "मकान मालिक द्वारा प्रदान किया गया मदवार कटौती बिल (यदि कोई हो)"
        ],
        bn: [
          "স্বাক্ষরিত ভাড়া চুক্তির কপি",
          "ডিপোজিট লেনদেনের ব্যাংক স্টেটমেন্ট বা রশিদ",
          "নোটিশ পাঠানোর প্রমাণপত্র (তারিখ সহ ইমেল/হোয়াটসঅ্যাপ)",
          "চাবি হস্তান্তরের সময় ফাঁকা ঘরের ছবি বা ভিডিও",
          "বাড়িওয়ালার দেওয়া খরচের বিস্তারিত বিল (যদি থাকে)"
        ],
        te: [
          "సంతకం చేసిన అద్దె ఒప్పంద పత్రం",
          "డిపాజిట్ బదిలీ చేసిన బ్యాంక్ రశీదు లేదా స్టేట్‌మెంట్",
          "తేదీలతో కూడిన నోటీసు కాపీ (ఈమెయిల్/వాట్సాప్)",
          "తాళం అప్పగించే సమయంలో తీసిన ఇంటి ఫొటోలు/వీడియోలు",
          "యజమాని ఇచ్చిన ఖర్చుల బిల్లు (ఒకవేళ ఉంటే)"
        ],
        mr: [
          "स्वाक्षरी केलेल्या भाडेकराराची प्रत",
          "ठेव हस्तांतरित केल्याची बँक पावती किंवा व्यवहार विवरण",
          "दिलेल्या नोटीसची प्रत (ईमेल/व्हॉट्सॲप/पत्र)",
          "किल्ली सुपूर्द करताना रिकाम्या जागेचे फोटो/व्हिडिओ",
          "घरमालकाने दिलेले कपातीचे बिल (असल्यास)"
        ],
        ta: [
          "கையெழுத்திடப்பட்ட வாடகை ஒப்பந்த நகல்",
          "முன்பணம் செலுத்தியதற்கான வங்கி ரசீது அல்லது கணக்கு விவரம்",
          "அனுப்பப்பட்ட அறிவிப்பின் நகல் (மின்னஞ்சல்/வாட்ஸ்அப்)",
          "வீட்டை ஒப்படைக்கும் போது எடுக்கப்பட்ட புகைப்படங்கள்/காணொளிகள்",
          "உரிமையாளர் அளித்த கழிவுக் கணக்கு பில் (இருந்தால்)"
        ],
        kn: [
          "ಸಹಿ ಮಾಡಲಾದ ಬಾಡಿಗೆ ಒಪ್ಪಂದದ ಪ್ರತಿ",
          "ಡೆಪಾಸಿಟ್ ವರ್ಗಾವಣೆ ತೋರಿಸುವ ಬ್ಯಾಂಕ್ ರಶೀದಿ ಅಥವಾ ಸ್ಟೇಟ್‌ಮೆಂಟ್",
          "ದಿನಾಂಕದೊಂದಿಗೆ ಕಳುಹಿಸಿದ ನೋಟಿಸ್ ಪ್ರತಿ (ಇಮೇಲ್/ವಾಟ್ಸಾಪ್)",
          "ಕೀಲಿ ಕೈ ನೀಡುವಾಗ ತೆಗೆದ ಖಾಲಿ ಮನೆಯ ಫೋಟೋ/ವಿಡಿಯೋ",
          "ಮನೆಮಾಲೀಕರು ನೀಡಿದ ಕಡಿತಗಳ ವಿವರವಾದ ಬಿಲ್ (ಏನಾದರೂ ಇದ್ದರೆ)"
        ]
      }
    },
    accident: {
      title: {
        en: "Accident Claim Document Checklist",
        hi: "दुर्घटना दावा दस्तावेज़ चेकलिस्ट",
        bn: "দুর্ঘটনা দাবির নথিপত্র চেকলিস্ট",
        te: "యాక్సిడెంట్ క్లెయిమ్ పత్రాల చెక్‌లిస్ట్",
        mr: "अपघात विमा दावा कागदपत्रे तपासणी सूची",
        ta: "விபத்து இழப்பீட்டு ஆவண சரிபார்ப்புப் பட்டியல்",
        kn: "ಅಪಘಾತ ಕ್ಲೈಮ್ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ"
      },
      items: {
        en: [
          "First Information Report (FIR) certified copy",
          "Valid Driving License of the driver",
          "Vehicle Registration Certificate (RC)",
          "Active Motor Insurance Policy copy",
          "Spot photos of the accident scene and damaged portions",
          "Estimate of repairs from an authorized garage"
        ],
        hi: [
          "प्रमाणित प्राथमिकी (FIR) की प्रति",
          "चालक का वैध ड्राइविंग लाइसेंस",
          "वाहन पंजीकरण प्रमाणपत्र (RC)",
          "सक्रिय मोटर बीमा पॉलिसी की प्रति",
          "दुर्घटना स्थल और क्षतिग्रस्त हिस्सों की मौके की तस्वीरें",
          "अधिकृत गैरेज से मरम्मत का अनुमानित बिल"
        ],
        bn: [
          "এফআইআর (FIR)-এর সার্টিফাইড কপি",
          "চালকের বৈধ ড্রাইভিং লাইসেন্স",
          "গাড়ির রেজিস্ট্রেশন সার্টিফিকেট (RC)",
          "চলতি মোটর ইন্স্যুরেন্স পলিসির কপি",
          "ঘটনাস্থল এবং ক্ষতিগ্রস্ত গাড়ির ছবি",
          "অথরাইজড গ্যারেজ থেকে গাড়ি মেরামতের এস্টিমেট বিল"
        ],
        te: [
          "ధృవీకరించబడిన ఎఫ్‌ఐఆర్ (FIR) కాపీ",
          "డ్రైవర్ యొక్క చెల్లుబాటు అయ్యే డ్రైవింగ్ లైసెన్స్",
          "వాహన రిజిస్ట్రేషన్ సర్టిఫికేట్ (RC)",
          "మోటార్ ఇన్సూరెన్స్ పాలసీ కాపీ",
          "ప్రమాద స్థలం మరియు వాహనం దెబ్బతిన్న భాగాల ఫొటోలు",
          "అధికారిక గ్యారేజ్ నుండి రిపేర్ అంచనా బిల్లు"
        ],
        mr: [
          "प्रमाणित एफआयआर (FIR) ची प्रत",
          "चालकाचा वैध ड्रायव्हिंग परवाना",
          "वाहनाचे नोंदणी प्रमाणपत्र (RC)",
          "सक्रिय वाहन विमा पॉलिसीची प्रत",
          "अपघात स्थळाचे आणि वाहनाच्या नुकसानीचे फोटो",
          "अधिकृत गॅरेजकडून मिळालेले दुरुस्तीचे अंदाजपत्रक"
        ],
        ta: [
          "சான்றளிக்கப்பட்ட முதல் தகவல் அறிக்கை (FIR) நகல்",
          "ஓட்டுநரின் முறையான ஓட்டுநர் உரிமம்",
          "வாகன பதிவு சான்றிதழ் (RC)",
          "முறையான வாகன காப்பீட்டு ஆவணம்",
          "விபத்து நடந்த இடம் மற்றும் வாகன சேதப் படங்களின் நகல்",
          "அங்கீகரிக்கப்பட்ட பட்டறையிலிருந்து பெறப்பட்ட பழுதுபார்ப்பு மதிப்பீடு"
        ],
        kn: [
          "ದೃಢೀಕರಿಸಿದ FIR ಪ್ರತಿ",
          "ಚಾಲಕನ ಚಲಾವಣೆಯಲ್ಲಿರುವ ಚಾಲನಾ ಪರವಾನಗಿ (DL)",
          "ವಾಹನದ ನೋಂದಣಿ ಪತ್ರ (RC)",
          "ಚಾಲ್ತಿಯಲ್ಲಿರುವ ವಾಹನ ವಿಮಾ ಪಾಲಿಸಿ ಪ್ರತಿ",
          "ಅಪಘಾತ ಸ್ಥಳ ಮತ್ತು ವಾಹನ ಹಾನಿಯ ಫೋಟೋಗಳು",
          "ಅಧಿಕೃತ ಗ್ಯಾರೇಜ್‌ನಿಂದ ದುರಸ್ತಿ ಅಂದಾಜು ಪಟ್ಟಿ"
        ]
      }
    },
    eviction: {
      title: {
        en: "Tenant Eviction Document Checklist",
        hi: "किरायेदार बेदखली दस्तावेज़ चेकलिस्ट",
        bn: "ভাড়াটিয়া উচ্ছেদ নথিপত্র চেকলিস্ট",
        te: "కిరాయిదారు ఖాళీ చేయించే పత్రాల చెక్‌లిస్ట్",
        mr: "भाडेकरू हकालपट्टी कागदपत्रे तपासणी सूची",
        ta: "வாடகைதாரர் வெளியேற்ற ஆவண சரிபார்ப்புப் பட்டியல்",
        kn: "ಬಾಡಿಗೆದಾರ ಒಕ್ಕಲೆಬ್ಬಿಸುವ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ"
      },
      items: {
        en: [
          "Registered Tenancy Agreement",
          "Bank Ledger/Statement proving unpaid rent transactions",
          "Copy of the formal 15-day Notice of Default served",
          "Proof of service of notice (Registered Post slip / Email read receipt)",
          "Statements or communications indicating contract breach (if applicable)"
        ],
        hi: [
          "पंजीकृत किरायेदारी समझौता",
          "अवैतनिक किराए के लेनदेन को साबित करने वाला बैंक लेज़र/विवरण",
          "भेजे गए औपचारिक 15-दिवसीय डिफ़ॉल्ट नोटिस की प्रति",
          "नोटिस भेजने का प्रमाण (पंजीकृत डाक पर्ची / ईमेल रसीद)",
          "अनुबंध के उल्लंघन को दर्शाने वाले संचार/व्हाट्सएप (यदि लागू हो)"
        ],
        bn: [
          "নিবন্ধিত ভাড়া চুক্তিপত্র",
          "ভাড়া বকেয়া প্রমাণের জন্য ব্যাংকের স্টেটমেন্ট বা খতিয়ান",
          "ভাড়া পরিশোধের জন্য পাঠানো ১৫ দিনের নোটিশের কপি",
          "নোটিশ পাঠানোর প্রমাণপত্র (রেজিস্টার্ড পোস্টের রসিদ বা ইমেল স্ক্রিনশট)",
          "চুক্তিভঙ্গের লিখিত প্রমাণ বা বার্তা (যদি থাকে)"
        ],
        te: [
          "రిజిస్టర్డ్ అద్దె ఒప్పందం",
          "అద్దె చెల్లించలేదని నిరూపించే బ్యాంక్ స్టేట్‌మెంట్",
          "జారీ చేసిన 15 రోజుల బకాయిల నోటీసు కాపీ",
          "నోటీసు అందినట్లు రుజువు (పోస్టల్ రశీదు లేదా ఈమెయిల్)",
          "ఒప్పందం ఉల్లంఘించినట్లు తెలిపే మెసేజ్ వివరాలు (ఏదైనా ఉంటే)"
        ],
        mr: [
          "नोंदणीकृत भाडेकरार दस्तऐवज",
          "थकलेले भाडे सिद्ध करणारे बँक स्टेटमेंट/खातेवही",
          "पाठवलेल्या १५ दिवसांच्या औपचारिक थकबाकी नोटीसची प्रत",
          "नोटीस पोहचल्याचा पुरावा (रजिस्टर पोस्ट पावती / ईमेल वाचन पावती)",
          "करारभंग दर्शवणारे संभाषण किंवा व्हॉट्सॲप मेसेज (लागू असल्यास)"
        ],
        ta: [
          "பதிவு செய்யப்பட்ட வாடகை ஒப்பந்தம்",
          "வாடகை செலுத்தாததை நிரூபிக்கும் வங்கி கணக்கு அறிக்கை",
          "அனுப்பப்பட்ட 15 நாட்கள் வாடகை பாக்கி நோட்டீஸின் நகல்",
          "நோட்டீஸ் வழங்கியதற்கான ஆதாரம் (பதிவுத் தபால் ரசீது/மின்னஞ்சல்)",
          "ஒப்பந்த மீறலை உறுதிப்படுத்தும் உரையாடல் நகல்கள் (இருந்தால்)"
        ],
        kn: [
          "ನೋಂದಾಯಿತ ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಪತ್ರ",
          "ಬಾಡಿಗೆ ಪಾವತಿಸದಿರುವುದನ್ನು ಸಾಬೀತುಪಡಿಸುವ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್",
          "ನೀಡಲಾದ ಔಪಚಾರಿಕ 15 ದಿನಗಳ ಬಾಕಿ ನೋಟಿಸ್‌ನ ಪ್ರತಿ",
          "ನೋಟಿಸ್ ಕಳುಹಿಸಿದ ಪುರಾವೆ (ನೋಂದಾಯಿತ ಅಂಚೆ ರಶೀದಿ / ಇಮೇಲ್ ಸ್ವೀಕೃತಿ)",
          "ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆ ತಿಳಿಸುವ ಚಾಟ್ ವಿವರಗಳು (ಅನ್ವಯವಾಗುವ ಸಂದರ್ಭದಲ್ಲಿ)"
        ]
      }
    },
    criminal: {
      title: {
        en: "Criminal Offence Defense Checklist",
        hi: "आपराधिक मामले में बचाव चेकलिस्ट",
        bn: "ফৌজদারি মামলার প্রতিরক্ষামূলক চেকলিস্ট",
        te: "క్రిమినల్ కేసు డిఫెన్స్ పత్రాల చెక్‌లిస్ట్",
        mr: "गुन्हेगारी खटला बचाव कागदपत्रे तपासणी सूची",
        ta: "குற்றவியல் வழக்கு தற்காப்பு ஆவண சரிபார்ப்புப் பட்டியல்",
        kn: "ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣದ ಡಿಫೆನ್ಸ್ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ"
      },
      items: {
        en: [
          "Copy of the registered FIR (First Information Report) or Complaint Copy",
          "Proof of presence elsewhere (Alibi) like flight tickets, CCTV log, GPS history",
          "CCTV recordings of the alleged location/time showing lack of involvement",
          "Past text messages/emails showing severe personal/property disputes with complainant",
          "Names and contact details of independent eyewitnesses present"
        ],
        hi: [
          "पंजीकृत प्राथमिकी (FIR) या शिकायत की प्रति",
          "अन्यत्र उपस्थिति (Alibi) का प्रमाण जैसे हवाई टिकट, सीसीटीवी लॉग, जीपीएस इतिहास",
          "कथित स्थान/समय की सीसीटीवी रिकॉर्डिंग जो संलिप्तता की कमी दिखाती है",
          "शिकायतकर्ता के साथ गंभीर व्यक्तिगत/संपत्ति विवादों को दर्शाने वाले पुराने संदेश/ईमेल",
          "उपस्थित स्वतंत्र प्रत्यक्षदर्शियों के नाम और संपर्क विवरण"
        ],
        bn: [
          "নিবন্ধিত এফআইআর (FIR) বা অভিযোগপত্রের কপি",
          "ঘটনাস্থলে অনুপস্থিত থাকার প্রমাণ (Alibi) যেমন প্লেন/ট্রেনের টিকিট, জিপিএস লোকেশন",
          "দুর্ঘটনাস্থলের সিসিটিভি ফুটেজ যা অভিযুক্তের নির্দোষিতা প্রমাণ করে",
          "অভিযোগকারীর সাথে আগে থেকে শত্রুতা প্রমাণের মেসেজ বা ইমেল",
          "ঘটনাস্থলে উপস্থিত থাকা প্রত্যক্ষদর্শীদের নাম ও যোগাযোগের নম্বর"
        ],
        te: [
          "దాఖలైన ఎఫ్‌ఐఆర్ (FIR) కాపీ లేదా ఫిర్యాదు కాపీ",
          "ప్రమాద సమయంలో మీరు అక్కడ లేరని తెలిపే ఆధారాలు (జీపీఎస్, టికెట్లు)",
          "సంఘటన స్థలానికి చెందిన సీసీటీవీ ఫుటేజ్ ఆధారాలు",
          "ఫిర్యాదిదారుడితో పాత శత్రుత్వాన్ని తెలిపే మెసేజ్ హిస్టరీ",
          "సంఘటనను కళ్ళారా చూసిన సాక్షుల వివరాలు"
        ],
        mr: [
          "नोंदणीकृत एफआयआर (FIR) किंवा तक्रारीची प्रत",
          "घटनेच्या वेळी इतरत्र हजर असल्याचा पुरावा (Alibi) जसे की तिकिटे, जीपीएस स्थान",
          "कथित ठिकाणचे सीसीटीव्ही रेकॉर्डिंग ज्यातून संबध नसल्याचे स्पष्ट होते",
          "तक्रारदारासोबत असलेले जुने वाद सिद्ध करणारे मेसेज किंवा ईमेल",
          "घटनास्थळी उपस्थित असलेल्या स्वतंत्र प्रत्यक्षदर्शींची नावे आणि क्रमांक"
        ],
        ta: [
          "பதிவு செய்யப்பட்ட FIR அல்லது புகார் நகல்",
          "விபத்து நடந்த போது நீங்கள் அங்கில்லை என்பதற்கான ஆதாரம் (பயணச் சீட்டு, GPS)",
          "சம்பவ இடத்தின் CCTV காட்சிகள் (தொடர்பில்லை என நிரூபிக்க)",
          "புகார்தாரருடன் முந்தைய பகைமையை காட்டும் உரையாடல் ஆதாரங்கள்",
          "நேரில் பார்த்த சாட்சிகளின் பெயர்கள் மற்றும் தொலைபேசி எண்கள்"
        ],
        kn: [
          "ದಾಖಲಾದ FIR ಅಥವಾ ದೂರಿನ ಪ್ರತಿ",
          "ಪ್ರಕರಣ ನಡೆದ ಸಮಯದಲ್ಲಿ ನೀವು ಬೇರೆಡೆ ಇದ್ದೀರಿ ಎಂಬುದಕ್ಕೆ ಪುರಾವೆ (ಟಿಕೆಟ್‌ಗಳು, ಜಿಪಿಎಸ್)",
          "ಘಟನೆ ನಡೆದ ಸ್ಥಳದ ಸಿಸಿಟಿವಿ ರೆಕಾರ್ಡಿಂಗ್ ಪುರಾವೆಗಳು",
          "ದೂರುದಾರರೊಂದಿಗೆ ಹಳೆಯ ವೈಷಮ್ಯ ತೋರ್ಪಡಿಸುವ ಚಾಟ್ ವಿವರಗಳು",
          "ಘಟನೆ ನೋಡಿದ ಪ್ರತ್ಯಕ್ಷದರ್ಶಿಗಳ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು"
        ]
      }
    }
  },
  templates: {
    deposit: {
      title: "Tenant Notice for Security Deposit Refund",
      fields: [
        { id: "tenantName", label: "Tenant Full Name", placeholder: "e.g., Rohan Gupta" },
        { id: "landlordName", label: "Landlord Full Name", placeholder: "e.g., Suresh Mehta" },
        { id: "propertyAddress", label: "Rented Property Address", placeholder: "e.g., Flat 402, Green Glen Layout, Bengaluru" },
        { id: "depositAmount", label: "Deposit Amount (₹)", placeholder: "e.g., 50000" },
        { id: "vacateDate", label: "Date of Vacating", placeholder: "YYYY-MM-DD" }
      ],
      generateText: function(f) {
        return `LEGAL DEMAND NOTICE FOR RETURN OF SECURITY DEPOSIT

Date: ${new Date().toLocaleDateString()}

To,
Mr./Ms. ${f.landlordName || "[Landlord Name]"}
[Landlord Address]

Subject: Demand for Refund of Security Deposit for Premises: ${f.propertyAddress || "[Property Address]"}

Dear Sir/Madam,

Under instruction and on behalf of my client Mr./Ms. ${f.tenantName || "[Tenant Name]"}, I hereby serve you with the following legal notice:

1. That my client occupied the premises under a tenancy agreement.
2. That my client vacated the premises on ${f.vacateDate || "[Vacate Date]"} after giving proper notice and clearing all outstanding dues including electricity and water charges.
3. That at the time of commencement of tenancy, my client paid a security deposit of ₹${f.depositAmount || "[Deposit Amount]"} which was agreed to be refunded in full upon vacating.
4. That despite multiple requests and the lapse of over 30 days, you have failed and neglected to refund the said security deposit.

Therefore, you are hereby called upon to refund the entire security deposit of ₹${f.depositAmount || "[Deposit Amount]"} within fifteen (15) days of receipt of this notice, failing which my client will be constrained to initiate appropriate civil and criminal proceedings under the Model Tenancy Act and the Indian Penal Code/Bharatiya Nyaya Sanhita at your cost and consequences.

Drafted by:
Advocate Office, NyaySetu Portal
On behalf of Tenant: ${f.tenantName || "[Tenant Name]"}`;
      }
    },
    accident: {
      title: "Accident Damage Recovery Claim Notice",
      fields: [
        { id: "claimantName", label: "Claimant Full Name", placeholder: "e.g., Rajeev Kapoor" },
        { id: "driverName", label: "Opposing Driver/Owner Name", placeholder: "e.g., Vikram Singh" },
        { id: "vehicleNo", label: "Your Vehicle Registration No", placeholder: "e.g., DL-3C-AS-1234" },
        { id: "opposingVehicleNo", label: "Opposing Vehicle Registration No", placeholder: "e.g., MH-02-CD-5678" },
        { id: "accidentDate", label: "Date of Accident", placeholder: "YYYY-MM-DD" },
        { id: "damageAmount", label: "Calculated Repair Cost (₹)", placeholder: "e.g., 25000" },
        { id: "policeStation", label: "Police Station where FIR was Filed", placeholder: "e.g., Saket Police Station" }
      ],
      generateText: function(f) {
        return `LEGAL DEMAND NOTICE FOR ACCIDENT DAMAGE RECOVERY & INSURANCE COORDINATION

Date: ${new Date().toLocaleDateString()}

To,
Mr./Ms. ${f.driverName || "[Driver/Owner Name]"}
[Driver/Owner Address]

Subject: Legal Notice for recovery of damages worth ₹${f.damageAmount || "[Amount]"} caused by negligent driving of vehicle: ${f.opposingVehicleNo || "[Vehicle No]"}

Dear Sir,

Under instruction and on behalf of my client Mr. ${f.claimantName || "[Claimant Name]"}, I hereby serve you with the following legal notice:

1. That on ${f.accidentDate || "[Date]"}, my client's vehicle registration number ${f.vehicleNo || "[Your Vehicle No]"} was damaged near the intersection due to rash and negligent driving by you while operating the vehicle registration number ${f.opposingVehicleNo || "[Opposing Vehicle No]"}.
2. That the impact occurred while my client was at a standstill/driving within speed limits, which is a criminal violation under Section 281 of the Bharatiya Nyaya Sanhita / Section 279 of the Indian Penal Code.
3. That an FIR was immediately registered at the ${f.policeStation || "[Police Station Name]"} vide FIR No. [FIR/GD Number].
4. That my client has obtained a certified damage estimation sheet of ₹${f.damageAmount || "[Amount]"} from an authorized workshop for repairs.

Therefore, you are hereby called upon to pay the sum of ₹${f.damageAmount || "[Amount]"} to my client, or coordinate third-party claim settlements with your insurance provider, within fifteen (15) days of receipt of this notice, failing which my client will be constrained to file a claim petition in the Motor Accidents Claims Tribunal (MACT) and proceed with criminal prosecution at your cost and risk.

Drafted by:
Advocate Office, NyaySetu Portal
On behalf of Claimant: ${f.claimantName || "[Claimant Name]"}`;
      }
    },
    consumer: {
      title: "Product Deficiency Demand Notice",
      fields: [
        { id: "consumerName", label: "Consumer Name", placeholder: "e.g., Priya Sen" },
        { id: "merchantName", label: "Merchant/Seller Name", placeholder: "e.g., Apex Retailers Pvt. Ltd." },
        { id: "productName", label: "Product/Service Description", placeholder: "e.g., Smart TV 55-inch" },
        { id: "invoiceNo", label: "Invoice / Bill Number", placeholder: "e.g., INV/2026/908" },
        { id: "purchaseDate", label: "Purchase Date", placeholder: "YYYY-MM-DD" },
        { id: "defectDetails", label: "Describe Defect/Deficiency", placeholder: "e.g., Display screen stopped working after 3 days and service support is unresponsive." }
      ],
      generateText: function(f) {
        return `FORMAL NOTICE OF COMPLAINT UNDER THE CONSUMER PROTECTION ACT, 2019

Date: ${new Date().toLocaleDateString()}

To,
M/s ${f.merchantName || "[Merchant/Seller Name]"}
[Merchant Address]

Subject: Dispute Notice regarding Deficiency of Service and Defective Product - ${f.productName || "[Product Name]"}

Dear Sir/Madam,

Under instruction and on behalf of my client Mr./Ms. ${f.consumerName || "[Consumer Name]"}, I hereby serve you with this legal notice:

1. That my client purchased a ${f.productName || "[Product Description]"} from your outlet/platform vide Invoice No. ${f.invoiceNo || "[Invoice No]"} dated ${f.purchaseDate || "[Purchase Date]"} for valuable consideration.
2. That shortly after purchase, the product/service exhibited severe defects: ${f.defectDetails || "[Describe Defect]"}
3. That my client contacted your support team on several occasions, but you have failed to resolve the issue, replace the product, or issue a refund, which amounts to a deficiency of service under Section 2(11) of the Consumer Protection Act, 2019.

Therefore, you are hereby called upon to repair, replace, or refund the full cost of the product, along with a sum of ₹10,000 towards mental harassment and travel costs, within fifteen (15) days of receipt of this notice, failing which my client shall file a formal complaint before the Consumer Disputes Redressal Commission at your cost and risk.

Drafted by:
Advocate Office, NyaySetu Portal
On behalf of Consumer: ${f.consumerName || "[Consumer Name]"}`;
      }
    },
    eviction: {
      title: "Eviction Notice to Tenant for Rent Default",
      fields: [
        { id: "landlordName", label: "Landlord Full Name", placeholder: "e.g., Suresh Mehta" },
        { id: "tenantName", label: "Tenant Full Name", placeholder: "e.g., Rohan Gupta" },
        { id: "propertyAddress", label: "Rented Property Address", placeholder: "e.g., Flat 402, Green Glen Layout, Bengaluru" },
        { id: "unpaidMonths", label: "Number of Unpaid Months", placeholder: "e.g., 3" },
        { id: "monthlyRent", label: "Monthly Rent Amount (₹)", placeholder: "e.g., 20000" },
        { id: "totalArrears", label: "Total Rent Owed (₹)", placeholder: "e.g., 60000" }
      ],
      generateText: function(f) {
        return `FORMAL EVICTION NOTICE AND DEMAND FOR PAYMENT OF RENT ARREARS

Date: ${new Date().toLocaleDateString()}

To,
Mr./Ms. ${f.tenantName || "[Tenant Name]"}
Tenant, ${f.propertyAddress || "[Property Address]"}

Subject: Notice to Vacate Premises due to Non-Payment of Rent and Lease Default

Dear Mr./Ms. ${f.tenantName || "[Tenant Name]"},

Under instructions and on behalf of your landlord Mr./Ms. ${f.landlordName || "[Landlord Name]"}, I hereby serve you with this formal Notice to Vacate:

1. That you are occupying the premises located at ${f.propertyAddress || "[Property Address]"} under a tenancy agreement.
2. That under the agreement, you are obligated to pay a monthly rent of ₹${f.monthlyRent || "[Rent]"} on or before the 5th of every calendar month.
3. That you have failed, neglected, and defaulted in paying the rent for the last ${f.unpaidMonths || "[Months]"} consecutive months, amounting to a total outstanding arrears of ₹${f.totalArrears || "[Arrears]"}.
4. That despite multiple reminders, you have failed to clear the dues, which constitutes a fundamental breach of lease agreement and a ground for eviction under Section 21 of the Model Tenancy Act.

Therefore, you are hereby called upon to pay the entire rent arrears of ₹${f.totalArrears || "[Arrears]"} and hand over vacant possession of the premises to my client within fifteen (15) days of receipt of this notice, failing which my client will be constrained to initiate eviction and recovery proceedings in the Rent Tribunal at your cost and risk.

Drafted by:
Advocate Office, NyaySetu Portal
On behalf of Landlord: ${f.landlordName || "[Landlord Name]"}`;
      }
    },
    criminal: {
      title: "Anticipatory Bail Petition Draft Outline",
      fields: [
        { id: "petitionerName", label: "Petitioner Full Name", placeholder: "e.g., Aman Saxena" },
        { id: "fatherName", label: "Petitioner's Father Name", placeholder: "e.g., Ramesh Saxena" },
        { id: "residenceAddress", label: "Residential Address", placeholder: "e.g., C-23, Defence Colony, New Delhi" },
        { id: "opposingParty", label: "Opposing Party / State", placeholder: "e.g., State of NCT of Delhi" },
        { id: "firNo", label: "FIR / GD Number (if known)", placeholder: "e.g., FIR No. 240/2026 or 'Pre-FIR'" },
        { id: "policeStation", label: "Police Station Jurisdiction", placeholder: "e.g., Saket Police Station" },
        { id: "apprehensionReason", label: "Reason for Apprehending Arrest", placeholder: "e.g., False implication in suicide/murder allegations due to property disputes." }
      ],
      generateText: function(f) {
        return `IN THE COURT OF THE SESSIONS JUDGE AT DISTRICT COURT, NEW DELHI
CRIMINAL BAIL APPLICATION NO. ______ OF 2026

IN THE MATTER OF:
Mr. ${f.petitionerName || "[Petitioner Name]"}
S/o Mr. ${f.fatherName || "[Father Name]"}
R/o ${f.residenceAddress || "[Address]"}
... PETITIONER

VERSUS
${f.opposingParty || "The State"}
Through Officer-in-Charge, ${f.policeStation || "[Police Station]"}
... RESPONDENT

APPLICATION UNDER SECTION 482 OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 (OR SECTION 438 OF CrPC) FOR GRANT OF ANTICIPATORY BAIL

Most Respectfully Showeth:

1. That the Petitioner is a law-abiding citizen residing at the address mentioned above.
2. That the Petitioner apprehends arrest in connection with registered/anticipated ${f.firNo || "[FIR Number]"} at ${f.policeStation || "[Police Station]"} for non-bailable offences (Section 101/108 of BNS or Section 302/306 of IPC).
3. That the Petitioner is innocent and has been falsely implicated in this matter due to: ${f.apprehensionReason || "[Specify Reasons/Enmity]"}.
4. That the Petitioner has deep roots in society, has no prior criminal records, is ready to cooperate with the police investigation, and is not a flight risk.

PRAYER:
It is therefore most respectfully prayed that in the event of arrest, the Petitioner be released on bail on such terms and conditions as this Honorable Court deems fit, in the interest of justice.

Petitioner: ${f.petitionerName || "[Petitioner Name]"}
Through Counsel: Criminal Defense Division, NyaySetu Portal`;
      }
    }
  }
};
