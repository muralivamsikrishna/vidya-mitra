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

  // Photosynthesis / plants / sunlight
  if (
    q.includes("photosynthesis") ||
    q.includes("chlorophyll") ||
    q.includes("sunlight") ||
    q.includes("కిరణజన్య") ||
    (q.includes("plant") && (q.includes("food") || q.includes("leaf") || q.includes("leaves")))
  ) {
    const isTe = language === "te";
    return {
      mode: "demo",
      language,
      subject: isTe ? "జీవశాస్త్రం (Biology)" : "Science (Biology)",
      topic: isTe ? "కిరణజన్య సంయోగక్రియ (Photosynthesis)" : "Photosynthesis & Plant Nutrition",
      originalQuestion: question,
      understandingQuestion: isTe
        ? "మొక్కలు సూర్యరశ్మిని ఉపయోగించి తమ ఆహారాన్ని ఎలా తయారు చేసుకుంటాయో మీరు అర్థం చేసుకోవాలనుకుంటున్నారు."
        : "You want to understand how plants use sunlight, water, and carbon dioxide to make their own food.",
      prerequisites: [
        {
          id: "pre-inputs",
          concept: isTe ? "మొక్కకు అవసరమైన పదార్థాలు" : "Raw Materials for Plant Food",
          description: isTe
            ? "నీరు (వేర్ల ద్వారా), కార్బన్ డయాక్సైడ్ (ఆకుల ద్వారా), మరియు సూర్యరశ్మి."
            : "Water from roots, carbon dioxide from air (stomata), and energy from sunlight.",
          level: "foundational",
          status: "unassessed",
        },
        {
          id: "pre-chloro",
          concept: isTe ? "క్లోరోఫిల్ పాత్ర" : "Role of Chlorophyll",
          description: isTe
            ? "ఆకులలోని ఆకుపచ్చ వర్ణద్రవ్యం సూర్యకాంతిని శోషించుకోవడం."
            : "The green pigment in leaves that traps light energy.",
          level: "intermediate",
          status: "unassessed",
          dependsOn: ["pre-inputs"],
        },
        {
          id: "target-photo",
          concept: isTe ? "గ్లూకోజ్ & ఆక్సిజన్ ఉత్పత్తి" : "Glucose & Oxygen Production",
          description: isTe
            ? "కాంతి శక్తిని రసాయన శక్తిగా (గ్లూకోజ్) మార్చడం."
            : "Converting light energy into sugar (glucose) and releasing oxygen.",
          level: "target",
          status: "unassessed",
          dependsOn: ["pre-chloro"],
        },
      ],
      knowledgeCheck: {
        conceptId: "pre-inputs",
        concept: isTe ? "మొక్కకు అవసరమైన పదార్థాలు" : "Raw Materials for Plant Food",
        question: isTe
          ? "కిరణజన్య సంయోగక్రియలో మొక్కలు గాలి నుండి ఏ వాయువును తీసుకుంటాయి?"
          : "Which gas do plants take in from the air through tiny leaf pores (stomata) to make food?",
        options: isTe
          ? ["ఆక్సిజన్", "కార్బన్ డయాక్సైడ్", "నత్రజని", "ఇంకా ఖచ్చితంగా తెలియదు"]
          : ["Oxygen", "Carbon dioxide", "Nitrogen", "Not sure yet"],
        whyAsked: isTe
          ? "ఆహార తయారీకి మొక్కకు ఏయే పదార్థాలు కావాలో తెలుసుకోవడానికి ఈ ప్రాథమిక ప్రశ్న అడిగాము."
          : "Understanding the input gas helps us see how sunlight powers the chemical reaction inside the leaf.",
      },
      gapAnalysis: {
        status: "awaiting_evidence",
        identifiedGap: null,
        evidenceNote: isTe
          ? "మీ జవాబు ఆధారంగా మాత్రమే మీ అవగాహనను అంచనా వేస్తాము."
          : "Waiting for your answer before identifying any knowledge gap.",
      },
      missingConceptLesson: {
        title: isTe ? "ఆకు ఒక సౌర వంటశాల (Solar Kitchen)" : "Think of a Leaf as a Solar Kitchen",
        simpleExplanation: isTe
          ? "వంట చేయడానికి మనకు పదార్థాలు (నీరు, కార్బన్ డయాక్సైడ్) మరియు వేడి (సూర్యరశ్మి) కావాలి. ఆకులోని క్లోరోఫిల్ సూర్యరశ్మిని పట్టుకుని గ్లూకోజ్ తయారు చేస్తుంది."
          : "Just like a kitchen needs ingredients (water + carbon dioxide) and heat to cook, a leaf uses chlorophyll to capture sunlight as its energy source to cook glucose.",
        analogy: isTe
          ? "క్లోరోఫిల్ ఒక సోలార్ ప్యానెల్ లాగా పనిచేస్తుంది!"
          : "Chlorophyll acts like a solar panel that turns sunlight into usable energy for the plant.",
        keyTakeaway: isTe
          ? "కార్బన్ డయాక్సైడ్ + నీరు + సూర్యరశ్మి → గ్లూకోజ్ + ఆక్సిజన్."
          : "6CO₂ + 6H₂O + Sunlight → Glucose (food) + 6O₂ (oxygen).",
      },
      originalQuestionSolution: {
        stepByStep: isTe
          ? [
              "వేర్లు నేల నుండి నీటిని శోషిస్తాయి.",
              "ఆకులలోని స్టొమాటా ద్వారా కార్బన్ డయాక్సైడ్ లోపలికి వెళ్తుంది.",
              "క్లోరోఫిల్ సూర్యరశ్మి శక్తిని పట్టుకుంటుంది.",
              "ఆ శక్తితో నీరు, CO₂ కలిసి గ్లూకోజ్ (ఆహారం) మరియు ఆక్సిజన్ ఏర్పడతాయి.",
            ]
          : [
              "Roots absorb water and carry it up to the leaves.",
              "Leaves take in carbon dioxide from the air through stomata.",
              "Chlorophyll absorbs sunlight energy.",
              "The plant uses that energy to convert water and CO₂ into glucose (food) and releases oxygen.",
            ],
        finalAnswer: isTe
          ? "సూర్యరశ్మి శక్తితో మొక్కలు CO₂ మరియు నీటిని గ్లూకోజ్‌గా మారుస్తాయి."
          : "Photosynthesis uses sunlight energy (trapped by chlorophyll) to turn CO₂ and water into glucose and oxygen.",
        summary: isTe
          ? "సూర్యరశ్మి లేకపోతే ఆహార తయారీకి కావలసిన శక్తి మొక్కకు లభించదు."
          : "Without sunlight, the plant has no energy to drive the food-making reaction.",
      },
      practiceQuestion: {
        id: "prac-photo-1",
        question: isTe
          ? "కిరణజన్య సంయోగక్రియలో మొక్కలు బయటకు విడుదల చేసే వాయువు ఏది?"
          : "Which gas is released by plants as a by-product during photosynthesis?",
        hint: isTe ? "మనం శ్వాస తీసుకోవడానికి ఉపయోగించే వాయువు." : "It is the gas humans and animals breathe in.",
        expectedAnswer: isTe ? "ఆక్సిజన్ (Oxygen)" : "Oxygen",
        difficulty: "easy",
      },
      spokenSummary: isTe
        ? "మొక్కలు సూర్యరశ్మితో ఆహారం ఎలా తయారు చేసుకుంటాయో తెలుసుకుందాం. ముందుగా: మొక్కలు గాలి నుండి ఏ వాయువును తీసుకుంటాయో చెప్పండి?"
        : "Let's explore how plants make food using sunlight. First, which gas do plants take in from the air through their leaves?",
    };
  }

  // Pythagoras / Right triangle
  if (
    q.includes("pythagor") ||
    q.includes("hypotenuse") ||
    q.includes("right triangle") ||
    q.includes("పైథాగరస్")
  ) {
    const isTe = language === "te";
    return {
      mode: "demo",
      language,
      subject: isTe ? "గణితం (Geometry)" : "Mathematics (Geometry)",
      topic: isTe ? "పైథాగరస్ సిద్ధాంతం" : "Pythagorean Theorem",
      originalQuestion: question,
      understandingQuestion: isTe
        ? "లంబకోణ త్రిభుజంలో భుజాల మధ్య సంబంధం (a² + b² = c²) ఎలా పనిచేస్తుందో మీరు అర్థం చేసుకోవాలనుకుంటున్నారు."
        : "You want to understand why a² + b² = c² holds for right-angled triangles and how to use it.",
      prerequisites: [
        {
          id: "pre-right",
          concept: isTe ? "లంబకోణ త్రిభుజం & కర్ణం" : "Right Angle & Hypotenuse",
          description: isTe
            ? "90° కోణానికి ఎదురుగా ఉండే అతి పొడవైన భుజమే కర్ణం (c)."
            : "Identifying the longest side (hypotenuse, c) opposite the 90° angle.",
          level: "foundational",
          status: "unassessed",
        },
        {
          id: "pre-sq",
          concept: isTe ? "సంఖ్యల వర్గాలు" : "Squaring Side Lengths",
          description: isTe
            ? "భుజం పొడవును దానితోనే గుణించడం (a² = a × a)."
            : "Understanding a² as the area of a square built on side a.",
          level: "intermediate",
          status: "unassessed",
          dependsOn: ["pre-right"],
        },
        {
          id: "target-pyth",
          concept: isTe ? "a² + b² = c²" : "Applying a² + b² = c²",
          description: isTe
            ? "రెండు చిన్న భుజాల వర్గాల మొత్తం కర్ణం వర్గానికి సమానం."
            : "Adding the squares of the two legs to find the hypotenuse square.",
          level: "target",
          status: "unassessed",
          dependsOn: ["pre-sq"],
        },
      ],
      knowledgeCheck: {
        conceptId: "pre-right",
        concept: isTe ? "లంబకోణ త్రిభుజం & కర్ణం" : "Right Angle & Hypotenuse",
        question: isTe
          ? "3 cm, 4 cm, 5 cm భుజాలు ఉన్న లంబకోణ త్రిభుజంలో కర్ణం (hypotenuse) ఏది?"
          : "In a right triangle with sides 3 cm, 4 cm, and 5 cm, which side is the hypotenuse?",
        options: isTe
          ? ["3 cm", "4 cm", "5 cm", "ఇంకా ఖచ్చితంగా తెలియదు"]
          : ["3 cm", "4 cm", "5 cm", "Not sure yet"],
        whyAsked: isTe
          ? "సూత్రంలో ఏ భుజాన్ని 'c' గా తీసుకోవాలో తెలుసుకోవడానికి కర్ణాన్ని గుర్తించడం ముఖ్యం."
          : "Knowing which side is the hypotenuse ensures you put the right number on the 'c' side of a² + b² = c².",
      },
      gapAnalysis: {
        status: "awaiting_evidence",
        identifiedGap: null,
        evidenceNote: isTe
          ? "మీ జవాబు ఆధారంగా మాత్రమే లోపాన్ని గుర్తిస్తాము."
          : "Waiting for your answer before evaluating understanding.",
      },
      missingConceptLesson: {
        title: isTe ? "భుజాలపై చతురస్రాల వైశాల్యం" : "Squares Built on Triangle Sides",
        simpleExplanation: isTe
          ? "రెండు చిన్న భుజాలపై (3 మరియు 4) నిర్మించిన చతురస్రాల వైశాల్యాలు 9 + 16 = 25. ఇది కర్ణం (5) పై నిర్మించిన చతురస్ర వైశాల్యం 25 కు సరిగ్గా సమానం."
          : "The area of the square on side 3 (9) plus the square on side 4 (16) equals 25 — the exact area of the square on side 5 (25).",
        analogy: isTe
          ? "రెండు చిన్న గదుల టైల్స్ కలిపితే పెద్ద గది టైల్స్‌కు సమానం అవుతాయి."
          : "Two smaller square carpets of area 9 and 16 fit together to cover one large square carpet of area 25.",
        keyTakeaway: isTe ? "a² + b² = c² (c ఎల్లప్పుడూ కర్ణం)." : "a² + b² = c², where c is always the longest side.",
      },
      originalQuestionSolution: {
        stepByStep: isTe
          ? [
              "90° కోణానికి ఎదురుగా ఉన్న కర్ణం (c) గుర్తించండి.",
              "రెండు చిన్న భుజాలు a, b ల వర్గాలు కనుగొని కూడండి: a² + b².",
              "c విలువ కోసం √(a² + b²) వర్గమూలం తీసుకోండి.",
            ]
          : [
              "Identify the two legs (a, b) meeting at 90° and the hypotenuse (c) opposite 90°.",
              "Square both legs and add them: a² + b².",
              "Take the square root of the sum to find c = √(a² + b²).",
            ],
        finalAnswer: "c = √(a² + b²)",
        summary: isTe
          ? "లంబకోణ త్రిభుజంలో ఏవైనా రెండు భుజాలు తెలిస్తే మూడవ భుజాన్ని కనుగొనవచ్చు."
          : "Given any two sides of a right triangle, a² + b² = c² lets you find the third.",
      },
      practiceQuestion: {
        id: "prac-pyth-1",
        question: isTe
          ? "ఒక లంబకోణ త్రిభుజంలో రెండు భుజాలు 6 cm మరియు 8 cm అయితే, కర్ణం పొడవు ఎంత?"
          : "If the two shorter sides of a right triangle are 6 cm and 8 cm, what is the length of the hypotenuse?",
        hint: isTe ? "6² + 8² = 36 + 64 = 100. 100 యొక్క వర్గమూలం ఎంత?" : "Compute 6² + 8² = 36 + 64 = 100, then take √100.",
        expectedAnswer: "10",
        difficulty: "easy",
      },
      spokenSummary: isTe
        ? "పైథాగరస్ సిద్ధాంతాన్ని సులభంగా చూద్దాం. ముందుగా: 3, 4, 5 భుజాలు ఉన్న లంబకోణ త్రిభుజంలో కర్ణం ఏది?"
        : "Let's break down the Pythagorean theorem. First, in a right triangle with sides 3, 4, and 5, which side is the hypotenuse?",
    };
  }

  // Subject-aware fallback in demo mode (never ask generic meta-questions)
  const isTe = language === "te";
  const detectSubjectFallback = () => {
    if (
      q.includes("bond") ||
      q.includes("atom") ||
      q.includes("molecule") ||
      q.includes("carbon") ||
      q.includes("acid") ||
      q.includes("base") ||
      q.includes("chemical") ||
      q.includes("electron") ||
      q.includes("రసాయన") ||
      q.includes("అణువు")
    ) {
      return {
        subject: isTe ? "రసాయన శాస్త్రం (Chemistry)" : "Chemistry",
        concept: isTe ? "పరమాణువు & ఎలక్ట్రాన్లు" : "Atoms & Valence Electrons",
        question: isTe
          ? "ఒక పరమాణువులో రసాయన బంధాలు ఏర్పడటానికి ఏ కణాలు కారణం అవుతాయి?"
          : "Which subatomic particles in the outer shell of an atom take part in forming chemical bonds?",
        options: isTe
          ? ["ప్రోటాన్లు", "న్యూట్రాన్లు", "వేలెన్స్ ఎలక్ట్రాన్లు", "ఇంకా ఖచ్చితంగా తెలియదు"]
          : ["Protons", "Neutrons", "Valence electrons", "Not sure yet"],
        practiceQ: isTe
          ? "ఒక కార్బన్ పరమాణువులో ఎన్ని వేలెన్స్ ఎలక్ట్రాన్లు ఉంటాయి?"
          : "How many valence electrons does a carbon atom have in its outer shell?",
        practiceAns: isTe ? "4" : "4",
        practiceHint: isTe ? "కార్బన్ పరమాణు సంఖ్య 6 (2, 4)." : "Carbon has atomic number 6 (configuration 2, 4).",
      };
    }
    if (
      q.includes("force") ||
      q.includes("newton") ||
      q.includes("velocity") ||
      q.includes("acceleration") ||
      q.includes("electric") ||
      q.includes("ohm") ||
      q.includes("voltage") ||
      q.includes("current") ||
      q.includes("light") ||
      q.includes("బలం") ||
      q.includes("విద్యుత్")
    ) {
      return {
        subject: isTe ? "భౌతిక శాస్త్రం (Physics)" : "Physics",
        concept: isTe ? "ప్రాథమిక భౌతిక రాశులు" : "Basic Physical Quantities",
        question: isTe
          ? "ఒక వస్తువు యొక్క కదలికను లేదా వేగాన్ని మార్చడానికి దానిపై ఏమి ప్రయోగించాలి?"
          : "What must act on a stationary object to start moving it or change its speed?",
        options: isTe
          ? ["ద్రవ్యరాశి మాత్రమే", "బలం (Force)", "ఉష్ణోగ్రత", "ఇంకా ఖచ్చితంగా తెలియదు"]
          : ["Only mass", "An unbalanced force", "Only temperature", "Not sure yet"],
        practiceQ: isTe
          ? "SI విధానంలో బలానికి ప్రమాణం (unit) ఏమిటి?"
          : "What is the SI unit of force?",
        practiceAns: isTe ? "న్యూటన్ (N)" : "Newton (N)",
        practiceHint: isTe ? "శాస్త్రవేత్త ఐజాక్ న్యూటన్ పేరు మీద ఉంటుంది." : "Named after Sir Isaac Newton.",
      };
    }
    if (
      q.includes("cell") ||
      q.includes("dna") ||
      q.includes("heart") ||
      q.includes("respiration") ||
      q.includes("blood") ||
      q.includes("digest") ||
      q.includes("జీవ") ||
      q.includes("కణం")
    ) {
      return {
        subject: isTe ? "జీవశాస్త్రం (Biology)" : "Biology",
        concept: isTe ? "జీవుల ప్రాథమిక ప్రమాణం" : "Basic Unit of Life",
        question: isTe
          ? "అన్ని జీవుల శరీర నిర్మాణానికి మరియు పనితీరుకు మూలమైన అతి చిన్న ప్రమాణం ఏది?"
          : "What is the basic structural and functional unit of all living organisms?",
        options: isTe
          ? ["కణజాలం (Tissue)", "కణం (Cell)", "అవయవం (Organ)", "ఇంకా ఖచ్చితంగా తెలియదు"]
          : ["Tissue", "Cell", "Organ", "Not sure yet"],
        practiceQ: isTe
          ? "కణంలో శక్తిని ఉత్పత్తి చేసే భాగం ఏది?"
          : "Which organelle inside a cell is known as the powerhouse of the cell?",
        practiceAns: isTe ? "మైటోకాండ్రియా (Mitochondria)" : "Mitochondria",
        practiceHint: isTe ? "ఇది ఆహారం నుండి శక్తిని విడుదల చేస్తుంది." : "It produces ATP energy during respiration.",
      };
    }
    if (
      q.includes("equation") ||
      q.includes("algebra") ||
      q.includes("solve") ||
      q.includes("angle") ||
      q.includes("area") ||
      q.includes("percent") ||
      q.includes("ratio") ||
      q.includes("x") ||
      q.includes("సమీకరణం") ||
      q.includes("గణితం")
    ) {
      return {
        subject: isTe ? "గణితం (Mathematics)" : "Mathematics",
        concept: isTe ? "చరరాశి & ప్రాథమిక సమీకరణాలు" : "Variables & Basic Operations",
        question: isTe
          ? "2x + 4 = 10 అయితే, x విలువ ఎంత అవుతుంది?"
          : "In a simple linear equation, if 2x + 4 = 10, what is the value of x?",
        options: isTe
          ? ["2", "3", "7", "ఇంకా ఖచ్చితంగా తెలియదు"]
          : ["2", "3", "7", "Not sure yet"],
        practiceQ: isTe
          ? "3x = 15 అయితే, x విలువ ఎంత?"
          : "Solve for x: 3x = 15",
        practiceAns: "5",
        practiceHint: isTe ? "రెండు వైపులా 3 తో భాగించండి." : "Divide both sides by 3.",
      };
    }
    return {
      subject: isTe ? "సాధారణ అభ్యసనం" : "Core Foundations",
      concept: isTe ? "ప్రాథమిక భావన" : "Foundational Concept",
      question: isTe
        ? `"${question.slice(0, 50)}" అంశానికి ముందుగా: ఈ ప్రశ్నలో ప్రధానంగా ఏ అంశం గురించి చర్చిస్తున్నాము?`
        : `Before diving into "${question.slice(0, 50)}", which foundational idea does this question build on?`,
      options: isTe
        ? ["ప్రాథమిక నిర్వచనం", "సూత్రం / నియమం", "నిజ జీవిత ఉదాహరణ", "ఇంకా ఖచ్చితంగా తెలియదు"]
        : ["A basic definition", "A core rule or formula", "A real-world example", "Not sure yet"],
      practiceQ: isTe
        ? `"${question.slice(0, 45)}" కు ఒక చిన్న ఉదాహరణ చెప్పండి.`
        : `Give one simple everyday example related to "${question.slice(0, 45)}".`,
      practiceAns: isTe ? "ఏదైనా సరైన ప్రాథమిక ఉదాహరణ." : "Any clear foundational example.",
      practiceHint: isTe ? "సరళమైన ఉదాహరణతో ఆలోచించండి." : "Start with the simplest case first.",
    };
  };

  const fb = detectSubjectFallback();

  return {
    mode: "demo",
    language,
    subject: fb.subject,
    topic: question.slice(0, 60),
    originalQuestion: question,
    understandingQuestion: isTe
      ? `మీరు "${question}" గురించి మూల కారణాన్ని అర్థం చేసుకోవాలనుకుంటున్నారు.`
      : `You are asking to understand the core concept behind: "${question}".`,
    prerequisites: [
      {
        id: "pre-def",
        concept: fb.concept,
        description: isTe
          ? "ఈ ప్రశ్నను అర్థం చేసుకోవడానికి అవసరమైన ప్రాథమిక భావన."
          : "The foundational building block directly below your question.",
        level: "foundational",
        status: "unassessed",
      },
      {
        id: "pre-rel",
        concept: isTe ? "కారణం & ఫలితం" : "How the Concept Applies",
        description: isTe
          ? "ప్రాథమిక భావనను మీ ప్రశ్నకు అన్వయించడం."
          : "Connecting the foundational rule to your specific question.",
        level: "intermediate",
        status: "unassessed",
        dependsOn: ["pre-def"],
      },
      {
        id: "target-gen",
        concept: isTe ? "పూర్తి సమాధానం" : "Target Question Mastery",
        description: isTe
          ? "నేర్చుకున్న భావనతో అసలు ప్రశ్నను పరిష్కరించడం."
          : "Using the verified prerequisite to answer your question.",
        level: "target",
        status: "unassessed",
        dependsOn: ["pre-rel"],
      },
    ],
    knowledgeCheck: {
      conceptId: "pre-def",
      concept: fb.concept,
      question: fb.question,
      options: fb.options,
      whyAsked: isTe
        ? "మీ ప్రశ్నకు ముందుగా అవసరమైన ప్రాథమిక జ్ఞానాన్ని తనిఖీ చేయడానికి."
        : "To check your basic foundational understanding in this subject before solving your question.",
    },
    gapAnalysis: {
      status: "awaiting_evidence",
      identifiedGap: null,
      evidenceNote: isTe
        ? "మీ జవాబు ఆధారంగా మాత్రమే విద్యా మిత్ర లోపాన్ని గుర్తిస్తుంది."
        : "Waiting for your response before evaluating understanding.",
    },
    missingConceptLesson: {
      title: isTe ? `పునాది: ${fb.concept}` : `Foundation: ${fb.concept}`,
      simpleExplanation: isTe
        ? "కష్టమైన ప్రశ్నలను చిన్న భాగాలుగా విభజించి, ముందుగా ప్రాథమిక భావనను అర్థం చేసుకుంటే మిగిలినది చాలా సులభం అవుతుంది."
        : "Breaking your question down to its foundational building block makes the main idea much clearer and easier to remember.",
      analogy: isTe
        ? "పునాది బలంగా ఉంటే ఇల్లు బలంగా ఉంటుంది!"
        : "Just like building a strong house, mastering the basic step makes the harder step effortless.",
      keyTakeaway: isTe
        ? "ముందుగా ప్రాథమిక భావనను పరీక్షించుకోండి — ఆ తర్వాత అభ్యాసం చేయండి."
        : "Verify the basic building block first, then build up to the full question.",
    },
    originalQuestionSolution: {
      stepByStep: isTe
        ? [
            "ప్రశ్నలోని ముఖ్యమైన పదాలను మరియు సబ్జెక్ట్ నియమాన్ని గుర్తించండి.",
            "ప్రాథమిక భావనను (" + fb.concept + ") వర్తింపజేయండి.",
            "దశలవారీగా అసలు ప్రశ్నకు సమాధానం రాబట్టండి.",
          ]
        : [
            "Identify the key terms and subject rule in your question.",
            `Apply the foundational concept (${fb.concept}) step by step.`,
            "Verify the result with a simple concrete example.",
          ],
      finalAnswer: isTe
        ? "ప్రాథమిక భావన స్పష్టమైన తర్వాత పూర్తి సమాధానం సులభంగా అర్థమవుతుంది."
        : "Once the foundational concept is clear, the full solution follows directly.",
      summary: isTe
        ? "మీ జవాబు ఆధారంగా మాత్రమే విద్యా మిత్ర అభ్యసన లోపాన్ని గుర్తిస్తుంది."
        : "Vidya Mitra diagnoses gaps only from your actual answer.",
    },
    practiceQuestion: {
      id: "prac-gen-1",
      question: fb.practiceQ,
      hint: fb.practiceHint,
      expectedAnswer: fb.practiceAns,
      difficulty: "easy",
    },
    spokenSummary: isTe
      ? `ముందుగా మీ ప్రాథమిక అవగాహనను చూద్దాం: ${fb.question}`
      : `First, let's check a basic foundational question in ${fb.subject}: ${fb.question}`,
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
