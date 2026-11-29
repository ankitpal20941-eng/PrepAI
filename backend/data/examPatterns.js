/**
 * Official Examination Patterns Master Catalog for PrepAI
 * 
 * Supports official patterns with section distributions, question types (MCQ, MSQ, NAT),
 * mark tiers (1-mark, 2-mark, 4-mark), and negative marking rules.
 */

const OFFICIAL_EXAM_PATTERNS = [
  {
    id: "pattern_gate_cse",
    examId: "exam_gate_cs",
    name: "GATE Computer Science & Information Technology (CS)",
    shortCode: "GATE CSE",
    category: "entrance",
    year: "2026/2027",
    durationMinutes: 180,
    totalQuestions: 65,
    totalMarks: 100,
    hasSectionalTimer: false,
    markingRules: {
      mcq1MarkWrong: -0.333,
      mcq2MarkWrong: -0.667,
      msqWrong: 0,
      natWrong: 0,
      unattempted: 0
    },
    sections: [
      {
        id: "ga",
        name: "General Aptitude (GA)",
        totalQuestions: 10,
        totalMarks: 15,
        breakdown: [
          { marksPerQuestion: 1, count: 5, totalMarks: 5, types: ["MCQ", "NAT"] },
          { marksPerQuestion: 2, count: 5, totalMarks: 10, types: ["MCQ", "NAT"] }
        ],
        syllabus: ["Verbal Ability", "Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude"]
      },
      {
        id: "cs_it",
        name: "Computer Science & IT (CS)",
        totalQuestions: 55,
        totalMarks: 85,
        breakdown: [
          { marksPerQuestion: 1, count: 25, totalMarks: 25, types: ["MCQ", "MSQ", "NAT"] },
          { marksPerQuestion: 2, count: 30, totalMarks: 60, types: ["MCQ", "MSQ", "NAT"] }
        ],
        syllabus: [
          "Engineering Mathematics & Discrete Math",
          "Digital Logic",
          "Computer Organization and Architecture",
          "Programming and Data Structures",
          "Algorithms",
          "Theory of Computation",
          "Compiler Design",
          "Operating Systems",
          "Databases (DBMS)",
          "Computer Networks"
        ]
      }
    ],
    questionTypeSpecs: {
      MCQ: {
        description: "Multiple Choice Questions with single correct option out of 4. Negative marking of 1/3 for 1-mark and 2/3 for 2-mark applies.",
        hasNegative: true
      },
      MSQ: {
        description: "Multiple Select Questions with one or more correct options. Full marks only if all correct options are selected without any wrong option. No negative marking.",
        hasNegative: false
      },
      NAT: {
        description: "Numerical Answer Type questions where candidate types a decimal or integer value. No options displayed. No negative marking.",
        hasNegative: false
      }
    },
    instructions: [
      "The exam duration is exactly 180 minutes (3 Hours). The countdown timer on top right will start when you click 'Start Examination'.",
      "Total 65 questions carrying a maximum of 100 marks.",
      "Section 1: General Aptitude contains 10 questions (Q1–Q5 carry 1 mark each; Q6–Q10 carry 2 marks each). Total 15 marks.",
      "Section 2: Technical Computer Science & IT contains 55 questions (Q11–Q35 carry 1 mark each; Q36–Q65 carry 2 marks each). Total 85 marks.",
      "Negative marking applies ONLY to Multiple Choice Questions (MCQ): 0.33 mark is deducted for wrong 1-mark MCQs, and 0.67 mark is deducted for wrong 2-mark MCQs.",
      "Multiple Select Questions (MSQ) and Numerical Answer Type (NAT) carry NO negative marking.",
      "You can navigate freely between sections and questions at any time.",
      "Selected answers are saved automatically. In case of page refresh, your answers and remaining time are preserved from the server."
    ]
  },
  {
    id: "pattern_jee_adv",
    examId: "exam_jee_adv",
    name: "JEE Advanced – Paper 1",
    shortCode: "JEE Advanced",
    category: "entrance",
    year: "2026",
    durationMinutes: 180,
    totalQuestions: 54,
    totalMarks: 180,
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -1,
      unattempted: 0
    },
    sections: [
      { id: "physics", name: "Physics", totalQuestions: 18, totalMarks: 60, syllabus: ["Mechanics", "Electrodynamics", "Optics", "Modern Physics"] },
      { id: "chemistry", name: "Chemistry", totalQuestions: 18, totalMarks: 60, syllabus: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"] },
      { id: "mathematics", name: "Mathematics", totalQuestions: 18, totalMarks: 60, syllabus: ["Calculus", "Algebra", "Coordinate Geometry", "Vectors & 3D"] }
    ],
    questionTypeSpecs: {
      MCQ: { description: "Single Choice Correct (+3 for correct, -1 for incorrect)", hasNegative: true },
      MSQ: { description: "One or more correct (+4 for all correct, partial marking, -2 for incorrect)", hasNegative: true },
      NAT: { description: "Non-negative integer answer (+3 for correct, 0 for incorrect)", hasNegative: false }
    },
    instructions: [
      "Total 54 questions divided equally into 3 subjects: Physics, Chemistry, and Mathematics (18 questions each).",
      "Each subject has 3 sections: Section 1 (Single Correct), Section 2 (One or More Correct), Section 3 (Numerical Values).",
      "Calculators and electronic devices are strictly prohibited."
    ]
  },
  {
    id: "pattern_neet_ug",
    examId: "exam_neet_ug",
    name: "NEET UG (National Eligibility cum Entrance Test)",
    shortCode: "NEET UG",
    category: "medical",
    year: "2026",
    durationMinutes: 200,
    totalQuestions: 180,
    totalMarks: 720,
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -1,
      unattempted: 0
    },
    sections: [
      { id: "physics", name: "Physics", totalQuestions: 45, totalMarks: 180 },
      { id: "chemistry", name: "Chemistry", totalQuestions: 45, totalMarks: 180 },
      { id: "botany", name: "Botany", totalQuestions: 45, totalMarks: 180 },
      { id: "zoology", name: "Zoology", totalQuestions: 45, totalMarks: 180 }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+4 for correct, -1 for incorrect, 0 for unattempted.", hasNegative: true }
    },
    instructions: [
      "Total 180 questions (45 each from Physics, Chemistry, Botany, and Zoology).",
      "Each correct answer earns 4 marks. For each incorrect response, 1 mark will be deducted.",
      "Total exam duration is 200 minutes (3 hours 20 minutes)."
    ]
  },
  {
    id: "pattern_cat",
    examId: "exam_cat",
    name: "Common Admission Test (CAT)",
    shortCode: "CAT",
    category: "management",
    year: "2026",
    durationMinutes: 120,
    totalQuestions: 66,
    totalMarks: 198,
    hasSectionalTimer: true,
    sectionalDurationMinutes: 40,
    markingRules: {
      mcqWrong: -1,
      titaWrong: 0,
      unattempted: 0
    },
    sections: [
      { id: "varc", name: "Verbal Ability & Reading Comprehension (VARC)", totalQuestions: 24, totalMarks: 72, durationMinutes: 40 },
      { id: "dilr", name: "Data Interpretation & Logical Reasoning (DILR)", totalQuestions: 20, totalMarks: 60, durationMinutes: 40 },
      { id: "qa", name: "Quantitative Ability (QA)", totalQuestions: 22, totalMarks: 66, durationMinutes: 40 }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+3 for correct, -1 for wrong choice.", hasNegative: true },
      NAT: { description: "Type In The Answer (TITA): +3 for correct, 0 for wrong choice.", hasNegative: false }
    },
    instructions: [
      "Exam consists of 3 mandatory sections with a fixed sectional time limit of 40 minutes each.",
      "Candidates cannot switch between sections until the 40-minute timer for the current section expires.",
      "On-screen basic scientific calculator is available during the exam."
    ]
  },
  {
    id: "pattern_upsc_prelims",
    examId: "exam_upsc_prelims",
    name: "UPSC Civil Services Preliminary Examination – GS Paper 1",
    shortCode: "UPSC GS 1",
    category: "government",
    year: "2026",
    durationMinutes: 120,
    totalQuestions: 100,
    totalMarks: 200,
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -0.66,
      unattempted: 0
    },
    sections: [
      { id: "gs", name: "General Studies Paper 1", totalQuestions: 100, totalMarks: 200 }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+2 for correct, -0.66 (1/3rd) for wrong answer.", hasNegative: true }
    },
    instructions: [
      "Paper carries 100 objective questions totaling 200 marks.",
      "Each correct answer is awarded 2 marks.",
      "1/3rd mark (0.66) is deducted for each incorrect answer."
    ]
  },
  {
    id: "pattern_ssc_cgl",
    examId: "exam_ssc_cgl",
    name: "SSC CGL (Combined Graduate Level) – Tier 1",
    shortCode: "SSC CGL Tier 1",
    category: "government",
    year: "2026",
    durationMinutes: 60,
    totalQuestions: 100,
    totalMarks: 200,
    hasSectionalTimer: false,
    markingRules: {
      mcqWrong: -0.5,
      unattempted: 0
    },
    sections: [
      { id: "gi_reasoning", name: "General Intelligence & Reasoning", totalQuestions: 25, totalMarks: 50 },
      { id: "ga", name: "General Awareness", totalQuestions: 25, totalMarks: 50 },
      { id: "qa", name: "Quantitative Aptitude", totalQuestions: 25, totalMarks: 50 },
      { id: "eng", name: "English Comprehension", totalQuestions: 25, totalMarks: 50 }
    ],
    questionTypeSpecs: {
      MCQ: { description: "+2 for correct, -0.50 for wrong answer.", hasNegative: true }
    },
    instructions: [
      "Total 100 questions of 2 marks each across 4 sections. Total marks: 200.",
      "Negative marking of 0.50 marks for each wrong answer.",
      "Total exam duration is 60 minutes."
    ]
  }
];

module.exports = { OFFICIAL_EXAM_PATTERNS };
