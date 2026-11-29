/**
 * Official Examination Patterns Master Catalog for PrepAI
 * 
 * Verified Official Patterns across All Streams:
 * 1. JEE Advanced 2026 (Paper 1: 48 Qs, Paper 2: 54 Qs, Full: 102 Qs)
 * 2. NEET UG 2026 (180 Qs, 180 mins, 720 marks: Physics 45, Chem 45, Botany 45, Zoology 45)
 * 3. UPSC CSE Prelims (GS-1: 100 Qs, CSAT: 80 Qs, Full Prelims: 180 Qs)
 * 4. GATE CS & IT (65 Qs, 180 mins, 100 marks: GA 10 Qs, Technical 55 Qs)
 * 5. CAT 2026 (68 Qs, 120 mins, 204 marks: VARC 24, DILR 22, QA 22 - 40m sectional timer)
 * 6. FAANG / Tech Lead Custom Practice Assessment (40 Qs, 90 mins, 160 practice points)
 * 7. SSC CGL Tier-I 2026 (100 Qs, 60 mins, 200 marks: 4 x 25 Qs)
 * 8. IELTS Academic & General Training (Separate tests, Band 0-9)
 * 9. GRE General Test (AWA 1 essay + 54 Verbal/Quant Qs, 118 mins, Scaled 130-170)
 */

