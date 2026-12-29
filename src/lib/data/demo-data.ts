import type {
  KnowledgeGapRecord,
  LearningSession,
  SchoolNoticeRecord,
} from "@/types";

export const SAMPLE_STUDENT_QUESTIONS = {
  en: [
    "Why is the derivative of x² equal to 2x?",
    "How do we balance a chemical equation?",
    "Why does the sky look blue during the day?",
    "How do fractions like 1/2 + 1/3 add up to 5/6?",
  ],
  te: [
    "x² యొక్క అవకలజం 2x ఎందుకు అవుతుంది?",
    "భిన్నాలను 1/2 + 1/3 = 5/6 అని ఎలా కూడుతాము?",
    "పగటిపూట ఆకాశం నీలంగా ఎందుకు కనిపిస్తుంది?",
    "రసాయన సమీకరణాన్ని ఎలా సమతుల్యం చేయాలి?",
  ],
};

export const INITIAL_DEMO_GAPS: KnowledgeGapRecord[] = [
  {
    id: "gap-1",
    subject: "Mathematics",
    concept: "Average Rate of Change (Slope)",
    prerequisiteFor: "Derivative of x²",
    severity: "foundational",
    evidenceSummary:
      "Synthetic demo record: student answered correctly for constant speed but paused when interval Δx approached 0.",
    status: "open",
    createdAt: "2026-12-26T09:15:00Z",
  },
  {
    id: "gap-2",
    subject: "Mathematics",
    concept: "Common Denominators in Fractions",
    prerequisiteFor: "Adding Unlike Fractions",
    severity: "foundational",
    evidenceSummary:
      "Synthetic demo record: added numerators and denominators directly (1/2 + 1/3 = 2/5) before guided check.",
    status: "in_progress",
    createdAt: "2026-12-24T15:30:00Z",
  },
  {
    id: "gap-3",
    subject: "Physics",
    concept: "Wavelength of Visible Light",
    prerequisiteFor: "Rayleigh Scattering",
    severity: "moderate",
    evidenceSummary:
      "Synthetic demo record: recalled rainbow colours but needed review on which colour has a shorter wavelength.",
    status: "resolved",
    createdAt: "2026-12-20T11:00:00Z",
  },
];

