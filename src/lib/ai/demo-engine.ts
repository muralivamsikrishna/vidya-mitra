import type {
  AssessmentResult,
  Language,
  NoticeChecklistItem,
  NoticeDateItem,
  NoticeQAResponse,
  NoticeSummaryPayload,
  PracticeFeedback,
  PracticeQuestion,
  TutorResponsePayload,
} from "@/types";

export function buildDemoTutorResponse(
  question: string,
  language: Language
): TutorResponsePayload {
  const q = question.toLowerCase();

  // Derivative of x^2
  if (q.includes("derivative") || q.includes("x²") || q.includes("x^2") || q.includes("అవకలజం")) {
    if (language === "te") {
      return {
        mode: "demo",
        language: "te",
        subject: "గణితం (Mathematics)",
        topic: "అవకలజం & మార్పు రేటు",
        originalQuestion: question,
        understandingQuestion:
          "x² యొక్క అవకలజం (derivative) 2x ఎందుకు అవుతుందో కేవలం గుర్తుంచుకోవడం కాకుండా, దాని వెనుక ఉన్న కారణాన్ని మీరు అర్థం చేసుకోవాలనుకుంటున్నారు.",
        prerequisites: [
          {
            id: "pre-exp",
            concept: "(x + h)² విస్తరణ",
            description: "(a + b)² = a² + 2ab + b² సూత్రాన్ని ఉపయోగించడం.",
            level: "foundational",
            status: "unassessed",
          },
          {
            id: "pre-slope",
            concept: "వాలు / మార్పు రేటు",
            description: "x మారినప్పుడు y ఎంత మారుతుందో కొలవడం: (y₂ − y₁) / (x₂ − x₁).",
            level: "foundational",
            status: "unassessed",
            dependsOn: ["pre-exp"],
          },
          {
            id: "pre-limit",
            concept: "అవధి (Limit h → 0)",
            description: "చాలా చిన్న అడుగు h సున్నాకు దగ్గరగా వెళ్ళినప్పుడు ఏమి జరుగుతుందో చూడటం.",
            level: "intermediate",
            status: "unassessed",
            dependsOn: ["pre-slope"],
          },
          {
            id: "target-deriv",
            concept: "x² యొక్క అవకలజం = 2x",
            description: "విస్తరణ, వాలు, మరియు అవధిని కలిపి తక్షణ మార్పు రేటును కనుగొనడం.",
            level: "target",
            status: "unassessed",
            dependsOn: ["pre-limit"],
          },
        ],
        knowledgeCheck: {
          conceptId: "pre-exp",
          concept: "(x + h)² విస్తరణ",
          question: "మనం కలనగణితం (calculus) లోకి వెళ్లే ముందు: (x + h)² ను ఎలా విస్తరిస్తారు?",
          options: ["x² + h²", "x² + 2xh + h²", "2x + 2h", "ఇంకా ఖచ్చితంగా తెలియదు"],
          whyAsked:
            "అవకలజ సూత్రంలో (x + h)² మరియు x² మధ్య తేడాను ఉపయోగిస్తాము. మీ జవాబు ఆధారంగా మాత్రమే మీ అవగాహనను అంచనా వేస్తాము.",
        },
        gapAnalysis: {
          status: "awaiting_evidence",
          identifiedGap: null,
          evidenceNote:
            "ఇంకా ఏ లోపం గుర్తించబడలేదు. దయచేసి పై చిన్న ప్రశ్నకు జవాబు ఇవ్వండి — మీ జవాబు ఆధారంగా మాత్రమే విద్యా మిత్ర లోపాన్ని గుర్తిస్తుంది.",
          uncertaintyNote:
            "ఆధారాలు లేకుండా విద్యార్థికి ఏది తెలుసో ఊహించబడదు.",
        },
        missingConceptLesson: {
          title: "చతురస్రంపై మార్పు రేటును ఊహించుకోండి",
          simpleExplanation:
            "ఒక చతురస్రం భుజం పొడవు x అనుకోండి. దాని వైశాల్యం x². భుజాన్ని చాలా చిన్న మొత్తం h పెంచితే, రెండు సన్నని దీర్ఘచతురస్రాకార పట్టీలు (2xh) మరియు మూలలో ఒక చాలా చిన్న చతురస్రం (h²) తోడవుతాయి.",
          analogy:
            "h చాలా చిన్నది అయితే (ఉదా: 0.001), మూల చతురస్రం h² (0.000001) ను వదిలివేయవచ్చు.",
          keyTakeaway: "అదనపు వైశాల్యం ÷ చిన్న మార్పు h = (2xh + h²)/h = 2x + h → 2x.",
        },
        originalQuestionSolution: {
          stepByStep: [
            "వాలు సూత్రంతో ప్రారంభించండి: [(x + h)² − x²] / h.",
            "(x + h)² = x² + 2xh + h² అని విస్తరించండి.",
            "x² తీసివేయండి: (2xh + h²) / h మిగులుతుంది.",
            "h తో భాగించండి: 2x + h వస్తుంది.",
            "h → 0 అయినప్పుడు, సమాధానం 2x అవుతుంది!",
          ],
          finalAnswer: "d/dx (x²) = 2x",
          summary: "x ని కొంచెం పెంచినప్పుడు వైశాల్యం 2x రేటుతో పెరుగుతుంది.",
        },
        practiceQuestion: {
          id: "prac-te-deriv",
          question: "ఇదే నమూనా ప్రకారం, f(x) = 3x² యొక్క అవకలజం విలువ x = 2 వద్ద ఎంత?",
          hint: "d/dx(x²) = 2x అయితే, d/dx(3x²) = 6x.",
          expectedAnswer: "12",
          difficulty: "medium",
        },
        spokenSummary:
          "మీరు x స్క్వేర్ యొక్క అవకలజం 2x ఎందుకు అవుతుందో అడిగారు. ముందుగా మీ అవగాహనను తెలుసుకోవడానికి, x ప్లస్ h హోల్ స్క్వేర్‌ను ఎలా విస్తరిస్తారో చెప్పండి.",
      };
    }

    return {
      mode: "demo",
      language: "en",
      subject: "Mathematics",
      topic: "Derivatives & Rate of Change",
      originalQuestion: question,
      understandingQuestion:
        "You want to understand why the derivative of x² is 2x — how fast y = x² changes at any point x — rather than just memorizing the power rule.",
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
          concept: "Average Rate of Change (Slope)",
          description: "Measuring change: (y₂ − y₁) / (x₂ − x₁).",
          level: "foundational",
          status: "unassessed",
          dependsOn: ["pre-exp"],
        },
        {
          id: "pre-limit",
          concept: "Limit Intuition (h → 0)",
          description: "Observing what a ratio approaches as the step h shrinks close to zero.",
          level: "intermediate",
          status: "unassessed",
          dependsOn: ["pre-slope"],
        },
        {
          id: "target-deriv",
          concept: "Derivative of x² = 2x",
          description: "Finding the instantaneous rate of change of x².",
          level: "target",
          status: "unassessed",
          dependsOn: ["pre-limit"],
        },
      ],
      knowledgeCheck: {
        conceptId: "pre-exp",
        concept: "Expanding (x + h)²",
        question: "Before we solve this step by step, how do you expand (x + h)²?",
        options: ["x² + h²", "x² + 2xh + h²", "2x + 2h", "Not sure yet"],
        whyAsked:
          "The derivative definition directly uses (x + h)² − x². I will only identify a gap after seeing your actual response.",
      },
      gapAnalysis: {
        status: "awaiting_evidence",
        identifiedGap: null,
        evidenceNote:
          "Awaiting your answer to the knowledge check before diagnosing any learning gap.",
        uncertaintyNote:
          "Vidya Mitra never assumes what you know or don't know without evidence from your answer.",
      },
      missingConceptLesson: {
        title: "Geometry of a Growing Square",
        simpleExplanation:
          "Picture a square with side x and area x². Increase each side by a tiny step h. The new area adds two long strips (x·h each, so 2xh total) and a tiny corner square (h²).",
        analogy:
          "If h = 0.001, the corner square h² is 0.000001 — almost zero compared to the two strips 2xh.",
        keyTakeaway: "Change in area ÷ step h = (2xh + h²) / h = 2x + h → 2x as h → 0.",
      },
      originalQuestionSolution: {
        stepByStep: [
          "Write the average slope between x and x + h: [(x + h)² − x²] / h.",
          "Expand (x + h)² into x² + 2xh + h².",
          "Subtract x² so only (2xh + h²) remains on top.",
          "Divide both terms by h to get 2x + h.",
          "Take the limit as h → 0: the h disappears, leaving 2x.",
        ],
        finalAnswer: "d/dx (x²) = 2x",
        summary: "The instantaneous rate of change of x² is 2x at every value of x.",
      },
      practiceQuestion: {
        id: "prac-en-deriv",
        question: "If d/dx(x²) = 2x, what is the derivative of f(x) = 3x² evaluated at x = 2?",
        hint: "Multiply the derivative of x² by the constant 3, then substitute x = 2.",
        expectedAnswer: "12",
        difficulty: "medium",
      },
      spokenSummary:
        "You asked why the derivative of x squared equals 2x. First, let us check a prerequisite step: how do you expand x plus h whole squared? Reply or click an option, and I will adapt the lesson to your answer.",
    };
  }

  // Fractions
  if (q.includes("fraction") || q.includes("1/2") || q.includes("1/3") || q.includes("భిన్న")) {
    return {
      mode: "demo",
      language,
      subject: language === "te" ? "గణితం (Mathematics)" : "Mathematics",
      topic: language === "te" ? "భిన్నాల కూడిక" : "Adding Unlike Fractions",
      originalQuestion: question,
      understandingQuestion:
        language === "te"
          ? "వేర్వేరు హారాలు (denominators) ఉన్న భిన్నాలను ఎందుకు నేరుగా కూడకూడదో మరియు సమాన హారం ఎందుకు అవసరమో మీరు అర్థం చేసుకోవాలనుకుంటున్నారు."
          : "You want to understand why we cannot add numerators and denominators directly, and why 1/2 + 1/3 equals 5/6.",
      prerequisites: [
        {
          id: "pre-eq-frac",
          concept: language === "te" ? "సమాన భిన్నాలు" : "Equivalent Fractions",
          description: language === "te" ? "1/2 = 3/6 అని ఒకే భాగాన్ని వేరే ముక్కలుగా చూడటం." : "Knowing that 1/2 is the same amount as 3/6.",
          level: "foundational",
          status: "unassessed",
        },
        {
          id: "pre-lcm",
          concept: language === "te" ? "క.సా.గు (LCM)" : "Least Common Multiple (LCM)",
          description: language === "te" ? "2 మరియు 3 లకు సాధారణ గుణిజం 6 ను కనుగొనడం." : "Finding a common piece size shared by 2 and 3 (which is 6).",
          level: "intermediate",
          status: "unassessed",
          dependsOn: ["pre-eq-frac"],
        },
        {
          id: "target-frac",
          concept: language === "te" ? "1/2 + 1/3 = 5/6" : "Adding Unlike Fractions",
          description: language === "te" ? "సమాన ముక్కలుగా మార్చిన తర్వాతే లవాలను కూడటం." : "Adding numerators only after pieces are the same size.",
          level: "target",
          status: "unassessed",
          dependsOn: ["pre-lcm"],
        },
      ],
      knowledgeCheck: {
        conceptId: "pre-eq-frac",
        concept: language === "te" ? "సమాన భిన్నాలు" : "Equivalent Fractions",
        question:
          language === "te"
            ? "ఒక రోటీని 6 సమాన ముక్కలు చేస్తే, అందులో 1/2 (సగం) రోటీ ఎన్ని ముక్కలకు సమానం?"
            : "If a roti is cut into 6 equal slices, how many slices equal 1/2 of the roti?",
        options: ["2", "3", "4", language === "te" ? "ఖచ్చితంగా తెలియదు" : "Not sure yet"],
        whyAsked:
          language === "te"
            ? "సమాన భిన్నాలను దృశ్యమానంగా అర్థం చేసుకుంటే భిన్నాల కూడిక సులభం అవుతుంది."
            : "Checking whether you can convert halves into sixths before adding unlike fractions.",
      },
      gapAnalysis: {
        status: "awaiting_evidence",
        identifiedGap: null,
        evidenceNote:
          language === "te"
            ? "మీ జవాబు ఆధారంగా మాత్రమే జ్ఞాన లోపాన్ని గుర్తిస్తాము."
            : "No gap assumed yet. Answer the knowledge check so Vidya Mitra can verify your foundation.",
      },
      missingConceptLesson: {
        title: language === "te" ? "ఒకే సైజు ముక్కల నియమం" : "Same-Size Pieces Rule",
        simpleExplanation:
          language === "te"
            ? "1/2 ముక్క 1/3 ముక్క కంటే పెద్దది. వేర్వేరు సైజుల ముక్కలను కలిపి 2/5 అనలేము. ముందుగా రెండింటినీ 6వ వంతు ముక్కలుగా మార్చాలి: 1/2 = 3/6 మరియు 1/3 = 2/6."
            : "A half slice is larger than a third slice, so we cannot add them directly into 2/5. First cut both into equal sixths: 1/2 becomes 3/6 and 1/3 becomes 2/6.",
        analogy:
          language === "te"
            ? "2 రూపాయలు + 3 డాలర్లు కలిపి '5 రూపాయలు' అనలేము కదా — ముందుగా ఒకే కరెన్సీలోకి మార్చాలి!"
            : "You cannot add ₹10 and $10 and call it 20 rupees — you first convert them to the same unit.",
        keyTakeaway: "3/6 + 2/6 = 5/6.",
      },
      originalQuestionSolution: {
        stepByStep:
          language === "te"
            ? [
                "2 మరియు 3 ల క.సా.గు (LCM) = 6 అని కనుగొనండి.",
                "1/2 ను 3/3 తో గుణించి 3/6 గా మార్చండి.",
                "1/3 ను 2/2 తో గుణించి 2/6 గా మార్చండి.",
                "ఇప్పుడు హారాలు సమానం కాబట్టి లవాలను కూడండి: 3 + 2 = 5.",
                "సమాధానం: 5/6.",
              ]
            : [
                "Find the least common multiple of 2 and 3, which is 6.",
                "Convert 1/2 to sixths: (1 × 3) / (2 × 3) = 3/6.",
                "Convert 1/3 to sixths: (1 × 2) / (3 × 2) = 2/6.",
                "Add the numerators while keeping the denominator 6: 3 + 2 = 5.",
                "Final answer: 5/6.",
              ],
        finalAnswer: "1/2 + 1/3 = 5/6",
        summary:
          language === "te"
            ? "భిన్నాలను కూడే ముందు హారాలను సమానం చేయడం అత్యవసరం."
            : "Always convert to a common denominator before adding numerators.",
      },
      practiceQuestion: {
        id: "prac-frac-1",
        question:
          language === "te"
            ? "1/4 + 1/2 ఎంత అవుతుంది? (సమాన హారం 4 ఉపయోగించండి)"
            : "What is 1/4 + 1/2? Write the answer as a simplified fraction.",
        hint: "Convert 1/2 into quarters (2/4) first.",
        expectedAnswer: "3/4",
        difficulty: "easy",
      },
      spokenSummary:
        language === "te"
          ? "1/2 ప్లస్ 1/3 ఎందుకు 5/6 అవుతుందో చూడటానికి, ముందుగా ఒక చిన్న ప్రశ్న: 6 ముక్కల రోటీలో సగం ఎన్ని ముక్కలు?"
          : "To see why one-half plus one-third equals five-sixths, first tell me: if a roti has 6 equal slices, how many slices equal one-half?",
    };
  }

  // Generic intelligent fallback in demo mode
  return {
    mode: "demo",
    language,
    subject: language === "te" ? "సాధారణ విజ్ఞానం / గణితం" : "General Academics",
    topic: question.slice(0, 60),
    originalQuestion: question,
    understandingQuestion:
      language === "te"
        ? `మీరు "${question}" గురించి మూల కారణాన్ని అర్థం చేసుకోవాలనుకుంటున్నారు.`
        : `You are asking to understand the core concept behind: "${question}". (Note: Running in Demonstration Mode — add GEMINI_API_KEY in .env.local for live Gemini AI tutoring on any topic.)`,
    prerequisites: [
      {
        id: "pre-def",
        concept: language === "te" ? "మూల నిర్వచనాలు" : "Core Terms & Definitions",
        description:
          language === "te"
            ? "ఈ ప్రశ్నలో ఉన్న ముఖ్యమైన పదాలను అర్థం చేసుకోవడం."
            : "Understanding the key terms used in this question.",
        level: "foundational",
        status: "unassessed",
      },
      {
        id: "pre-rel",
        concept: language === "te" ? "కారణం & ఫలితం" : "Cause & Relationship",
        description:
          language === "te"
            ? "ఒక మార్పు మరొకదానిని ఎలా ప్రభావితం చేస్తుందో చూడటం."
            : "Connecting the foundational rule to the outcome in your question.",
        level: "intermediate",
        status: "unassessed",
        dependsOn: ["pre-def"],
      },
      {
        id: "target-gen",
        concept: language === "te" ? "పూర్తి సమాధానం" : "Applying to Your Question",
        description:
          language === "te"
            ? "నేర్చుకున్న భావనతో అసలు ప్రశ్నను పరిష్కరించడం."
            : "Using the verified prerequisites to explain the target idea.",
        level: "target",
        status: "unassessed",
        dependsOn: ["pre-rel"],
      },
    ],
    knowledgeCheck: {
      conceptId: "pre-def",
      concept: language === "te" ? "మూల నిర్వచనాలు" : "Core Terms & Definitions",
      question:
        language === "te"
          ? "మీకు ఇప్పటికే ఈ అంశం గురించి తెలిసిన ఒక ప్రధాన విషయాన్ని మీ స్వంత మాటల్లో చెప్పగలరా?"
          : "In one short sentence, what do you already think causes this or what key term comes to mind first?",
      whyAsked:
        language === "te"
          ? "మీ ప్రస్తుత అవగాహనను తెలుసుకుని, అక్కడి నుండే సులభంగా వివరించడానికి."
          : "So Vidya Mitra can start from your actual prior knowledge instead of guessing.",
    },
    gapAnalysis: {
      status: "awaiting_evidence",
      identifiedGap: null,
      evidenceNote:
        language === "te"
          ? "డెమో మోడ్‌లో ఉంది. ప్రతి అంశానికి పూర్తి వ్యక్తిగతీకరించిన AI ట్యూటరింగ్ కోసం GEMINI_API_KEY సెట్ చేయండి."
          : "Waiting for your response before evaluating understanding. (Demo Mode is active; configure GEMINI_API_KEY for live Gemini AI reasoning on custom topics.)",
    },
    missingConceptLesson: {
      title: language === "te" ? "దశలవారీగా నేర్చుకోవడం" : "Building From First Principles",
      simpleExplanation:
        language === "te"
          ? "కష్టమైన ప్రశ్నలను చిన్న భాగాలుగా విభజించి, ప్రతి దశను నిజ జీవిత ఉదాహరణలతో నేర్చుకుంటే శాశ్వతంగా గుర్తుంటుంది."
          : "When a question feels tricky, the best step is breaking it into one simple definition, one everyday example, and one quick check. Connect Gemini AI via GEMINI_API_KEY for custom deep-dive lessons on any textbook question.",
      analogy:
        language === "te"
          ? "పునాది బలంగా ఉంటే ఇల్లు బలంగా ఉంటుంది!"
          : "Just like building a strong house, mastering the foundation makes advanced chapters easy.",
      keyTakeaway:
        language === "te"
          ? "ముందుగా మూల కారణాన్ని అర్థం చేసుకోండి — ఆ తర్వాత అభ్యాసం చేయండి."
          : "Try asking about derivatives (x²), fractions (1/2 + 1/3), or connect GEMINI_API_KEY for live answers on every AP SCERT topic.",
    },
    originalQuestionSolution: {
      stepByStep:
        language === "te"
          ? [
              "ప్రశ్నలోని ముఖ్యమైన పదాలను గుర్తించండి.",
              "సంబంధిత ప్రాథమిక నియమాన్ని గుర్తు చేసుకోండి.",
              "దశలవారీగా నిజ జీవిత ఉదాహరణతో సరిపోల్చండి.",
            ]
          : [
              "Identify the key terms and given quantities in the question.",
              "Recall the foundational rule or formula connecting those terms.",
              "Apply the rule step by step and verify with a simple example.",
            ],
      finalAnswer:
        language === "te"
          ? "డెమో మోడ్: పూర్తి లైవ్ AI సమాధానం కోసం GEMINI_API_KEY అవసరం."
          : "Demo Mode preview — connect GEMINI_API_KEY for a complete custom Gemini explanation.",
      summary:
        language === "te"
          ? "మీ జవాబు ఆధారంగా మాత్రమే విద్యా మిత్ర అభ్యసన లోపాన్ని గుర్తిస్తుంది."
          : "You can test the full diagnostic flow using the sample question 'Why is the derivative of x² equal to 2x?' or by adding your Gemini API key.",
    },
    practiceQuestion: {
      id: "prac-gen-1",
      question:
        language === "te"
          ? "ఈ అంశాన్ని ఒక చిన్న తరగతి విద్యార్థికి 1–2 వాక్యాల్లో ఎలా వివరిస్తారు?"
          : "How would you explain the main idea of your question to a younger student in 1–2 simple sentences?",
      hint: "Use one everyday analogy instead of memorizing jargon.",
      expectedAnswer: "Any clear explanation linking cause to effect in simple words.",
      difficulty: "easy",
    },
    spokenSummary:
      language === "te"
        ? "ఇది డెమోన్‌స్ట్రేషన్ మోడ్. మీ ప్రశ్నపై ముందుగా మీకు తెలిసిన ఒక చిన్న విషయాన్ని చెప్పండి."
        : "You are viewing demonstration mode. Tell me in one short sentence what you already know about this question, or try the derivative of x squared example.",
  };
}