const OFFICIAL_EXAM_PATTERNS = [
  // 1A. JEE Advanced 2026 – Paper 1
  {
    id: "pattern_jee_adv_p1",
    examId: "exam_jee_adv",
    name: "JEE Advanced 2026 – Paper 1",
    conductingBody: "IIT Joint Admission Board (JAB)",
    officialNotificationYear: "2026",
    durationMinutes: 180,
    totalQuestions: 48,
    totalMarks: 180,
    hasSectionalTimers: false,
    calculatorAllowed: true,
    markingScheme: {
      singleChoiceMCQ: { correct: 3, incorrect: -1 },
      multipleSelectMSQ: { correct: 4, incorrect: -2, partialMarking: true },
      numericalNAT: { correct: 4, incorrect: 0 },
      matchingList: { correct: 3, incorrect: -1 }
    },
    sections: [
      { name: "Physics", totalQuestions: 16, totalMarks: 60, questionTypes: ["MCQ", "MSQ", "NAT"] },
      { name: "Chemistry", totalQuestions: 16, totalMarks: 60, questionTypes: ["MCQ", "MSQ", "NAT"] },
      { name: "Mathematics", totalQuestions: 16, totalMarks: 60, questionTypes: ["MCQ", "MSQ", "NAT"] }
    ],
    cutoffBenchmark: { general: 90, obc: 81, sc_st: 45 }
  },

  // 1B. JEE Advanced 2026 – Paper 2
  {
    id: "pattern_jee_adv_p2",
    examId: "exam_jee_adv",
    name: "JEE Advanced 2026 – Paper 2",
    conductingBody: "IIT Joint Admission Board (JAB)",
    officialNotificationYear: "2026",
    durationMinutes: 180,
    totalQuestions: 54,
    totalMarks: 180,
    hasSectionalTimers: false,
    calculatorAllowed: true,
    markingScheme: {
      singleChoiceMCQ: { correct: 3, incorrect: -1 },
      multipleSelectMSQ: { correct: 4, incorrect: -2, partialMarking: true },
      numericalNAT: { correct: 4, incorrect: 0 },
      matchingList: { correct: 3, incorrect: -1 }
    },
    sections: [
      { name: "Physics", totalQuestions: 18, totalMarks: 60, questionTypes: ["MCQ", "MSQ", "NAT", "Matching"] },
      { name: "Chemistry", totalQuestions: 18, totalMarks: 60, questionTypes: ["MCQ", "MSQ", "NAT", "Matching"] },
      { name: "Mathematics", totalQuestions: 18, totalMarks: 60, questionTypes: ["MCQ", "MSQ", "NAT", "Matching"] }
    ],
    cutoffBenchmark: { general: 90, obc: 81, sc_st: 45 }
  },

  // 1C. JEE Advanced 2026 – Full Exam Simulation (Paper 1 + Paper 2)
  {
    id: "pattern_jee_adv_full",
    examId: "exam_jee_adv",
    name: "JEE Advanced 2026 – Full Exam Simulation (Paper 1 & 2)",
    conductingBody: "IIT Joint Admission Board (JAB)",
    officialNotificationYear: "2026",
    durationMinutes: 360,
    totalQuestions: 102,
    totalMarks: 360,
    hasSectionalTimers: false,
    calculatorAllowed: true,
    sections: [
      { name: "Physics (Paper 1)", totalQuestions: 16, totalMarks: 60 },
      { name: "Chemistry (Paper 1)", totalQuestions: 16, totalMarks: 60 },
      { name: "Mathematics (Paper 1)", totalQuestions: 16, totalMarks: 60 },
      { name: "Physics (Paper 2)", totalQuestions: 18, totalMarks: 60 },
      { name: "Chemistry (Paper 2)", totalQuestions: 18, totalMarks: 60 },
      { name: "Mathematics (Paper 2)", totalQuestions: 18, totalMarks: 60 }
    ],
    cutoffBenchmark: { general: 180, obc: 162, sc_st: 90 }
  },

  // 2. NEET UG 2026 (180 Questions, 720 Marks)
  {
    id: "pattern_neet_ug",
    examId: "exam_neet_ug",
    name: "NEET UG 2026 (National Eligibility cum Entrance Test)",
    conductingBody: "National Testing Agency (NTA)",
    officialNotificationYear: "2026",
    durationMinutes: 180,
    totalQuestions: 180,
    totalMarks: 720,
    hasSectionalTimers: false,
    calculatorAllowed: false,
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0
    },
    sections: [
      { name: "Physics", totalQuestions: 45, totalMarks: 180, questionTypes: ["MCQ"] },
      { name: "Chemistry", totalQuestions: 45, totalMarks: 180, questionTypes: ["MCQ"] },
      { name: "Botany", totalQuestions: 45, totalMarks: 180, questionTypes: ["MCQ"] },
      { name: "Zoology", totalQuestions: 45, totalMarks: 180, questionTypes: ["MCQ"] }
    ],
    cutoffBenchmark: { general: 615, obc: 590, sc_st: 510 }
  },

  // 3A. UPSC CSE Prelims – GS Paper 1
  {
    id: "pattern_upsc_gs1",
    examId: "exam_upsc_cse",
    name: "UPSC Civil Services Prelims – General Studies Paper 1",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialNotificationYear: "2026",
    durationMinutes: 120,
    totalQuestions: 100,
    totalMarks: 200,
    hasSectionalTimers: false,
    calculatorAllowed: false,
    markingScheme: {
      correct: 2,
      incorrect: -0.667,
      unattempted: 0
    },
    sections: [
      { name: "Indian Polity & Governance", totalQuestions: 20, totalMarks: 40 },
      { name: "Indian Economy", totalQuestions: 20, totalMarks: 40 },
      { name: "History & Culture", totalQuestions: 20, totalMarks: 40 },
      { name: "Geography & Environment", totalQuestions: 25, totalMarks: 50 },
      { name: "General Science & Technology", totalQuestions: 15, totalMarks: 30 }
    ],
    cutoffBenchmark: { general: 95, obc: 92, sc_st: 78 }
  },

  // 3B. UPSC CSE Prelims – CSAT Paper 2
  {
    id: "pattern_upsc_csat",
    examId: "exam_upsc_cse",
    name: "UPSC Civil Services Prelims – CSAT Paper 2 (Qualifying)",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialNotificationYear: "2026",
    durationMinutes: 120,
    totalQuestions: 80,
    totalMarks: 200,
    qualifyingThresholdMarks: 66, // 33%
    hasSectionalTimers: false,
    calculatorAllowed: false,
    markingScheme: {
      correct: 2.5,
      incorrect: -0.833,
      unattempted: 0
    },
    sections: [
      { name: "Reading Comprehension", totalQuestions: 27, totalMarks: 67.5 },
      { name: "Logical Reasoning & Analytical Ability", totalQuestions: 27, totalMarks: 67.5 },
      { name: "Quantitative Aptitude & Data Sufficiency", totalQuestions: 26, totalMarks: 65 }
    ],
    cutoffBenchmark: { qualifying: 66 }
  },

  // 3C. UPSC CSE Prelims – Full 2-Paper Simulation
  {
    id: "pattern_upsc_full",
    examId: "exam_upsc_cse",
    name: "UPSC Civil Services Prelims – Combined 2-Paper Simulation",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialNotificationYear: "2026",
    durationMinutes: 240,
    totalQuestions: 180,
    totalMarks: 400,
    hasSectionalTimers: false,
    calculatorAllowed: false,
    sections: [
      { name: "General Studies Paper 1", totalQuestions: 100, totalMarks: 200 },
      { name: "CSAT Paper 2 (33% Qualifying)", totalQuestions: 80, totalMarks: 200 }
    ]
  },

  // 4. GATE Computer Science & IT (Official 65 Questions Blueprint)
  {
    id: "pattern_gate_cse",
    examId: "exam_gate_cs",
    name: "GATE Computer Science & Information Technology (CS)",
    conductingBody: "IIT / IISc GATE Committee",
    officialNotificationYear: "2026",
    durationMinutes: 180,
    totalQuestions: 65,
    totalMarks: 100,
    hasSectionalTimers: false,
    calculatorAllowed: true,
    markingScheme: {
      oneMarkMCQ: { correct: 1, incorrect: -0.333 },
      twoMarkMCQ: { correct: 2, incorrect: -0.667 },
      msq: { correct: 2, incorrect: 0, partialMarking: false },
      nat: { correct: 2, incorrect: 0 }
    },
    sections: [
      { name: "General Aptitude", totalQuestions: 10, totalMarks: 15, questionTypes: ["MCQ", "MSQ", "NAT"] },
      { name: "Technical Subject & Engineering Mathematics", totalQuestions: 55, totalMarks: 85, questionTypes: ["MCQ", "MSQ", "NAT"] }
    ],
    cutoffBenchmark: { general: 28.5, obc_ncl: 25.6, sc_st: 19.0 }
  },

  // 5. CAT 2026 (68 Questions, 40m Sectional Timers)
  {
    id: "pattern_cat",
    examId: "exam_cat_mba",
    name: "Common Admission Test (CAT 2026 – IIMs)",
    conductingBody: "Indian Institutes of Management (IIMs)",
    officialNotificationYear: "2026",
    durationMinutes: 120,
    totalQuestions: 68,
    totalMarks: 204,
    hasSectionalTimers: true,
    sectionalTimeLimitMinutes: 40,
    calculatorAllowed: true,
    markingScheme: {
      mcq: { correct: 3, incorrect: -1 },
      titaNonMcq: { correct: 3, incorrect: 0 }
    },
    sections: [
      { name: "Verbal Ability & Reading Comprehension (VARC)", totalQuestions: 24, totalMarks: 72, timeLimitMinutes: 40 },
      { name: "Data Interpretation & Logical Reasoning (DILR)", totalQuestions: 22, totalMarks: 66, timeLimitMinutes: 40 },
      { name: "Quantitative Ability (QA)", totalQuestions: 22, totalMarks: 66, timeLimitMinutes: 40 }
    ],
    cutoffBenchmark: { percentile_99: 105, percentile_95: 82, percentile_90: 68 }
  },

  // 6. FAANG / Tech Lead Custom Practice Assessment (40 Questions)
  {
    id: "pattern_swe_faang",
    examId: "exam_swe_faang",
    name: "FAANG / Tech Lead Custom Practice Assessment",
    conductingBody: "PrepAI Engineering Benchmark",
    isCustomAssessment: true,
    disclaimer: "PrepAI custom practice assessment, not a universal official company examination.",
    officialNotificationYear: "2026",
    durationMinutes: 90,
    totalQuestions: 40,
    totalMarks: 160,
    hasSectionalTimers: false,
    calculatorAllowed: true,
    sections: [
      { name: "Hands-on Coding & Algorithms", totalQuestions: 2, totalMarks: 40, timeTarget: "60 mins" },
      { name: "CS Fundamentals & Data Structures", totalQuestions: 15, totalMarks: 60, timeTarget: "15 mins" },
      { name: "SQL & Database Architecture", totalQuestions: 8, totalMarks: 32, timeTarget: "5 mins" },
      { name: "OOPs, Operating Systems & Networks", totalQuestions: 10, totalMarks: 40, timeTarget: "5 mins" },
      { name: "Quantitative & Analytical Aptitude", totalQuestions: 5, totalMarks: 20, timeTarget: "5 mins" }
    ],
    cutoffBenchmark: { l6_staff: 140, l5_senior: 120, l4_mid: 95 }
  },

  // 7. SSC CGL Tier-I 2026 (100 Questions, 60 mins, 200 marks)
  {
    id: "pattern_ssc_cgl",
    examId: "exam_ssc_cgl",
    name: "SSC CGL (Combined Graduate Level) – Tier 1 Examination",
    conductingBody: "Staff Selection Commission (SSC)",
    officialNotificationYear: "2026",
    durationMinutes: 60,
    totalQuestions: 100,
    totalMarks: 200,
    hasSectionalTimers: true,
    sectionalTimeLimitMinutes: 15,
    calculatorAllowed: false,
    markingScheme: {
      correct: 2,
      incorrect: -0.5,
      unattempted: 0
    },
    sections: [
      { name: "General Intelligence & Reasoning", totalQuestions: 25, totalMarks: 50, timeLimitMinutes: 15 },
      { name: "General Awareness", totalQuestions: 25, totalMarks: 50, timeLimitMinutes: 15 },
      { name: "Quantitative Aptitude", totalQuestions: 25, totalMarks: 50, timeLimitMinutes: 15 },
      { name: "English Comprehension", totalQuestions: 25, totalMarks: 50, timeLimitMinutes: 15 }
    ],
    cutoffBenchmark: { general: 145, obc: 138, sc_st: 122 }
  },

  // 8A. IELTS Academic 2026 (Separate Dropdown)
  {
    id: "pattern_ielts_academic",
    examId: "exam_ielts_academic",
    name: "IELTS Academic Comprehensive Simulation",
    conductingBody: "British Council, IDP & Cambridge English",
    officialNotificationYear: "2026",
    durationMinutes: 150,
    totalQuestions: 85,
    totalMarks: 9, // Band 0.0 to 9.0
    isBandScoring: true,
    calculatorAllowed: false,
    sections: [
      { name: "Listening Section (40 Qs)", totalQuestions: 40, timeTarget: "30 mins", scoreType: "Band 1-9" },
      { name: "Reading Section (40 Qs)", totalQuestions: 40, timeTarget: "60 mins", scoreType: "Band 1-9" },
      { name: "Writing Tasks (2 Tasks)", totalQuestions: 2, timeTarget: "60 mins", scoreType: "Band 1-9" },
      { name: "Speaking Section (3 Parts)", totalQuestions: 3, timeTarget: "11-14 mins", scoreType: "Band 1-9" }
    ],
    cutoffBenchmark: { top_universities: 7.5, standard: 6.5 }
  },

  // 8B. IELTS General Training 2026 (Separate Dropdown)
  {
    id: "pattern_ielts_general",
    examId: "exam_ielts_general",
    name: "IELTS General Training Simulation",
    conductingBody: "British Council, IDP & Cambridge English",
    officialNotificationYear: "2026",
    durationMinutes: 150,
    totalQuestions: 85,
    totalMarks: 9,
    isBandScoring: true,
    calculatorAllowed: false,
    sections: [
      { name: "Listening Section (40 Qs)", totalQuestions: 40, timeTarget: "30 mins", scoreType: "Band 1-9" },
      { name: "Reading Section (40 Qs)", totalQuestions: 40, timeTarget: "60 mins", scoreType: "Band 1-9" },
      { name: "Writing Tasks (2 Tasks)", totalQuestions: 2, timeTarget: "60 mins", scoreType: "Band 1-9" },
      { name: "Speaking Section (3 Parts)", totalQuestions: 3, timeTarget: "11-14 mins", scoreType: "Band 1-9" }
    ],
    cutoffBenchmark: { express_entry_clb9: 8.0, standard_migration: 6.5 }
  },

  // 9. GRE General Test (Separate Dropdown)
  {
    id: "pattern_gre_general",
    examId: "exam_gre_general",
    name: "GRE General Test Standardized Simulation",
    conductingBody: "Educational Testing Service (ETS)",
    officialNotificationYear: "2026",
    durationMinutes: 118,
    totalQuestions: 55,
    totalMarks: 340, // 130-170 V + 130-170 Q
    isScaledScoring: true,
    scoreRange: { verbal: "130-170", quant: "130-170", awa: "0.0-6.0" },
    calculatorAllowed: true,
    sections: [
      { name: "Analytical Writing (AWA)", totalQuestions: 1, timeTarget: "30 mins", scoreType: "0.0 - 6.0" },
      { name: "Verbal Reasoning Section 1", totalQuestions: 12, timeTarget: "18 mins", scoreType: "Scaled" },
      { name: "Verbal Reasoning Section 2", totalQuestions: 15, timeTarget: "23 mins", scoreType: "Scaled" },
      { name: "Quantitative Reasoning Section 1", totalQuestions: 12, timeTarget: "21 mins", scoreType: "Scaled" },
      { name: "Quantitative Reasoning Section 2", totalQuestions: 15, timeTarget: "26 mins", scoreType: "Scaled" }
    ],
    cutoffBenchmark: { top_tier_stem: 325, mid_tier: 310 }
  }
];

module.exports = {
  OFFICIAL_EXAM_PATTERNS
};