export const INITIAL_DEMO_SESSIONS: LearningSession[] = [
  {
    id: "session-demo-1",
    subject: "Mathematics",
    topic: "Derivatives & Rate of Change",
    originalQuestion: "Why is the derivative of x² equal to 2x?",
    language: "en",
    createdAt: "2026-12-26T09:10:00Z",
    status: "active",
    gapIdentified: "Average Rate of Change (Slope)",
    response: {
      mode: "demo",
      language: "en",
      subject: "Mathematics",
      topic: "Derivatives & Rate of Change",
      originalQuestion: "Why is the derivative of x² equal to 2x?",
      understandingQuestion:
        "You want to understand the reason behind the rule d/dx (x²) = 2x, not just memorize it. That means seeing how fast the area of a square (or height of the curve y = x²) changes when x grows by a tiny step.",
      prerequisites: [
        {
          id: "pre-exp",
          concept: "Expanding (x + h)²",
          description: "Using the algebraic identity (a + b)² = a² + 2ab + b².",
          level: "foundational",
          status: "unassessed",
        },
        {
          id: "pre-slope",
          concept: "Slope / Rate of Change",
          description: "How much y changes when x increases: (y₂ − y₁) / (x₂ − x₁).",
          level: "foundational",
          status: "unassessed",
          dependsOn: ["pre-exp"],
        },
        {
          id: "pre-limit",
          concept: "Intuition of a Limit (h → 0)",
          description: "Looking at what happens as the tiny step h becomes close to zero.",
          level: "intermediate",
          status: "unassessed",
          dependsOn: ["pre-slope"],
        },
        {
          id: "target-deriv",
          concept: "Derivative of x² = 2x",
          description: "Combining expansion, slope, and limit to find instantaneous rate of change.",
          level: "target",
          status: "unassessed",
          dependsOn: ["pre-limit"],
        },
      ],
      knowledgeCheck: {
        conceptId: "pre-exp",
        concept: "Expanding (x + h)²",
        question: "Before we zoom into calculus, how would you expand (x + h)²?",
        options: ["x² + h²", "x² + 2xh + h²", "2x + 2h", "Not sure yet"],
        whyAsked:
          "Because the definition of a derivative compares (x + h)² with x². I will only assess what you understand once you answer.",
      },
      gapAnalysis: {
        status: "awaiting_evidence",
        identifiedGap: null,
        evidenceNote:
          "No knowledge gap is assumed yet. Answer the quick knowledge check above so Vidya Mitra can diagnose your exact starting point.",
        uncertaintyNote:
          "Vidya Mitra bases mastery assessments only on your actual responses, never on guesses.",
      },
      missingConceptLesson: {
        title: "Visualizing Rate of Change on a Square",
        simpleExplanation:
          "Imagine a square of side x. Its area is x². If you increase the side by a tiny amount h, you add two thin rectangular strips of area x·h each (total 2xh) and one tiny corner square of area h².",
        analogy:
          "When h is super tiny (like 0.001 cm), the corner square h² (0.000001) is negligible compared to the two strips 2xh.",
        keyTakeaway: "Extra area ÷ tiny step h = (2xh + h²) / h = 2x + h → 2x as h shrinks to 0.",
      },
      originalQuestionSolution: {
        stepByStep: [
          "Start with the slope formula between x and x + h: [(x + h)² − x²] / h.",
          "Expand (x + h)² = x² + 2xh + h².",
          "Subtract x²: you are left with (2xh + h²) / h.",
          "Divide every term by h: 2x + h.",
          "Now let the tiny step h approach 0. The remaining term is 2x!",
        ],
        finalAnswer: "d/dx (x²) = 2x",
        summary:
          "The derivative is 2x because increasing x by a tiny step h adds two strips of length x (2xh) plus a vanishingly tiny corner (h²).",
      },
      practiceQuestion: {
        id: "prac-deriv-1",
        question: "Using the same idea of expanding (x + h)³, or the pattern you just saw, what is the slope formula result for f(x) = 3x² at x = 2?",
        hint: "If d/dx(x²) = 2x, then d/dx(3x²) = 3 · 2x = 6x.",
        expectedAnswer: "12",
        difficulty: "medium",
      },
      spokenSummary:
        "You asked why the derivative of x squared is 2x. To check your starting point, first try expanding x plus h whole squared. Once you answer, I will adapt the explanation to the exact concept you need.",
    },
  },
];