export function buildDemoAssessmentResult(input: {
  conceptId: string;
  prerequisiteConcept: string;
  studentAnswer: string;
  language: Language;
}): AssessmentResult {
  const ans = input.studentAnswer.toLowerCase().replace(/\s+/g, "");
  const isUnknown =
    ans.includes("notsure") ||
    ans.includes("dontknow") ||
    ans.includes("don'tknow") ||
    ans.includes("idk") ||
    ans.includes("తెలియదు");

  // Derivative expansion check
  if (input.conceptId === "pre-exp") {
    const isCorrect =
      ans.includes("2xh") || ans.includes("2hx");
    const isCommonMistake =
      !isCorrect &&
      (ans.includes("x²+h²") || ans.includes("x^2+h^2") || (ans.includes("x2") && ans.includes("h2")));

    if (isCorrect) {
      return {
        mode: "demo",
        language: input.language,
        conceptId: input.conceptId,
        prerequisiteConcept: input.prerequisiteConcept,
        studentAnswer: input.studentAnswer,
        evaluationStatus: "verified",
        confidenceNote:
          input.language === "te"
            ? "నిర్ధారణ ఆధారం: మీ సమాధానం (x + h)² విస్తరణపై సరైన అవగాహనను చూపింది."
            : "Evidence-based: Your response correctly included the middle term 2xh in (x + h)².",
        feedback:
          input.language === "te"
            ? "చాలా బాగుంది! మీరు (x + h)² = x² + 2xh + h² అని సరిగ్గా గుర్తించారు. ఇప్పుడు మనం నేరుగా వాలు సూత్రం మరియు అవకలజం 2x ను చూడవచ్చు."
            : "Great job! You correctly expanded (x + h)² = x² + 2xh + h². That means your algebra prerequisite is verified from your answer — now we can smoothly plug it into the slope formula to see why 2x appears.",
        missingConceptLesson: null,
        nextStepSuggestion:
          input.language === "te"
            ? "తదుపరి దశ: [(x² + 2xh + h²) − x²] / h ను సూక్ష్మీకరించి చూడండి."
            : "Next step: Look at Step 3–5 in the solution below to see the h cancel out and leave 2x.",
        spokenSummary:
          input.language === "te"
            ? "చాలా బాగుంది! మీ సమాధానం సరైనది. ఇప్పుడు అసలు ప్రశ్న దశలను చూడండి."
            : "Great job! Your answer is correct, showing solid understanding of expanding x plus h whole squared. Now look at the step-by-step derivative explanation.",
      };
    }

    if (isCommonMistake || isUnknown) {
      return {
        mode: "demo",
        language: input.language,
        conceptId: input.conceptId,
        prerequisiteConcept: input.prerequisiteConcept,
        studentAnswer: input.studentAnswer,
        evaluationStatus: "gap_detected",
        confidenceNote:
          input.language === "te"
            ? "నిర్ధారణ ఆధారం: మీ జవాబులో మధ్య పదం (2xh) లేదు లేదా అస్పష్టంగా ఉంది."
            : isCommonMistake
            ? "Evidence-based: Your answer gave x² + h² and missed the middle cross-term 2xh — a very common algebra gap."
            : "Evidence-based: You honestly marked that you are not sure yet, so let's build this prerequisite first.",
        feedback:
          input.language === "te"
            ? "మీరు నిజాయితీగా జవాబు ఇచ్చినందుకు ధన్యవాదాలు! (x + h)² అంటే కేవలం x² + h² కాదు — మధ్యలో 2xh పదం తప్పక ఉంటుంది."
            : "Thanks for answering honestly! This is actually the single most common reason derivatives feel confusing: forgetting the middle term 2xh when squaring (x + h).",
        missingConceptLesson: {
          title:
            input.language === "te"
              ? "గైడెడ్ పాఠం: (x + h)² లో 2xh ఎక్కడ నుండి వస్తుంది?"
              : "Missing Concept: Where Does 2xh Come From in (x + h)²?",
          simpleExplanation:
            input.language === "te"
              ? "(x + h)² అంటే (x + h) × (x + h). x తో గుణిస్తే x² + xh వస్తుంది. h తో గుణిస్తే hx + h² వస్తుంది. అన్నింటినీ కలిపితే x² + 2xh + h² వస్తుంది!"
              : "(x + h)² means (x + h) multiplied by (x + h). Distribute carefully: x·x = x², x·h = xh, h·x = hx, and h·h = h². Combining xh + hx gives 2xh!",
          analogy:
            input.language === "te"
              ? "ఒక చతురస్రపు రెండు వైపులా కొంచెం పెంచితే రెండు పొడవైన పట్టీలు (2xh) తప్పక వస్తాయి!"
              : "Think of adding a strip to the top AND right of a square — you get two identical strips (2xh), not just a corner square (h²).",
          keyTakeaway: "(x + h)² = x² + 2xh + h² — and it is that 2xh term that turns into 2x!",
        },
        nextStepSuggestion:
          input.language === "te"
            ? "ఇప్పుడు మరొకసారి అసలు అవకలజ ప్రశ్న దశలను చదవండి — 2x ఎందుకు వస్తుందో స్పష్టంగా అర్థమవుతుంది."
            : "Now revisit the original derivative steps below — watch how 2xh survives and becomes 2x!",
        spokenSummary:
          input.language === "te"
            ? "మంచి ప్రయత్నం! మీ జవాబు ఆధారంగా, ముందుగా x ప్లస్ h హోల్ స్క్వేర్‌లో మధ్య పదం 2xh ఎలా వస్తుందో నేర్చుకుందాం."
            : "Good try! Based on your answer, let's quickly fill the missing concept: when multiplying x plus h by itself, we get x squared plus 2xh plus h squared. That 2xh term is exactly where the derivative 2x comes from.",
      };
    }
  }

  // Fractions equivalent check
  if (input.conceptId === "pre-eq-frac") {
    const isCorrect = ans === "3" || ans.includes("three") || ans.includes("3/6");
    return {
      mode: "demo",
      language: input.language,
      conceptId: input.conceptId,
      prerequisiteConcept: input.prerequisiteConcept,
      studentAnswer: input.studentAnswer,
      evaluationStatus: isCorrect ? "verified" : isUnknown ? "gap_detected" : "partial",
      confidenceNote: isCorrect
        ? "Evidence-based: You correctly converted 1/2 into 3 out of 6 equal slices."
        : "Evidence-based: Based on your answer, revisiting equivalent fractions will make adding fractions much clearer.",
      feedback: isCorrect
        ? "Spot on! 3 out of 6 slices is exactly half (1/2 = 3/6)."
        : "Not quite yet — half of 6 slices is 3 slices (so 1/2 = 3/6). Let's review equivalent fractions before adding.",
      missingConceptLesson: isCorrect
        ? null
        : {
            title: "Visualizing Equivalent Fractions",
            simpleExplanation:
              "When you cut a whole into 6 equal parts, half of 6 is 3 parts. So 1/2 and 3/6 represent the exact same amount of food.",
            analogy: "Multiply both top and bottom by the same number: (1×3)/(2×3) = 3/6.",
            keyTakeaway: "Always convert both fractions to the same slice size (denominator) before adding.",
          },
      nextStepSuggestion: "Now apply the same step to convert 1/3 into sixths (2/6) and add.",
      spokenSummary: isCorrect
        ? "Correct! 3 slices out of 6 is one half. You are ready to add 3/6 and 2/6."
        : "Half of 6 slices is 3 slices, so one-half equals three-sixths. Converting to equal slices is the key first step.",
    };
  }

  return {
    mode: "demo",
    language: input.language,
    conceptId: input.conceptId,
    prerequisiteConcept: input.prerequisiteConcept,
    studentAnswer: input.studentAnswer,
    evaluationStatus: isUnknown || ans.length < 3 ? "insufficient_evidence" : "partial",
    confidenceNote:
      input.language === "te"
        ? "డెమో మోడ్: మరింత ఖచ్చితమైన మూల్యాంకనం కోసం GEMINI_API_KEY సెట్ చేయండి."
        : "Insufficient live AI evidence in Demo Mode — connect GEMINI_API_KEY for nuanced Gemini evaluation of open-ended answers.",
    feedback:
      input.language === "te"
        ? "మీ ఆలోచనను పంచుకున్నందుకు ధన్యవాదాలు! ఇప్పుడు క్రింద ఉన్న దశలవారీ వివరణతో సరిపోల్చి చూడండి."
        : "Thank you for sharing your reasoning. Compare your thought with the foundational lesson below, and add GEMINI_API_KEY for live personalized grading.",
    missingConceptLesson: null,
    nextStepSuggestion: "Try the practice question below to test your understanding.",
    spokenSummary:
      "Thank you for answering. Compare your reasoning with the guided steps below, then try the practice question.",
  };
}

