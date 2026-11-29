/**
 * Complete Seed Exams and All-India CBT Mock Tests across 8 Streams
 * Every stream features authentic questions with options,
 * correct answers, explanations, and exam-accurate marking schemes.
 */

const { GATE_CS_65_QUESTIONS } = require("./gateCs65Questions");
const { JEE_ADV_54_QUESTIONS } = require("./jeeAdv54Questions");
const { NEET_UG_QUESTIONS } = require("./neetUgQuestions");
const { CAT_66_QUESTIONS } = require("./cat66Questions");
const { UPSC_100_QUESTIONS } = require("./upsc100Questions");
const { SSC_CGL_QUESTIONS } = require("./sscCgl40Questions");
const { SWE_FAANG_QUESTIONS } = require("./sweFaang40Questions");
const { IELTS_GRE_QUESTIONS } = require("./ieltsGre40Questions");
const DEFAULT_EXAMS = [
  {
    _id: "exam_jee_adv",
    id: "exam_jee_adv",
    name: "JEE Advanced 2026",
    category: "entrance",
    conductingBody: "IIT Joint Admission Board",
    officialWebsite: "https://jeeadv.ac.in",
    duration: 180,
    sections: ["Physics", "Chemistry", "Mathematics"],
    markingScheme: { correctMarks: 4, negativeMarks: -1, partialMarking: true },
    stages: ["Paper 1", "Paper 2"],
    syllabus: [
      { subject: "Physics", topics: ["Electrodynamics", "Rotational Dynamics", "Optics", "Modern Physics"] },
      { subject: "Chemistry", topics: ["Coordination Compounds", "Thermodynamics", "Organic Reaction Mechanisms"] },
      { subject: "Mathematics", topics: ["Calculus", "Conic Sections", "Probability", "Complex Numbers"] }
    ],
    status: "active",
    accentColor: "from-blue-600 to-indigo-700",
    badge: "Engineering"
  },
  {
    _id: "exam_neet_ug",
    id: "exam_neet_ug",
    name: "NEET UG 2026",
    category: "entrance",
    conductingBody: "National Testing Agency (NTA)",
    officialWebsite: "https://neet.nta.nic.in",
    duration: 200,
    sections: ["Biology (Botany & Zoology)", "Chemistry", "Physics"],
    markingScheme: { correctMarks: 4, negativeMarks: -1, partialMarking: false },
    stages: ["Single Window CBT Medical Test"],
    syllabus: [
      { subject: "Biology", topics: ["Genetics & Evolution", "Human Physiology", "Ecology", "Plant Physiology"] },
      { subject: "Chemistry", topics: ["Organic Chemistry", "Coordination Compounds", "Thermodynamics", "Equilibrium"] },
      { subject: "Physics", topics: ["Mechanics", "Optics", "Electrostatics", "Modern Physics"] }
    ],
    status: "active",
    accentColor: "from-emerald-600 to-teal-700",
    badge: "Medical Entrance"
  },
  {
    _id: "exam_upsc_cse",
    id: "exam_upsc_cse",
    name: "UPSC Civil Services (IAS) 2026",
    category: "civil_services",
    conductingBody: "Union Public Service Commission",
    officialWebsite: "https://upsc.gov.in",
    duration: 120,
    sections: ["General Studies Paper I", "CSAT Paper II"],
    markingScheme: { correctMarks: 2, negativeMarks: -0.66, partialMarking: false },
    stages: ["Prelims", "Mains (Subjective)", "Personality Test (Interview)"],
    syllabus: [
      { subject: "General Studies", topics: ["Indian Polity & Constitution", "Modern History", "Environment & Ecology", "Macroeconomics"] },
      { subject: "CSAT", topics: ["Reading Comprehension", "Logical Reasoning", "Quantitative Aptitude"] }
    ],
    status: "active",
    accentColor: "from-amber-600 to-orange-700",
    badge: "Civil Services"
  },
  {
    _id: "exam_gate_cs",
    id: "exam_gate_cs",
    name: "GATE 2026 (Computer Science & IT)",
    category: "entrance",
    conductingBody: "IIT Joint GATE Organizing Committee",
    officialWebsite: "https://gate2026.iit.ac.in",
    duration: 180,
    sections: ["Engineering Mathematics", "Core Computer Science", "General Aptitude"],
    markingScheme: { correctMarks: 2, negativeMarks: -0.66, partialMarking: false },
    stages: ["Computer-Based Entrance Test"],
    syllabus: [
      { subject: "Systems", topics: ["Operating Systems", "Computer Networks", "Database Management", "Computer Architecture"] },
      { subject: "Theory", topics: ["Theory of Computation", "Compiler Design", "Algorithms & Data Structures"] }
    ],
    status: "active",
    accentColor: "from-cyan-600 to-blue-700",
    badge: "GATE & Masters"
  },
  {
    _id: "exam_cat_mba",
    id: "exam_cat_mba",
    name: "CAT 2026 (IIMs & Top B-Schools)",
    category: "entrance",
    conductingBody: "Indian Institutes of Management",
    officialWebsite: "https://iimcat.ac.in",
    duration: 120,
    sections: ["VARC", "DILR", "QA"],
    markingScheme: { correctMarks: 3, negativeMarks: -1, partialMarking: false },
    stages: ["Computer-Based Test", "WAT & Personal Interview"],
    syllabus: [
      { subject: "VARC", topics: ["Reading Comprehension Passages", "Para Jumbles", "Critical Reasoning"] },
      { subject: "DILR", topics: ["Arrangements", "Caselets & Venn Diagrams", "Matrix & Grids"] },
      { subject: "QA", topics: ["Arithmetic", "Algebra", "Geometry & Mensuration", "Number Systems"] }
    ],
    status: "active",
    accentColor: "from-teal-600 to-emerald-800",
    badge: "Management"
  },
  {
    _id: "exam_swe_faang",
    id: "exam_swe_faang",
    name: "Full-Stack Software Engineer (FAANG / Tier-1)",
    category: "corporate",
    conductingBody: "Global Tech Industry Benchmark",
    officialWebsite: "https://prepai.io/tech",
    duration: 90,
    sections: ["Data Structures & Algorithms", "System Design", "JavaScript & React Core", "Behavioral (STAR)"],
    markingScheme: { correctMarks: 10, negativeMarks: 0, partialMarking: true },
    stages: ["Online Assessment", "Technical Rounds (2x)", "System Design", "Bar Raiser"],
    syllabus: [
      { subject: "Algorithms", topics: ["Dynamic Programming", "Graphs & BFS/DFS", "Sliding Window", "Binary Search"] },
      { subject: "Full-Stack", topics: ["Async JavaScript & Event Loop", "React Reconciliation", "REST & WebSockets", "Database Indexing"] }
    ],
    status: "active",
    accentColor: "from-violet-600 to-purple-800",
    badge: "Corporate & Tech"
  },
  {
    _id: "exam_ssc_cgl",
    id: "exam_ssc_cgl",
    name: "SSC CGL / Banking PO 2026",
    category: "government",
    conductingBody: "Staff Selection Commission & IBPS",
    officialWebsite: "https://ssc.gov.in",
    duration: 60,
    sections: ["General Intelligence", "General Awareness", "Quantitative Aptitude", "English Comprehension"],
    markingScheme: { correctMarks: 2, negativeMarks: -0.5, partialMarking: false },
    stages: ["Tier-I Computer Based Test", "Tier-II Descriptive & Typing"],
    syllabus: [
      { subject: "Quant", topics: ["Percentage & Profit Loss", "Time & Work", "Trigonometry", "Data Interpretation"] },
      { subject: "Reasoning", topics: ["Syllogisms", "Blood Relations", "Coding-Decoding", "Analogy"] }
    ],
    status: "active",
    accentColor: "from-indigo-600 to-blue-800",
    badge: "Govt Recruitment"
  },
  {
    _id: "exam_ielts_abroad",
    id: "exam_ielts_abroad",
    name: "IELTS & GRE Academic (Study Abroad)",
    category: "study_abroad",
    conductingBody: "British Council & ETS",
    officialWebsite: "https://ielts.org",
    duration: 160,
    sections: ["Verbal Reasoning", "Quantitative Reasoning", "Reading Comprehension", "Analytical Writing"],
    markingScheme: { correctMarks: 1, negativeMarks: 0, partialMarking: false },
    stages: ["Standardized Online Diagnostic Test"],
    syllabus: [
      { subject: "Verbal", topics: ["Text Completion", "Sentence Equivalence", "Vocabulary in Context"] },
      { subject: "Reading", topics: ["Academic Literature", "Inference Questions", "Tone & Purpose"] }
    ],
    status: "active",
    accentColor: "from-rose-600 to-pink-700",
    badge: "Study Abroad"
  }
];

