/**
 * Official Examination Patterns Master Catalog for PrepAI
 * 
 * Supports official patterns for all 8 examination streams:
 * 1. GATE CSE (IIT / IISc Standard)
 * 2. JEE Advanced (IIT Joint Admission Board Paper 1)
 * 3. NEET UG (NTA Medical Entrance Standard)
 * 4. UPSC Civil Services Prelims GS Paper 1 (UPSC CSE)
 * 5. CAT 2026 Management / MBA (IIMs Tier)
 * 6. SSC CGL Tier 1 (Staff Selection Commission / Banking PO)
 * 7. Full-Stack Software Engineer (FAANG / Tier-1 Tech Benchmark)
 * 8. IELTS & GRE Academic (Study Abroad Standard)
 */

const OFFICIAL_EXAM_PATTERNS = [
  // 1. GATE COMPUTER SCIENCE & IT (65 Qs, 180 Mins, 100 Marks)
  {
    id: "pattern_gate_cse",
    examId: "exam_gate_cs",
    name: "GATE Computer Science & Information Technology (CS)",
    shortCode: "GATE CSE",
    category: "entrance",
    year: "2026/2027",
    conductingBody: "IIT / IISc GATE Committee",
    durationMinutes: 180,
    totalQuestions: 65,
    totalMarks: 100,
    qualifyingCutoff: "~28.5 - 32.5 Marks (General Category)",
    hasSectionalTimer: false,
    markingRules: {
      mcq1MarkWrong: -0.333,
      mcq2MarkWrong: -0.667,
      msqWrong: 0,
      natWrong: 0,
      unattempted: 0,
      ruleSummary: "1-mark MCQ: -0.33 | 2-mark MCQ: -0.66 | MSQ & NAT: 0 Negative"
    },
    sections: [
      {
        id: "ga",
        name: "General Aptitude (GA)",
        totalQuestions: 10,
        totalMarks: 15,
        breakdown: [
          { marksPerQuestion: 1, count: 5, totalMarks: 5, types: ["MCQ", "NAT"], neg: "-0.33 for MCQ / 0 for NAT" },
          { marksPerQuestion: 2, count: 5, totalMarks: 10, types: ["MCQ", "NAT"], neg: "-0.66 for MCQ / 0 for NAT" }
        ],
        syllabus: ["Verbal Ability", "Quantitative Aptitude", "Analytical Reasoning", "Spatial Aptitude"]
      },
      {
        id: "cs_it",
        name: "Computer Science & IT (CS)",
        totalQuestions: 55,
        totalMarks: 85,
        breakdown: [
          { marksPerQuestion: 1, count: 25, totalMarks: 25, types: ["MCQ", "MSQ", "NAT"], neg: "-0.33 for MCQ, 0 for MSQ/NAT" },
          { marksPerQuestion: 2, count: 30, totalMarks: 60, types: ["MCQ", "MSQ", "NAT"], neg: "-0.66 for MCQ, 0 for MSQ/NAT" }
        ],
        syllabus: [
          "Engineering Mathematics & Discrete Math",
          "Digital Logic Design",
          "Computer Organization and Architecture (COA)",
          "Programming & Data Structures",
          "Design & Analysis of Algorithms",
          "Theory of Computation (Automata & Decidability)",
          "Compiler Design",
          "Operating Systems",
          "Databases (DBMS & Transactions)",
          "Computer Networks"
        ]
      }
    ],
    questionTypeSpecs: {
      MCQ: {
        description: "Multiple Choice Questions with 1 correct option. Negative marking applies (-1/3 for 1-mark, -2/3 for 2-mark).",
        hasNegative: true
      },
      MSQ: {
        description: "Multiple Select Questions with 1 or more correct options. Full marks awarded only if all correct choices are checked without wrong choices. Zero negative marking.",
        hasNegative: false
      },
      NAT: {
        description: "Numerical Answer Type: Candidate enters integer or floating-point value. Zero negative marking.",
        hasNegative: false
      }
    },
    instructions: [
      "The exam duration is 180 minutes (3 Hours). The countdown timer on top right begins upon clicking 'Start Examination'.",
      "Total 65 questions carrying a maximum of 100 marks.",
      "Section 1: General Aptitude contains 10 questions (Q1–Q5 carry 1 mark; Q6–Q10 carry 2 marks). Total 15 marks.",
      "Section 2: Computer Science & IT contains 55 questions (Q11–Q35 carry 1 mark; Q36–Q65 carry 2 marks). Total 85 marks.",
      "Negative marking applies ONLY to Multiple Choice Questions (MCQ): 0.33 mark is deducted for wrong 1-mark MCQs, and 0.67 mark is deducted for wrong 2-mark MCQs.",
      "Multiple Select Questions (MSQ) and Numerical Answer Type (NAT) carry NO negative marking.",
      "You can freely switch between sections and questions at any time.",
      "Answers are saved continuously on the server. In case of page refresh, your remaining time and answers are preserved automatically."
    ]
  },

  // 2. JEE ADVANCED (54 Qs, 180 Mins, 180 Marks - Physics, Chem, Math)
  {
    id: "pattern_jee_adv",
    examId: "exam_jee_adv",
    name: "JEE Advanced 2026 – Paper 1",
    shortCode: "JEE Advanced",
    category: "entrance",
    year: "2026",
    conductingBody: "IIT Joint Admission Board (JAB)",
    durationMinutes: 180,
    totalQuestions: 54,
    totalMarks: 180,
    qualifyingCutoff: "~85 - 95 Marks for IIT Seat Allocation",
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -1,
      msqWrong: -2,
      natWrong: 0,
      unattempted: 0,
      ruleSummary: "Single Correct: +3, -1 | Multi-Correct MSQ: +4, -2 (Partial marking) | Numerical NAT: +3, 0"
    },
    sections: [
      {
        id: "physics",
        name: "Physics",
        totalQuestions: 18,
        totalMarks: 60,
        breakdown: [
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["MCQ"], neg: "-1 for wrong choice" },
          { marksPerQuestion: 4, count: 6, totalMarks: 24, types: ["MSQ"], neg: "-2 for wrong choice" },
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["NAT"], neg: "0 (No negative marking)" }
        ],
        syllabus: ["Mechanics & Rotational Dynamics", "Electrodynamics & Magnetism", "Wave Optics & Ray Optics", "Modern Physics & Thermodynamics"]
      },
      {
        id: "chemistry",
        name: "Chemistry",
        totalQuestions: 18,
        totalMarks: 60,
        breakdown: [
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["MCQ"], neg: "-1 for wrong choice" },
          { marksPerQuestion: 4, count: 6, totalMarks: 24, types: ["MSQ"], neg: "-2 for wrong choice" },
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["NAT"], neg: "0 (No negative marking)" }
        ],
        syllabus: ["Physical Chemistry (Equilibrium, Kinetics)", "Organic Reaction Mechanisms & Stereochemistry", "Inorganic Coordination Compounds & P-Block"]
      },
      {
        id: "mathematics",
        name: "Mathematics",
        totalQuestions: 18,
        totalMarks: 60,
        breakdown: [
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["MCQ"], neg: "-1 for wrong choice" },
          { marksPerQuestion: 4, count: 6, totalMarks: 24, types: ["MSQ"], neg: "-2 for wrong choice" },
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["NAT"], neg: "0 (No negative marking)" }
        ],
        syllabus: ["Calculus (Differential & Integral)", "Coordinate Geometry & Conic Sections", "Probability & Vectors/3D Geometry", "Complex Numbers & Matrices"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "Single Choice Correct (+3 for correct, -1 for incorrect).", hasNegative: true },
      MSQ: { description: "One or More Than One Correct (+4 for all correct, -2 for incorrect).", hasNegative: true },
      NAT: { description: "Numerical Value: non-negative integer or decimal (+3 for correct, 0 for incorrect).", hasNegative: false }
    },
    instructions: [
      "Total 54 questions divided equally into 3 subjects: Physics (18 Qs), Chemistry (18 Qs), and Mathematics (18 Qs).",
      "Total duration is 180 minutes (3 hours). Total maximum marks: 180.",
      "Each subject contains 3 question categories: Section 1 (Single Correct MCQ), Section 2 (One or More Correct MSQ), Section 3 (Numerical Answer NAT).",
      "For Single Correct: +3 for correct answer, -1 for incorrect response.",
      "For One or More Correct: +4 if all correct options are selected, -2 if any incorrect option is selected.",
      "For Numerical Answer: +3 for correct response, 0 for incorrect (no negative marking).",
      "Use the virtual on-screen question palette to navigate between subjects and question tiers."
    ]
  },

  // 3. NEET UG MEDICAL (180 Qs / Scaled, 200 Mins, 720 Marks - Physics, Chem, Botany, Zoology)
  {
    id: "pattern_neet_ug",
    examId: "exam_neet_ug",
    name: "NEET UG 2026 (National Eligibility cum Entrance Test)",
    shortCode: "NEET UG",
    category: "medical",
    year: "2026",
    conductingBody: "National Testing Agency (NTA)",
    durationMinutes: 200,
    totalQuestions: 180,
    totalMarks: 720,
    qualifyingCutoff: "~620+ for Top Government Medical Colleges (MBBS)",
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -1,
      unattempted: 0,
      ruleSummary: "+4 for each correct answer, -1 mark deducted for each incorrect answer, 0 for unattempted"
    },
    sections: [
      {
        id: "physics",
        name: "Physics",
        totalQuestions: 45,
        totalMarks: 180,
        breakdown: [
          { marksPerQuestion: 4, count: 45, totalMarks: 180, types: ["MCQ"], neg: "-1 for wrong choice" }
        ],
        syllabus: ["Mechanics", "Thermodynamics & Kinetic Theory", "Electrostatics & Current Electricity", "Optics & Nuclear Physics"]
      },
      {
        id: "chemistry",
        name: "Chemistry",
        totalQuestions: 45,
        totalMarks: 180,
        breakdown: [
          { marksPerQuestion: 4, count: 45, totalMarks: 180, types: ["MCQ"], neg: "-1 for wrong choice" }
        ],
        syllabus: ["Structure of Atom & Chemical Bonding", "Organic Hydrocarbons & Functional Groups", "Thermodynamics & Solutions", "Coordination Compounds"]
      },
      {
        id: "botany",
        name: "Botany (Biology Part 1)",
        totalQuestions: 45,
        totalMarks: 180,
        breakdown: [
          { marksPerQuestion: 4, count: 45, totalMarks: 180, types: ["MCQ"], neg: "-1 for wrong choice" }
        ],
        syllabus: ["Plant Physiology & Photosynthesis", "Genetics & Molecular Basis of Inheritance", "Plant Reproduction & Morphology", "Ecology & Environment"]
      },
      {
        id: "zoology",
        name: "Zoology (Biology Part 2)",
        totalQuestions: 45,
        totalMarks: 180,
        breakdown: [
          { marksPerQuestion: 4, count: 45, totalMarks: 180, types: ["MCQ"], neg: "-1 for wrong choice" }
        ],
        syllabus: ["Human Physiology (Digestion, Circulation, Neural)", "Human Reproduction & Reproductive Health", "Evolution & Animal Kingdom", "Biotechnology & Its Applications"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "Single Choice Objective Questions (+4 for correct, -1 for wrong response, 0 for unattempted).", hasNegative: true }
    },
    instructions: [
      "Total exam duration is 200 minutes (3 hours 20 minutes) as per official NTA guidelines.",
      "The test consists of 180 questions totaling 720 marks across Physics (45 Qs), Chemistry (45 Qs), Botany (45 Qs), and Zoology (45 Qs).",
      "Each correct response will be awarded 4 marks.",
      "For each incorrect response, 1 mark will be deducted from total score (-1 negative marking).",
      "Unattempted questions carry zero marks.",
      "Ensure you review your answers across all 4 subjects before final submission."
    ]
  },

  // 4. CAT 2026 IIMs (66 Qs, 120 Mins, 198 Marks - VARC, DILR, QA)
  {
    id: "pattern_cat",
    examId: "exam_cat_mba",
    name: "Common Admission Test (CAT 2026 – IIMs)",
    shortCode: "CAT 2026",
    category: "management",
    year: "2026",
    conductingBody: "Indian Institutes of Management (IIMs)",
    durationMinutes: 120,
    totalQuestions: 66,
    totalMarks: 198,
    qualifyingCutoff: "99+ Percentile for IIM Ahmedabad, Bangalore, Calcutta",
    hasSectionalTimer: true,
    sectionalDurationMinutes: 40,
    markingRules: {
      mcqWrong: -1,
      titaWrong: 0,
      unattempted: 0,
      ruleSummary: "MCQ: +3, -1 | Non-MCQ (TITA / NAT): +3, 0 Negative Marking"
    },
    sections: [
      {
        id: "varc",
        name: "Verbal Ability & Reading Comprehension (VARC)",
        totalQuestions: 24,
        totalMarks: 72,
        durationMinutes: 40,
        breakdown: [
          { marksPerQuestion: 3, count: 20, totalMarks: 60, types: ["MCQ"], neg: "-1 for wrong choice" },
          { marksPerQuestion: 3, count: 4, totalMarks: 12, types: ["NAT"], neg: "0 (TITA No Negative)" }
        ],
        syllabus: ["Reading Comprehension Passages", "Para Jumbles & Para Completion", "Para Summary & Odd Sentence Out"]
      },
      {
        id: "dilr",
        name: "Data Interpretation & Logical Reasoning (DILR)",
        totalQuestions: 20,
        totalMarks: 60,
        durationMinutes: 40,
        breakdown: [
          { marksPerQuestion: 3, count: 16, totalMarks: 48, types: ["MCQ"], neg: "-1 for wrong choice" },
          { marksPerQuestion: 3, count: 4, totalMarks: 12, types: ["NAT"], neg: "0 (TITA No Negative)" }
        ],
        syllabus: ["Caselets & Tables/Bar Graphs", "Arrangements & Matrix Puzzles", "Games & Tournaments", "Networks & Set Theory Venn Diagrams"]
      },
      {
        id: "qa",
        name: "Quantitative Ability (QA)",
        totalQuestions: 22,
        totalMarks: 66,
        durationMinutes: 40,
        breakdown: [
          { marksPerQuestion: 3, count: 16, totalMarks: 48, types: ["MCQ"], neg: "-1 for wrong choice" },
          { marksPerQuestion: 3, count: 6, totalMarks: 18, types: ["NAT"], neg: "0 (TITA No Negative)" }
        ],
        syllabus: ["Arithmetic (Profit/Loss, Time-Speed, Ratio)", "Algebra (Quadratic, Functions, Logarithms)", "Geometry & Mensuration", "Modern Math & Numbers"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+3 for correct answer, -1 for incorrect answer.", hasNegative: true },
      NAT: { description: "Type In The Answer (TITA): +3 for correct answer, 0 for incorrect answer (no negative marking).", hasNegative: false }
    },
    instructions: [
      "Total exam duration is 120 minutes with a strict sectional time limit of 40 minutes per section.",
      "The order of sections is fixed: Section 1 (VARC) -> Section 2 (DILR) -> Section 3 (QA).",
      "Each section carries 40 minutes. Switching between sections before the 40-minute limit expires is not allowed in official CAT.",
      "MCQ questions carry +3 for correct and -1 for wrong answers.",
      "Non-MCQ / TITA (Type In The Answer) questions carry +3 for correct and 0 for wrong answers.",
      "An on-screen basic calculator is provided on the top bar."
    ]
  },

  // 5. UPSC CIVIL SERVICES PRELIMS GS PAPER 1 (100 Qs, 120 Mins, 200 Marks)
  {
    id: "pattern_upsc_prelims",
    examId: "exam_upsc_cse",
    name: "UPSC Civil Services Preliminary Examination – GS Paper 1",
    shortCode: "UPSC GS 1",
    category: "government",
    year: "2026",
    conductingBody: "Union Public Service Commission (UPSC)",
    durationMinutes: 120,
    totalQuestions: 100,
    totalMarks: 200,
    qualifyingCutoff: "~88 - 94 Marks for UPSC Mains Eligibility",
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -0.667,
      unattempted: 0,
      ruleSummary: "+2 for each correct answer, -0.66 (1/3rd) for each incorrect answer, 0 for unattempted"
    },
    sections: [
      {
        id: "polity",
        name: "Indian Polity & Governance",
        totalQuestions: 20,
        totalMarks: 40,
        syllabus: ["Constitution of India", "Preamble & Fundamental Rights", "Parliament & Judiciary", "Panchayati Raj & Public Policy"]
      },
      {
        id: "economy",
        name: "Indian Economy & Social Development",
        totalQuestions: 20,
        totalMarks: 40,
        syllabus: ["Monetary Policy & Inflation", "Fiscal Policy & Union Budget", "Banking & Financial Markets", "Poverty & Sustainable Development"]
      },
      {
        id: "history",
        name: "History of India & Indian National Movement",
        totalQuestions: 20,
        totalMarks: 40,
        syllabus: ["Ancient & Medieval India", "Art & Architecture", "Modern Indian Freedom Struggle (1857-1947)"]
      },
      {
        id: "geography_env",
        name: "Geography, Environment & Climate Change",
        totalQuestions: 25,
        totalMarks: 50,
        syllabus: ["Physical & Indian Geography", "Biodiversity & National Parks", "Climate Treaties (UNFCCC, COP)", "Pollution & Environmental Laws"]
      },
      {
        id: "science_tech",
        name: "General Science & Emerging Technologies",
        totalQuestions: 15,
        totalMarks: 30,
        syllabus: ["Space Technology & ISRO", "Biotechnology & Genetics", "Artificial Intelligence & Quantum Computing", "Defence Technology"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "Four-choice objective questions with analytical statements (+2 for correct, -0.66 for incorrect).", hasNegative: true }
    },
    instructions: [
      "The paper carries 100 objective-type questions totaling 200 marks.",
      "Total duration is 120 minutes (2 Hours).",
      "Each correct answer is awarded 2 marks.",
      "For each incorrect answer, 1/3rd (0.66 mark) of the marks assigned to that question will be deducted.",
      "If a candidate gives more than one answer to a question, it will be treated as wrong even if one of the answers happens to be correct.",
      "Unattempted questions carry zero marks."
    ]
  },

  // 6. SSC CGL TIER 1 (100 Qs, 60 Mins, 200 Marks)
  {
    id: "pattern_ssc_cgl",
    examId: "exam_ssc_cgl",
    name: "SSC CGL (Combined Graduate Level) – Tier 1 Examination",
    shortCode: "SSC CGL Tier 1",
    category: "government",
    year: "2026",
    conductingBody: "Staff Selection Commission (SSC)",
    durationMinutes: 60,
    totalQuestions: 100,
    totalMarks: 200,
    qualifyingCutoff: "~135 - 145 Marks for Tier 2 Qualifying",
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -0.5,
      unattempted: 0,
      ruleSummary: "+2 for each correct answer, -0.50 mark deducted for each incorrect answer"
    },
    sections: [
      {
        id: "gi_reasoning",
        name: "General Intelligence & Reasoning",
        totalQuestions: 25,
        totalMarks: 50,
        syllabus: ["Analogies & Series", "Coding-Decoding & Blood Relations", "Syllogisms & Venn Diagrams", "Spatial & Non-Verbal Reasoning"]
      },
      {
        id: "ga",
        name: "General Awareness",
        totalQuestions: 25,
        totalMarks: 50,
        syllabus: ["Current Affairs & Static GK", "Indian Polity & Modern History", "General Science (Physics, Chem, Bio)", "Economy & Geography"]
      },
      {
        id: "qa",
        name: "Quantitative Aptitude",
        totalQuestions: 25,
        totalMarks: 50,
        syllabus: ["Arithmetic & Percentages", "Algebra & Trigonometry", "Geometry & Mensuration", "Data Interpretation (DI)"]
      },
      {
        id: "eng",
        name: "English Comprehension",
        totalQuestions: 25,
        totalMarks: 50,
        syllabus: ["Grammar (Error Spotting & Cloze Test)", "Vocabulary (Synonyms, Antonyms, Idioms)", "Sentence Improvement", "Reading Comprehension"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+2 for correct answer, -0.50 for wrong answer.", hasNegative: true }
    },
    instructions: [
      "Total exam duration is 60 minutes (1 Hour) for 100 questions carrying 200 marks.",
      "The paper consists of 4 sections with 25 questions each: Reasoning, General Awareness, Quantitative Aptitude, and English.",
      "Each correct answer earns 2 marks.",
      "Negative marking of 0.50 marks applies for each wrong response.",
      "High speed and accuracy are crucial for SSC CGL Tier 1 qualifying."
    ]
  },

  // 7. FULL-STACK SOFTWARE ENGINEER (FAANG / TIER-1 BENCHMARK)
  {
    id: "pattern_swe_faang",
    examId: "exam_swe_faang",
    name: "Full-Stack Software Engineer (FAANG / Tier-1 Tech Benchmark)",
    shortCode: "Tier-1 SWE",
    category: "technology",
    year: "2026",
    conductingBody: "Industry Tech Assessment Board",
    durationMinutes: 90,
    totalQuestions: 40,
    totalMarks: 160,
    qualifyingCutoff: "75%+ Score for Onsite Interview Shortlist",
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -1,
      msqWrong: 0,
      natWrong: 0,
      unattempted: 0,
      ruleSummary: "+4 for correct solution, -1 for incorrect architecture choice, 0 for NAT code traces"
    },
    sections: [
      {
        id: "dsa",
        name: "Data Structures & Algorithms",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Dynamic Programming & Graph Traversals", "Trees, Heaps & Tries", "Amortized Complexity & Bit Manipulation"]
      },
      {
        id: "system_design",
        name: "System Design & Scalability",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Microservices & Event-Driven Architecture", "Caching (Redis), CDN & Load Balancing", "Database Sharding, Replication & CAP Theorem"]
      },
      {
        id: "fullstack_react",
        name: "JavaScript & React Core",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Event Loop, Microtasks & Async/Await", "React Fiber, Concurrency & Hook Internals", "Browser DOM Rendering & Network Protocols"]
      },
      {
        id: "distributed_db",
        name: "Distributed Systems & DB Architecture",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["ACID vs BASE, 2-Phase Commit", "Kafka/RabbitMQ Message Queues", "OAuth 2.0 / OIDC & Security Architecture"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "Technical scenario choice (+4 for correct, -1 for wrong choice).", hasNegative: true },
      MSQ: { description: "Multi-architectural decision (+4 for correct, 0 for wrong choice).", hasNegative: false },
      NAT: { description: "Time complexity/numerical performance output (+4 for correct, 0 for wrong choice).", hasNegative: false }
    },
    instructions: [
      "Total exam duration is 90 minutes for 40 advanced engineering challenges carrying 160 marks.",
      "Covers 4 core pillars: Data Structures, System Design, Full-Stack/React Internals, and Distributed Systems.",
      "Each correct response is awarded 4 marks. Technical MCQ errors carry -1 mark negative deduction.",
      "Simulates real technical screens conducted by Google, Meta, Amazon, and top startups."
    ]
  },

  // 8. IELTS & GRE ACADEMIC (STUDY ABROAD BENCHMARK)
  {
    id: "pattern_ielts_abroad",
    examId: "exam_ielts_abroad",
    name: "IELTS & GRE Academic – Global Graduate Assessment",
    shortCode: "IELTS & GRE",
    category: "study_abroad",
    year: "2026",
    conductingBody: "ETS & British Council / IDP Standards",
    durationMinutes: 120,
    totalQuestions: 40,
    totalMarks: 160,
    qualifyingCutoff: "Band 8.0+ / GRE 325+ Equivalent for Top 20 Global Universities",
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: 0,
      natWrong: 0,
      unattempted: 0,
      ruleSummary: "+4 for each correct answer, NO negative marking (standard GRE/IELTS policy)"
    },
    sections: [
      {
        id: "verbal_reasoning",
        name: "Verbal Reasoning & High-Frequency Lexicon",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Text Completion & Sentence Equivalence", "Advanced Contextual Antonyms", "Logical Fallacy Identification"]
      },
      {
        id: "quant_reasoning",
        name: "Quantitative Reasoning & Problem Solving",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Quantitative Comparison (QC)", "Data Interpretation (DI) Graphs", "Discrete Probability & Coordinate Geometry"]
      },
      {
        id: "reading_comp",
        name: "Reading Comprehension & Critical Analysis",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Academic Passage Synthesis", "Author Tone & Implicit Inference", "Primary Purpose & Argument Evaluation"]
      },
      {
        id: "analytical_logic",
        name: "Analytical Reasoning & Argument Structure",
        totalQuestions: 10,
        totalMarks: 40,
        syllabus: ["Premise & Assumption Identification", "Argument Strengthening & Weakening", "Deductive Syllogisms"]
      }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+4 for correct answer, 0 for incorrect answer (No negative marking as per official GRE/IELTS).", hasNegative: false },
      NAT: { description: "Numeric entry for quantitative reasoning (+4 for correct, 0 for incorrect).", hasNegative: false }
    },
    instructions: [
      "Total exam duration is 120 minutes for 40 questions carrying 160 marks.",
      "Covers Verbal Reasoning, Quantitative Reasoning, Reading Comprehension, and Analytical Logic.",
      "In accordance with official GRE and IELTS testing regulations, there is NO negative marking.",
      "Each correct question awards 4 marks. You should attempt every question."
    ]
  }
];

module.exports = { OFFICIAL_EXAM_PATTERNS };