export function buildDemoPracticeQuestion(
  topic: string,
  difficulty: "easy" | "medium" | "challenging",
  language: Language
): PracticeQuestion {
  const isDeriv = topic.toLowerCase().includes("deriv") || topic.includes("అవకలజం");
  if (isDeriv) {
    if (difficulty === "easy") {
      return {
        id: `prac-${Date.now()}`,
        question:
          language === "te"
            ? "f(x) = x² యొక్క అవకలజం 2x అయితే, x = 5 వద్ద దాని వాలు (slope) ఎంత?"
            : "If d/dx(x²) = 2x, what is the slope (instantaneous rate of change) of y = x² at x = 5?",
        hint: "Substitute x = 5 into 2x.",
        expectedAnswer: "10",
        difficulty,
      };
    }
    if (difficulty === "challenging") {
      return {
        id: `prac-${Date.now()}`,
        question:
          language === "te"
            ? "[(x + h)² − x²] / h సూత్రాన్ని ఉపయోగించి g(x) = x² + 4x యొక్క అవకలజం కనుగొనండి."
            : "Using the same limit idea, find the derivative of g(x) = x² + 4x.",
        hint: "Derivatives split across addition: d/dx(x²) + d/dx(4x).",
        expectedAnswer: "2x + 4",
        difficulty,
      };
    }
    return {
      id: `prac-${Date.now()}`,
      question:
        language === "te"
          ? "f(x) = 3x² యొక్క అవకలజం విలువ x = 2 వద్ద ఎంత?"
          : "What is the derivative of f(x) = 3x² evaluated at x = 2?",
      hint: "First find d/dx(3x²) = 6x, then plug in x = 2.",
      expectedAnswer: "12",
      difficulty,
    };
  }

  return {
    id: `prac-${Date.now()}`,
    question:
      language === "te"
        ? "1/4 + 1/3 ను సమాన హారం ఉపయోగించి కూడి సమాధానం చెప్పండి."
        : "Add 1/4 + 1/3 by finding a common denominator.",
    hint: "LCM of 4 and 3 is 12.",
    expectedAnswer: "7/12",
    difficulty,
  };
}