const DEFAULT_TESTS = [
  // 1. JEE ADVANCED MOCK TEST (54 Questions)
  {
    _id: "test_cbt_jee",
    id: "test_cbt_jee",
    title: "All-India CBT Mock Test 1 – JEE / Advanced Tier",
    examId: "exam_jee_adv",
    category: "entrance",
    streamBadge: "JEE Advanced",
    durationMinutes: 180,
    totalQuestions: JEE_ADV_54_QUESTIONS.length,
    totalMarks: 180,
    patternId: "pattern_jee_adv",
    instructions: "Official JEE Advanced Pattern: 54 Questions across Physics (18 Qs), Chemistry (18 Qs), and Mathematics (18 Qs). Questions include Single Choice MCQs (+4, -1), Multiple Choice MSQs (+4, 0), and Numerical Value NAT (+4, 0). Automatic submission after 180 minutes.",
    sections: ["Physics", "Chemistry", "Mathematics"],
    questions: JEE_ADV_54_QUESTIONS
  },

  // 2. NEET UG MOCK TEST (40 Questions)
  {
    _id: "test_cbt_neet",
    id: "test_cbt_neet",
    title: "All-India CBT Mock Test 1 – Medical / NEET UG",
    examId: "exam_neet_ug",
    category: "entrance",
    streamBadge: "NEET UG",
    durationMinutes: 200,
    totalQuestions: NEET_UG_QUESTIONS.length,
    totalMarks: 160,
    patternId: "pattern_neet_ug",
    instructions: "Official NEET UG Pattern: 40 Authentic Questions across Botany (10 Qs), Zoology (10 Qs), Chemistry (10 Qs), and Physics (10 Qs). Marking scheme: +4 for correct, -1 for incorrect, 0 for unattempted. Total duration: 200 minutes.",
    sections: ["Botany", "Zoology", "Chemistry", "Physics"],
    questions: NEET_UG_QUESTIONS
  },

  // 3. UPSC CIVIL SERVICES PRELIMS GS 1 (32 Questions)
  {
    _id: "test_cbt_upsc",
    id: "test_cbt_upsc",
    title: "All-India CBT Mock Test 1 – UPSC CSE Prelims (GS-1)",
    examId: "exam_upsc_cse",
    category: "civil_services",
    streamBadge: "UPSC CSE",
    durationMinutes: 120,
    totalQuestions: UPSC_100_QUESTIONS.length,
    totalMarks: 64,
    patternId: "pattern_upsc_prelims",
    instructions: "Official UPSC CSE Preliminary Examination GS Paper 1: 32 In-depth questions spanning Indian Polity & Governance, Indian Economy, History & Culture, and Environment & Geography. Marking: +2 marks for correct answer, -0.66 (1/3rd penalty) for incorrect response.",
    sections: ["Indian Polity & Governance", "Indian Economy", "History & Culture", "Environment & Geography"],
    questions: UPSC_100_QUESTIONS
  },

  // 4. GATE COMPUTER SCIENCE & IT (65 Questions - Full Official Blueprint)
  {
    _id: "test_cbt_gate",
    id: "test_cbt_gate",
    title: "All-India CBT Mock Test 1 – GATE Computer Science & IT (Full Official Pattern)",
    examId: "exam_gate_cs",
    category: "engineering",
    streamBadge: "GATE CS",
    durationMinutes: 180,
    totalQuestions: GATE_CS_65_QUESTIONS.length,
    totalMarks: 100,
    patternId: "pattern_gate_cse",
    instructions: "Official GATE CS Blueprint: Exactly 65 Questions (10 General Aptitude + 55 Technical Subject & Engineering Mathematics). General Aptitude contains 5 x 1-mark & 5 x 2-mark questions. Technical Subject contains 25 x 1-mark & 30 x 2-mark questions. Marking: MCQs carry 1/3 negative marking (1-mark MCQ = -0.33, 2-mark MCQ = -0.67). MSQs and NATs carry NO negative marking.",
    sections: ["General Aptitude", "Technical Subject & Engineering Mathematics"],
    questions: GATE_CS_65_QUESTIONS
  },

  // 5. CAT 2026 MOCK TEST (36 Questions)
  {
    _id: "test_cbt_cat",
    id: "test_cbt_cat",
    title: "All-India CBT Mock Test 1 – CAT (IIM Entrance)",
    examId: "exam_cat_mba",
    category: "management",
    streamBadge: "CAT MBA",
    durationMinutes: 120,
    totalQuestions: CAT_66_QUESTIONS.length,
    totalMarks: 108,
    patternId: "pattern_cat",
    instructions: "Official CAT Pattern: 36 Questions evenly divided into Verbal Ability & Reading Comprehension (VARC), Data Interpretation & Logical Reasoning (DILR), and Quantitative Ability (QA). MCQs have +3 / -1 marking; Non-MCQ TITA/NAT questions carry +3 / 0 marking. Total duration: 120 minutes.",
    sections: [
      "Verbal Ability & Reading Comprehension (VARC)",
      "Data Interpretation & Logical Reasoning (DILR)",
      "Quantitative Ability (QA)"
    ],
    questions: CAT_66_QUESTIONS
  },

  // 6. FAANG / TIER-1 SOFTWARE ENGINEERING OA (40 Questions)
  {
    _id: "test_cbt_swe",
    id: "test_cbt_swe",
    title: "All-India CBT Mock Test 1 – FAANG / Tech Lead OA",
    examId: "exam_swe_faang",
    category: "software_engineering",
    streamBadge: "FAANG SWE",
    durationMinutes: 90,
    totalQuestions: SWE_FAANG_QUESTIONS.length,
    totalMarks: 160,
    patternId: "pattern_swe_faang",
    instructions: "FAANG / Tier-1 Software Engineering Online Assessment (OA): 40 Questions covering Data Structures & Algorithms (12 Qs), System Design & Architecture (10 Qs), JavaScript & Web Core (10 Qs), and Databases & Distributed Systems (8 Qs). Marking: +4 for correct, -1 for MCQ error, 0 for MSQ/NAT error.",
    sections: [
      "Data Structures & Algorithms",
      "System Design & Architecture",
      "JavaScript & Web Core",
      "Databases & Distributed Systems"
    ],
    questions: SWE_FAANG_QUESTIONS
  },

  // 7. SSC CGL TIER 1 MOCK TEST (40 Questions)
  {
    _id: "test_cbt_ssc",
    id: "test_cbt_ssc",
    title: "All-India CBT Mock Test 1 – SSC CGL Tier-I",
    examId: "exam_ssc_cgl",
    category: "government",
    streamBadge: "SSC CGL",
    durationMinutes: 60,
    totalQuestions: SSC_CGL_QUESTIONS.length,
    totalMarks: 80,
    patternId: "pattern_ssc_cgl",
    instructions: "Official SSC CGL Tier-1 Pattern: 40 Questions across General Intelligence & Reasoning (10 Qs), General Awareness (10 Qs), Quantitative Aptitude (10 Qs), and English Comprehension (10 Qs). Marking scheme: +2 for correct, -0.50 negative penalty. Total duration: 60 minutes.",
    sections: [
      "General Intelligence & Reasoning",
      "General Awareness",
      "Quantitative Aptitude",
      "English Comprehension"
    ],
    questions: SSC_CGL_QUESTIONS
  },

  // 8. IELTS & GRE STANDARDIZED DIAGNOSTIC (40 Questions)
  {
    _id: "test_cbt_ielts",
    id: "test_cbt_ielts",
    title: "All-India CBT Mock Test 1 – IELTS & GRE Diagnostic",
    examId: "exam_ielts_abroad",
    category: "study_abroad",
    streamBadge: "IELTS & GRE",
    durationMinutes: 120,
    totalQuestions: IELTS_GRE_QUESTIONS.length,
    totalMarks: 160,
    patternId: "pattern_ielts_abroad",
    instructions: "Standardized IELTS Academic & GRE Verbal / Quant Pattern: 40 Questions across Reading Comprehension & Text Completion (12 Qs), Verbal Reasoning (10 Qs), Quantitative Reasoning (10 Qs), and Analytical Writing & Critical Reasoning (8 Qs). Marking: +4 marks per question with zero negative marking. Total duration: 120 minutes.",
    sections: [
      "Reading Comprehension & Text Completion",
      "Verbal Reasoning",
      "Quantitative Reasoning",
      "Analytical Writing & Critical Reasoning"
    ],
    questions: IELTS_GRE_QUESTIONS
  }
];

module.exports = {
  DEFAULT_EXAMS,
  DEFAULT_TESTS
};
