import type { Language } from "@/types";

export const copy = {
  en: {
    brand: "Vidya Mitra",
    tagline: "AI Voice-First Educational Companion",
    nav: {
      home: "Home",
      students: "For Students",
      parents: "For Parents",
      impact: "Our Impact",
      about: "About",
      getStarted: "Get Started",
    },
    hero: {
      badge: "Built for Andhra Pradesh School Education",
      title: "Every Student Deserves to Be Understood.",
      subtitle:
        "An intelligent educational companion that identifies learning gaps, connects families with schools, and makes quality educational support accessible through voice.",
      primaryCta: "Start Learning",
      secondaryCta: "Explore for Parents",
      trustLine: "Telugu & English · Voice-First · Grounded AI",
    },
    pillarsTitle: "Four Connected Pillars of Educational Support",
    pillarsSubtitle:
      "Designed to work together for students, parents, teachers, and school administrators.",
    howItWorksTitle: "How Vidya Mitra Works",
    studentJourney: "Student Journey",
    parentJourney: "Parent Journey",
    modeBannerLive: "Live Gemini AI Connected",
    modeBannerDemo: "Demonstration Mode · Set GEMINI_API_KEY for live Gemini AI",
    student: {
      welcome: "Welcome back",
      dashboardTitle: "Student Learning Hub",
      askTitle: "Ask Your Question",
      askPlaceholder: "e.g., Why is the derivative of x² equal to 2x?",
      askCta: "Open AI Tutor",
      continueLearning: "Continue Learning",
      learningProgress: "Learning Progress",
      knowledgeGaps: "Identified Knowledge Gaps",
      practiceTitle: "Practice Questions",
      recentSessions: "Recent Learning Sessions",
      voiceHelper: "Speak your question in Telugu or English",
    },
    parent: {
      title: "Parent–School Communication Bridge",
      subtitle:
        "Upload any school circular (PDF, DOCX, or photo) and get a simple Telugu or English explanation, deadlines, and an action checklist.",
      uploadTitle: "Upload School Notice",
      uploadHint: "Supports PDF, DOCX, TXT, PNG, JPG, WEBP up to 8 MB",
      analyzeBtn: "Understand Notice",
      askNoticeTitle: "Ask About This Notice",
      askNoticePlaceholder: "e.g., What is the last date to submit the form?",
      importantDates: "Important Dates",
      actionChecklist: "Action Checklist",
      previousNotices: "Saved & Sample Notices",
      requiredDocs: "Required Documents",
    },
    admin: {
      title: "Educational Impact Dashboard",
      subtitle:
        "Illustrative overview of how Vidya Mitra supports students, Telugu-speaking families, and school communication.",
      demoWarning: "Demonstration Data — Illustrative metrics only, not actual government-wide statistics.",
    },
    voice: {
      startListening: "Speak",
      stopListening: "Stop listening",
      listening: "Listening… speak now",
      readAloud: "Listen",
      stopAudio: "Stop audio",
      unsupported: "Voice recognition is not supported in this browser. You can type below.",
      micDenied: "Microphone permission was denied. Please allow microphone access in your browser settings.",
    },
  },
  te: {
    brand: "విద్యా మిత్ర",
    tagline: "వాయిస్-ఆధారిత AI విద్యా సహాయకుడు",
    nav: {
      home: "హోమ్",
      students: "విద్యార్థుల కోసం",
      parents: "తల్లిదండ్రుల కోసం",
      impact: "మా ప్రభావం",
      about: "గురించి",
      getStarted: "ప్రారంభించండి",
    },
    hero: {
      badge: "ఆంధ్రప్రదేశ్ పాఠశాల విద్య కోసం రూపొందించబడింది",
      title: "ప్రతి విద్యార్థి అర్థం చేసుకోబడాలి.",
      subtitle:
        "అభ్యసన లోపాలను గుర్తించే, కుటుంబాలను పాఠశాలలతో అనుసంధానించే, మరియు వాయిస్ ద్వారా నాణ్యమైన విద్యా సహాయాన్ని అందించే తెలివైన విద్యా సహాయకుడు.",
      primaryCta: "నేర్చుకోవడం ప్రారంభించండి",
      secondaryCta: "తల్లిదండ్రుల కోసం చూడండి",
      trustLine: "తెలుగు & ఇంగ్లీష్ · వాయిస్-ఫస్ట్ · ఆధారపూరిత AI",
    },
    pillarsTitle: "విద్యా సహాయం యొక్క నాలుగు అనుసంధాన స్తంభాలు",
    pillarsSubtitle:
      "విద్యార్థులు, తల్లిదండ్రులు, ఉపాధ్యాయులు మరియు పాఠశాల అధికారుల కోసం రూపొందించబడింది.",
    howItWorksTitle: "విద్యా మిత్ర ఎలా పనిచేస్తుంది",
    studentJourney: "విద్యార్థి ప్రయాణం",
    parentJourney: "తల్లిదండ్రుల ప్రయాణం",
    modeBannerLive: "లైవ్ Gemini AI కనెక్ట్ చేయబడింది",
    modeBannerDemo: "డెమాన్‌స్ట్రేషన్ మోడ్ · లైవ్ Gemini AI కోసం GEMINI_API_KEY సెట్ చేయండి",
    student: {
      welcome: "తిరిగి స్వాగతం",
      dashboardTitle: "విద్యార్థి అభ్యసన కేంద్రం",
      askTitle: "మీ ప్రశ్నను అడగండి",
      askPlaceholder: "ఉదా: x² యొక్క అవకలజం 2x ఎందుకు అవుతుంది?",
      askCta: "AI ట్యూటర్ తెరవండి",
      continueLearning: "నేర్చుకోవడం కొనసాగించండి",
      learningProgress: "అభ్యసన పురోగతి",
      knowledgeGaps: "గుర్తించిన జ్ఞాన లోపాలు",
      practiceTitle: "అభ్యాస ప్రశ్నలు",
      recentSessions: "ఇటీవలి అభ్యసన సెషన్లు",
      voiceHelper: "తెలుగు లేదా ఇంగ్లీష్‌లో మీ ప్రశ్నను మాట్లాడండి",
    },
    parent: {
      title: "తల్లిదండ్రులు–పాఠశాల సమాచార వారధి",
      subtitle:
        "ఏదైనా పాఠశాల నోటీసును (PDF, DOCX, లేదా ఫోటో) అప్‌లోడ్ చేసి, సులభమైన తెలుగు లేదా ఇంగ్లీష్ వివరణ, తేదీలు మరియు చేయాల్సిన పనుల జాబితాను పొందండి.",
      uploadTitle: "పాఠశాల నోటీసు అప్‌లోడ్ చేయండి",
      uploadHint: "8 MB వరకు PDF, DOCX, TXT, PNG, JPG, WEBP ఫైళ్లకు మద్దతు",
      analyzeBtn: "నోటీసును అర్థం చేసుకోండి",
      askNoticeTitle: "ఈ నోటీసు గురించి అడగండి",
      askNoticePlaceholder: "ఉదా: ఫారమ్ సమర్పించడానికి చివరి తేదీ ఎప్పుడు?",
      importantDates: "ముఖ్యమైన తేదీలు",
      actionChecklist: "చేయాల్సిన పనుల జాబితా",
      previousNotices: "సేవ్ చేసిన & నమూనా నోటీసులు",
      requiredDocs: "అవసరమైన పత్రాలు",
    },
    admin: {
      title: "విద్యా ప్రభావ డాష్‌బోర్డ్",
      subtitle:
        "విద్యా మిత్ర విద్యార్థులకు, తెలుగు మాట్లాడే కుటుంబాలకు మరియు పాఠశాల సమాచారానికి ఎలా సహాయపడుతుందో చూపించే ఉదాహరణ వివరాలు.",
      demoWarning: "డెమాన్‌స్ట్రేషన్ డేటా — ఇవి ఉదాహరణ గణాంకాలు మాత్రమే, ప్రభుత్వ స్థాయి వాస్తవ గణాంకాలు కావు.",
    },
    voice: {
      startListening: "మాట్లాడండి",
      stopListening: "వినడం ఆపండి",
      listening: "వింటోంది… ఇప్పుడు మాట్లాడండి",
      readAloud: "వినండి",
      stopAudio: "ఆడియో ఆపండి",
      unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. మీరు క్రింద టైప్ చేయవచ్చు.",
      micDenied: "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతి ఇవ్వండి.",
    },
  },
} as const;

export function getCopy(lang: Language) {
  return copy[lang] ?? copy.en;
}