export function buildDemoPracticeFeedback(input: {
  expectedAnswer: string;
  studentAnswer: string;
  language: Language;
}): PracticeFeedback {
  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");
  const isCorrect =
    norm(input.studentAnswer) === norm(input.expectedAnswer) ||
    norm(input.studentAnswer).includes(norm(input.expectedAnswer));

  return {
    mode: "demo",
    isCorrect,
    status: isCorrect ? "correct" : "needs_review",
    feedback: isCorrect
      ? input.language === "te"
        ? "సరైన సమాధానం! మీరు ఈ భావనను బాగా అర్థం చేసుకున్నారు."
        : "Correct! Your answer matches the expected result."
      : input.language === "te"
      ? `ఇంకా కొంచెం అభ్యాసం అవసరం. ఆశించిన సమాధానం: ${input.expectedAnswer}`
      : `Not quite right yet. The expected answer is ${input.expectedAnswer}. Review the hint and try another question.`,
    solutionSteps: isCorrect
      ? [`Verified answer: ${input.expectedAnswer}`]
      : [`Compare your answer ("${input.studentAnswer}") with the expected answer: ${input.expectedAnswer}.`],
  };
}

export function buildDemoNoticeSummary(
  text: string,
  language: Language
): NoticeSummaryPayload {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  // Extract dates heuristically using simple patterns
  const dateRegex =
    /\b(\d{1,2}\s+(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}|\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4})\b/gi;
  const foundDates = Array.from(new Set(text.match(dateRegex) ?? [])).slice(0, 6);

  const importantDates: NoticeDateItem[] = foundDates.map((d) => {
    const contextLine = lines.find((l) => l.includes(d)) || d;
    const isDeadline = /deadline|last date|on or before|by\s+\d|submit/i.test(contextLine);
    return {
      label: contextLine.length > 70 ? `${contextLine.slice(0, 67)}…` : contextLine,
      date: d,
      isDeadline,
    };
  });

  // Extract document mentions
  const docKeywords = [
    "aadhaar",
    "income certificate",
    "photo",
    "marks memo",
    "consent",
    "prescription",
    "hall ticket",
    "bank passbook",
    "caste certificate",
    "birth certificate",
    "transfer certificate",
  ];
  const requiredDocuments = lines
    .filter((l) => docKeywords.some((kw) => l.toLowerCase().includes(kw)))
    .map((l) => l.replace(/^\d+[\.\)]\s*/, ""))
    .slice(0, 6);

  const actionLines = lines
    .filter((l) =>
      /must|should|compulsory|mandatory|submit|attend|bring|collect|report|return|sign/i.test(l)
    )
    .slice(0, 5);

  const actionChecklist: NoticeChecklistItem[] = actionLines.map((task, idx) => ({
    id: `auto-chk-${idx + 1}`,
    task: task.length > 120 ? `${task.slice(0, 117)}…` : task,
    completed: false,
    priority: /compulsory|mandatory|deadline|last date|on or before/i.test(task)
      ? "high"
      : "medium",
  }));

  const firstMeaningful =
    lines.find((l) => l.length > 40 && !/^dear|^subject/i.test(l)) || lines[0] || "";

  if (language === "te") {
    return {
      mode: "demo",
      language: "te",
      whatItSays: `ఈ పాఠశాల నోటీసు సారాంశం (డెమో మోడ్ — పూర్తి తెలుగు అనువాదం కోసం GEMINI_API_KEY సెట్ చేయండి): "${firstMeaningful.slice(0, 220)}"`,
      importantInfo: actionLines.slice(0, 4).length
        ? actionLines.slice(0, 4)
        : ["దయచేసి అసలు నోటీసులోని తేదీలు మరియు సమయాలను ఒకసారి సరిచూసుకోండి."],
      whatToDo:
        actionLines.length > 0
          ? actionLines.slice(0, 3)
          : ["పాఠశాల ఆదేశాల ప్రకారం అవసరమైన పత్రాలు మరియు తేదీలను నోట్ చేసుకోండి."],
      importantDates,
      requiredDocuments,
      actionChecklist:
        actionChecklist.length > 0
          ? actionChecklist
          : [
              {
                id: "te-chk-1",
                task: "నోటీసులో పేర్కొన్న తేదీలు మరియు సూచనలను చదివి పాటించండి.",
                completed: false,
                priority: "medium",
              },
            ],
      missingInfoNote:
        "డెమో మోడ్‌లో కీలక పదాలు మాత్రమే వెలికితీయబడ్డాయి. ఖచ్చితమైన తెలుగు వివరణ కోసం GEMINI_API_KEY అవసరం.",
      spokenSummary:
        "ఈ పాఠశాల నోటీసును విశ్లేషించాము. క్రింద ముఖ్యమైన తేదీలు, అవసరమైన పత్రాలు మరియు చేయాల్సిన పనుల జాబితా చూడండి. పూర్తి తెలుగు వివరణ కోసం Gemini API కీని జోడించండి.",
    };
  }

  return {
    mode: "demo",
    language: "en",
    whatItSays:
      firstMeaningful.length > 10
        ? `Summary (Demo Mode keyword extraction): ${firstMeaningful}`
        : "This notice was uploaded and text was extracted. Connect GEMINI_API_KEY for full Gemini-powered plain-language simplification.",
    importantInfo:
      actionLines.slice(0, 4).length > 0
        ? actionLines.slice(0, 4)
        : ["Please review the extracted text below for full instructions."],
    whatToDo:
      actionLines.length > 0
        ? actionLines.slice(0, 3)
        : ["Review the uploaded circular carefully and confirm any deadlines with the school office."],
    importantDates,
    requiredDocuments,
    actionChecklist:
      actionChecklist.length > 0
        ? actionChecklist
        : [
            {
              id: "gen-chk-1",
              task: "Review the circular details and note any required signatures or dates",
              completed: false,
              priority: "medium",
            },
          ],
    missingInfoNote:
      "Running in Demo Mode (local rule-based extraction only). Any details not explicitly printed in the text above are not assumed. Set GEMINI_API_KEY for full AI comprehension.",
    spokenSummary: `Notice extracted. ${
      foundDates.length ? `Key dates mentioned include ${foundDates.slice(0, 2).join(" and ")}.` : ""
    } Check the action checklist below for required steps.`,
  };
}