export const SAMPLE_SCHOOL_NOTICES: SchoolNoticeRecord[] = [
  {
    id: "notice-sample-1",
    fileName: "ZP_High_School_SA1_Exam_Circular.txt",
    fileType: "text/plain",
    title: "SA-1 Summative Assessment & Scholarship Verification Circular",
    uploadedAt: "2026-12-27T10:00:00Z",
    sourceLanguage: "en",
    isSample: true,
    extractedText: `ZILLA PARISHAD HIGH SCHOOL, MANGALAGIRI (GUNTUR DISTRICT, AP)
CIRCULAR No. ZPHS/2026/114                                Date: 27 December 2026

Subject: Summative Assessment-1 (SA-1) Schedule & Parent-Teacher Meeting Notice

Dear Parents and Guardians,

This is to inform all parents of Classes 6 to 10 that the Summative Assessment-1 (SA-1) examinations will commence from 5 January 2027 and conclude on 12 January 2027. Examinations will be conducted in the morning session from 9:30 AM to 12:30 PM. Students must report to school by 9:00 AM in proper school uniform.

Hall tickets will be distributed on 2 January 2027 during the mandatory Parent-Teacher Meeting (PTM) from 10:00 AM to 1:00 PM. Attendance of at least one parent/guardian is compulsory to collect the student's progress card and sign the attendance consent sheet.

Additionally, families eligible for the AP Post-Matric / Pre-Matric scholarship verification must submit the following documents to the class teacher on or before 8 January 2027:
1. Copy of Student Aadhaar Card (linked to bank account)
2. Copy of Parent Income Certificate issued within the last 1 year
3. Two recent passport-size photographs of the student
4. Previous class marks memo photocopy

Please note: No late submissions for scholarship verification will be accepted after 8 January 2027. Students are not permitted to carry electronic watches or mobile phones inside the exam hall.

For any queries, please contact the Headmaster's Office between 10:00 AM and 3:30 PM on working days.

Sd/-
Headmaster, ZP High School, Mangalagiri`,
    summary: {
      mode: "demo",
      language: "en",
      whatItSays:
        "This circular from ZP High School, Mangalagiri informs parents of Classes 6 to 10 about the SA-1 exam dates (5–12 January 2027), a compulsory Parent-Teacher Meeting on 2 January 2027 to collect hall tickets, and scholarship document submission due by 8 January 2027.",
      importantInfo: [
        "Applies to Classes 6 to 10.",
        "SA-1 exams run in the morning from 9:30 AM to 12:30 PM; students must reach by 9:00 AM in uniform.",
        "At least one parent/guardian must attend the PTM on 2 January 2027 (10:00 AM – 1:00 PM).",
        "Electronic watches and mobile phones are not allowed inside the exam hall.",
        "Headmaster's Office contact hours: 10:00 AM – 3:30 PM on working days.",
      ],
      whatToDo: [
        "Attend the Parent-Teacher Meeting on 2 January 2027 to collect the hall ticket and sign the consent sheet.",
        "Ensure your child reaches school by 9:00 AM in proper uniform on all exam days.",
        "If eligible for the scholarship, gather the 4 listed documents and submit them to the class teacher by 8 January 2027.",
      ],
      importantDates: [
        { label: "PTM & Hall Ticket Distribution", date: "2 January 2027 (10:00 AM – 1:00 PM)", isDeadline: true },
        { label: "SA-1 Exams Begin", date: "5 January 2027 (9:30 AM – 12:30 PM)", isDeadline: false },
        { label: "Scholarship Document Deadline", date: "8 January 2027", isDeadline: true },
        { label: "SA-1 Exams End", date: "12 January 2027", isDeadline: false },
      ],
      requiredDocuments: [
        "Copy of Student Aadhaar Card (linked to bank account)",
        "Copy of Parent Income Certificate (issued within the last 1 year)",
        "Two recent passport-size photographs of the student",
        "Photocopy of previous class marks memo",
      ],
      actionChecklist: [
        {
          id: "chk-1",
          task: "Attend PTM on 2 Jan 2027 (10 AM–1 PM) to collect hall ticket & sign consent",
          completed: false,
          priority: "high",
          dueBy: "2 Jan 2027",
        },
        {
          id: "chk-2",
          task: "Keep school uniform ready and ensure reporting by 9:00 AM from 5 Jan",
          completed: false,
          priority: "medium",
          dueBy: "5 Jan 2027",
        },
        {
          id: "chk-3",
          task: "Submit Aadhaar, Income Certificate, 2 photos & marks memo (if scholarship eligible)",
          completed: false,
          priority: "high",
          dueBy: "8 Jan 2027",
        },
        {
          id: "chk-4",
          task: "Make sure student does not carry electronic watch or mobile phone to exam",
          completed: false,
          priority: "medium",
          dueBy: "5 Jan 2027",
        },
      ],
      missingInfoNote:
        "The circular does not mention the subject-wise exam timetable, exam fee (if any), or the school office phone number.",
      spokenSummary:
        "This school circular announces SA-1 exams from January 5 to 12, 2027. First, please attend the mandatory Parent-Teacher Meeting on January 2 to collect the hall ticket. If eligible for the scholarship, submit four documents by January 8, including Aadhaar, income certificate, two photos, and previous marks memo.",
    },
  },
  {
    id: "notice-sample-2",
    fileName: "Mandal_School_Health_Vaccination_Camp.txt",
    fileType: "text/plain",
    title: "School Health Check-up & Nutrition Camp Notice",
    uploadedAt: "2026-12-22T11:30:00Z",
    sourceLanguage: "en",
    isSample: true,
    extractedText: `MPUPS SCHOOL, VIJAYAWADA RURAL
NOTICE                                                    Date: 22 December 2026

Subject: Free Dental, Vision & Nutrition Health Check-up Camp

Dear Parents,
The Primary Health Centre (PHC) team will conduct a free health screening camp on campus on 4 January 2027 from 9:30 AM to 2:00 PM for Classes 1 to 8.

Parents who wish for their child to participate should send the signed consent slip attached to this diary note by 31 December 2026. If your child currently takes regular medication or wears spectacles, please carry a copy of the doctor's prescription or spectacles on the camp day.

Light refreshments (mid-day meal and boiled egg/banana) will be provided as usual. No fee is charged for this check-up.

Sd/-
Headmistress`,
    summary: {
      mode: "demo",
      language: "en",
      whatItSays:
        "MPUPS School, Vijayawada Rural is organizing a free dental, vision, and nutrition health check-up camp for Classes 1 to 8 on 4 January 2027 with the Primary Health Centre team.",
      importantInfo: [
        "Free of cost — no fee is charged.",
        "For Classes 1 to 8, from 9:30 AM to 2:00 PM.",
        "Mid-day meal and refreshments will be provided as usual.",
      ],
      whatToDo: [
        "Sign and return the consent slip by 31 December 2026 if you want your child to participate.",
        "Send doctor's prescription or spectacles if your child uses them.",
      ],
      importantDates: [
        { label: "Consent Slip Submission Deadline", date: "31 December 2026", isDeadline: true },
        { label: "Free Health Check-up Camp", date: "4 January 2027 (9:30 AM – 2:00 PM)", isDeadline: false },
      ],
      requiredDocuments: [
        "Signed consent slip from diary note",
        "Doctor's prescription copy (only if student takes regular medication)",
      ],
      actionChecklist: [
        {
          id: "chk-h1",
          task: "Sign and send consent slip to class teacher",
          completed: false,
          priority: "high",
          dueBy: "31 Dec 2026",
        },
        {
          id: "chk-h2",
          task: "Send spectacles / medication note if applicable",
          completed: false,
          priority: "medium",
          dueBy: "4 Jan 2027",
        },
      ],
      missingInfoNote:
        "The notice does not mention whether parents are required to attend in person during the health camp.",
      spokenSummary:
        "A free health check-up camp for Classes 1 to 8 will be held on January 4, 2027. Please sign and send the consent slip by December 31, 2026. There is no fee.",
    },
  },
];