export function buildDemoNoticeQA(
  noticeText: string,
  question: string,
  language: Language
): NoticeQAResponse {
  const sentences = noticeText
    .split(/(?<=[.!?])\s+|\r?\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);

  const stopWords = new Set([
    "what", "when", "where", "who", "how", "is", "are", "the", "this", "that",
    "for", "about", "there", "any", "does", "need", "should", "tell", "me", "to",
    "in", "on", "of", "a", "an",
  ]);
  const keywords = question
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  let bestSentence: string | null = null;
  let bestScore = 0;
  for (const s of sentences) {
    const sl = s.toLowerCase();
    const score = keywords.reduce((acc, kw) => (sl.includes(kw) ? acc + 1 : acc), 0);
    if (score > bestScore) {
      bestScore = score;
      bestSentence = s;
    }
  }

  if (!bestSentence || bestScore === 0) {
    return {
      mode: "demo",
      language,
      question,
      answer:
        language === "te"
          ? "ఈ సమాచారం అప్‌లోడ్ చేసిన నోటీసులో స్పష్టంగా పేర్కొనబడలేదు. దయచేసి పాఠశాల కార్యాలయాన్ని సంప్రదించండి."
          : "I could not find this information in the uploaded notice. I do not want to guess or invent details that are absent from the document — please confirm with the school office.",
      groundedInDocument: false,
      sourceExcerpt: null,
      spokenSummary:
        language === "te"
          ? "ఈ సమాచారం నోటీసులో లేదు. దయచేసి పాఠశాల కార్యాలయాన్ని సంప్రదించండి."
          : "That information is not mentioned in the uploaded notice. Please confirm directly with the school office.",
    };
  }

  return {
    mode: "demo",
    language,
    question,
    answer:
      language === "te"
        ? `నోటీసు ప్రకారం (డెమో మోడ్ — ఆధార వాక్యం): "${bestSentence}"`
        : `According to the uploaded notice: "${bestSentence}"`,
    groundedInDocument: true,
    sourceExcerpt: bestSentence,
    spokenSummary:
      language === "te"
        ? `నోటీసులో ఇలా ఉంది: ${bestSentence}`
        : `According to the notice: ${bestSentence}`,
  };
}