// Clearly labelled ILLUSTRATIVE DEMONSTRATION DATA for the Admin Dashboard
export const ADMIN_DEMO_METRICS = {
  summaryCards: [
    { id: "students", label: "Students Supported (Demo)", value: "1,280", change: "+18% vs last month", accent: "blue" },
    { id: "sessions", label: "Learning Sessions (Demo)", value: "4,640", change: "Avg 14 mins / session", accent: "navy" },
    { id: "gaps", label: "Knowledge Gaps Identified (Demo)", value: "2,190", change: "64% resolved after lesson", accent: "green" },
    { id: "notices", label: "Notices Explained (Demo)", value: "312", change: "1,840 parent interactions", accent: "amber" },
  ],
  weeklyActivity: [
    { week: "Wk 1", studentSessions: 520, gapsResolved: 210, noticesExplained: 38 },
    { week: "Wk 2", studentSessions: 680, gapsResolved: 295, noticesExplained: 44 },
    { week: "Wk 3", studentSessions: 740, gapsResolved: 360, noticesExplained: 52 },
    { week: "Wk 4", studentSessions: 820, gapsResolved: 410, noticesExplained: 58 },
    { week: "Wk 5", studentSessions: 910, gapsResolved: 495, noticesExplained: 61 },
    { week: "Wk 6", studentSessions: 970, gapsResolved: 540, noticesExplained: 59 },
  ],
  knowledgeGapCategories: [
    { category: "Fractions & Ratios", count: 480 },
    { category: "Algebraic Identities", count: 420 },
    { category: "Rate of Change / Slope", count: 310 },
    { category: "Chemical Balancing", count: 290 },
    { category: "Grammar & Reading", count: 360 },
    { category: "Optics & Motion", count: 330 },
  ],
  languageDistribution: [
    { name: "Telugu Voice/Text", value: 58, color: "#2563EB" },
    { name: "English", value: 29, color: "#14213D" },
    { name: "Mixed (Code-switched)", value: 13, color: "#16A34A" },
  ],
  noticeTypes: [
    { type: "Exams & PTM", count: 96 },
    { type: "Scholarships", count: 74 },
    { type: "Health & Meals", count: 58 },
    { type: "Holidays & Timing", count: 49 },
    { type: "Competitions", count: 35 },
  ],
  districtReadiness: [
    { district: "Guntur (Demo Pilot)", schools: 14, parentsActive: 490, voiceUsagePct: 68 },
    { district: "NTR / Vijayawada (Demo)", schools: 12, parentsActive: 410, voiceUsagePct: 62 },
    { district: "Visakhapatnam (Demo)", schools: 10, parentsActive: 355, voiceUsagePct: 54 },
    { district: "Tirupati (Demo)", schools: 8, parentsActive: 265, voiceUsagePct: 64 },
  ],
};
