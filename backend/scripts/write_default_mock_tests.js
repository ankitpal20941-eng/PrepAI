const fs = require('fs');

console.log('Writing updated backend/data/defaultMockTests.js with all 14 verified mock tests and separated IELTS/GRE...');

const code = `/**
 * Complete Seed Exams and All-India CBT Mock Tests across Official Streams
 * Every stream features authentic questions with options,
 * correct answers, explanations, and exam-accurate marking schemes.
 */

const { GATE_CS_65_QUESTIONS } = require("./gateCs65Questions");
const { 
  JEE_ADV_P1_48_QUESTIONS, 
  JEE_ADV_P2_54_QUESTIONS, 
  JEE_ADV_FULL_102_QUESTIONS 
} = require("./jeeAdvCompleteBanks");
const { NEET_UG_180_QUESTIONS } = require("./neetUg180Questions");
const { 
  UPSC_GS1_100_QUESTIONS, 
  UPSC_CSAT_80_QUESTIONS, 
  UPSC_FULL_180_QUESTIONS 
} = require("./upscCompleteBanks");
const { CAT_68_QUESTIONS } = require("./cat68Questions");
const { SSC_CGL_100_QUESTIONS } = require("./sscCgl100Questions");
const { SWE_FAANG_40_QUESTIONS } = require("./sweFaangCompleteQuestions");
const { IELTS_ACADEMIC_QUESTIONS } = require("./ieltsAcademicBank");
const { IELTS_GENERAL_QUESTIONS } = require("./ieltsGeneralBank");
const { GRE_GENERAL_QUESTIONS } = require("./greGeneral55Questions");

const DEFAULT_EXAMS = [
  {
    _id: "exam_jee_adv",
    id: "exam_jee_adv",
    name: "JEE Advanced 2026",
    category: "entrance",
    conductingBody: "IIT Joint Admission Board (JAB)",
    officialWebsite: "https://jeeadv.ac.in",
    duration: 180,
    sections: ["Physics", "Chemistry", "Mathematics"],
    markingScheme: { correctMarks: 3, negativeMarks: -1, partialMarking: true },
    stages: ["Paper 1 (48 Qs)", "Paper 2 (54 Qs)", "Full Exam (102 Qs)"],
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
    duration: 180,
    sections: ["Physics", "Chemistry", "Botany", "Zoology"],
    markingScheme: { correctMarks: 4, negativeMarks: -1, partialMarking: false },
    stages: ["Single Window CBT Medical Test (180 Qs, 720 Marks)"],
    syllabus: [
      { subject: "Biology", topics: ["Botany & Plant Physiology", "Zoology & Human Physiology", "Genetics & Evolution"] },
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
    conductingBody: "Union Public Service Commission (UPSC)",
    officialWebsite: "https://upsc.gov.in",
    duration: 120,
    sections: ["General Studies Paper I", "CSAT Paper II"],
    markingScheme: { correctMarks: 2, negativeMarks: -0.667, partialMarking: false },
    stages: ["Prelims GS-1 (100 Qs)", "Prelims CSAT (80 Qs)", "Combined Simulation"],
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
    name: "GATE Computer Science & IT 2026",
    category: "engineering",
    conductingBody: "IIT / IISc GATE Committee",
    officialWebsite: "https://gate2026.iit.ac.in",
    duration: 180,
    sections: ["General Aptitude", "Technical Subject & Engineering Mathematics"],
    markingScheme: { correctMarks: 2, negativeMarks: -0.667, partialMarking: false },
    stages: ["Single Stage CBT (65 Questions, 100 Marks)"],
    syllabus: [
      { subject: "General Aptitude", topics: ["Verbal Ability", "Numerical Ability"] },
      { subject: "Technical", topics: ["Algorithms", "Data Structures", "OS", "DBMS", "Computer Networks", "TOC", "Compiler Design", "COA", "Discrete Maths"] }
    ],
    status: "active",
    accentColor: "from-cyan-600 to-blue-700",
    badge: "Post-Graduate / PSU"
  },
  {
    _id: "exam_cat_mba",
    id: "exam_cat_mba",
    name: "Common Admission Test (CAT 2026)",
    category: "management",
    conductingBody: "Indian Institutes of Management (IIMs)",
    officialWebsite: "https://iimcat.ac.in",
    duration: 120,
    sections: ["VARC", "DILR", "Quantitative Ability"],
    markingScheme: { correctMarks: 3, negativeMarks: -1, partialMarking: false },
    stages: ["CBT Computerized Test (68 Qs, 40m Sectional Timers)"],
    syllabus: [
      { subject: "VARC", topics: ["Reading Comprehension", "Para Jumbles", "Para Summary"] },
      { subject: "DILR", topics: ["Matrix Arrangements", "Charts & Graphs", "Games & Tournaments"] },
      { subject: "QA", topics: ["Arithmetic", "Algebra", "Geometry", "Modern Math"] }
    ],
    status: "active",
    accentColor: "from-purple-600 to-pink-700",
    badge: "IIM MBA"
  },
  {
    _id: "exam_swe_faang",
    id: "exam_swe_faang",
    name: "FAANG / Tech Lead Custom Practice Assessment",
    category: "software_engineering",
    conductingBody: "PrepAI Engineering Benchmark",
    isCustomAssessment: true,
    officialWebsite: "https://prepai.io/tracks/swe",
    duration: 90,
    sections: ["Hands-on Coding", "CS Fundamentals", "SQL & Database", "OOPs / OS / Networks", "Aptitude"],
    markingScheme: { correctMarks: 4, negativeMarks: -1, partialMarking: true },
    stages: ["Practice Assessment (40 Questions, 160 Points)"],
    syllabus: [
      { subject: "Coding & DSA", topics: ["Graphs", "DP", "Trees", "Heaps", "Sliding Window"] },
      { subject: "System Design", topics: ["Microservices", "Caching", "Kafka", "Sharding", "Consensus"] },
      { subject: "Web Core & DB", topics: ["Event Loop", "React", "PostgreSQL", "Redis", "Distributed Transactions"] }
    ],
    status: "active",
    accentColor: "from-emerald-500 to-cyan-600",
    badge: "Custom Assessment"
  },
  {
    _id: "exam_ssc_cgl",
    id: "exam_ssc_cgl",
    name: "SSC CGL Tier-I 2026",
    category: "government",
    conductingBody: "Staff Selection Commission (SSC)",
    officialWebsite: "https://ssc.gov.in",
    duration: 60,
    sections: ["General Intelligence & Reasoning", "General Awareness", "Quantitative Aptitude", "English Comprehension"],
    markingScheme: { correctMarks: 2, negativeMarks: -0.5, partialMarking: false },
    stages: ["Tier-I CBT (100 Questions, 200 Marks)"],
    syllabus: [
      { subject: "Reasoning & Quant", topics: ["Analogy", "Syllogism", "Arithmetic", "Geometry", "Data Interpretation"] },
      { subject: "GA & English", topics: ["History", "Polity", "Science", "Grammar", "Vocabulary", "Comprehension"] }
    ],
    status: "active",
    accentColor: "from-indigo-600 to-blue-800",
    badge: "Govt Recruitment"
  },
  {
    _id: "exam_ielts_academic",
    id: "exam_ielts_academic",
    name: "IELTS Academic 2026",
    category: "study_abroad",
    conductingBody: "British Council, IDP & Cambridge English",
    officialWebsite: "https://ielts.org",
    duration: 150,
    sections: ["Listening", "Reading", "Writing", "Speaking"],
    markingScheme: { correctMarks: 1, negativeMarks: 0, partialMarking: false },
    stages: ["Full Diagnostic Simulation (Overall Band 0-9)"],
    syllabus: [
      { subject: "Listening & Reading", topics: ["Academic Lectures", "Scientific Articles", "Inference & Matching Headings"] },
      { subject: "Writing & Speaking", topics: ["Graph/Data Description (Task 1)", "Discursive Essay (Task 2)", "3-Part Oral Interview"] }
    ],
    status: "active",
    accentColor: "from-rose-600 to-pink-700",
    badge: "IELTS Academic"
  },
  {
    _id: "exam_ielts_general",
    id: "exam_ielts_general",
    name: "IELTS General Training 2026",
    category: "study_abroad",
    conductingBody: "British Council, IDP & Cambridge English",
    officialWebsite: "https://ielts.org",
    duration: 150,
    sections: ["Listening", "Reading", "Writing", "Speaking"],
    markingScheme: { correctMarks: 1, negativeMarks: 0, partialMarking: false },
    stages: ["Full Migration Simulation (Overall Band 0-9)"],
    syllabus: [
      { subject: "Listening & Reading", topics: ["Everyday Dialogues", "Workplace Guidelines", "General Articles"] },
      { subject: "Writing & Speaking", topics: ["Letter Writing (Task 1)", "Discursive Essay (Task 2)", "3-Part Oral Interview"] }
    ],
    status: "active",
    accentColor: "from-rose-500 to-red-600",
    badge: "IELTS General"
  },
  {
    _id: "exam_gre_general",
    id: "exam_gre_general",
    name: "GRE General Test 2026",
    category: "study_abroad",
    conductingBody: "Educational Testing Service (ETS)",
    officialWebsite: "https://ets.org/gre",
    duration: 118,
    sections: ["Analytical Writing (AWA)", "Verbal Reasoning (Sec 1 & 2)", "Quantitative Reasoning (Sec 1 & 2)"],
    markingScheme: { correctMarks: 1, negativeMarks: 0, partialMarking: false },
    stages: ["Standardized Computer-Delivered GRE (Scaled 130-170)"],
    syllabus: [
      { subject: "Verbal", topics: ["Text Completion", "Sentence Equivalence", "Critical Reading"] },
      { subject: "Quant", topics: ["Arithmetic", "Algebra", "Geometry", "Data Analysis & Statistics"] },
      { subject: "AWA", topics: ["Analyze an Issue Essay (30 mins)"] }
    ],
    status: "active",
    accentColor: "from-violet-600 to-purple-800",
    badge: "GRE General"
  }
];

const DEFAULT_TESTS = [
  // 1A. JEE ADVANCED 2026 – PAPER 1 (48 Questions, 180 mins, 180 marks)
  {
    _id: "test_cbt_jee_p1",
    id: "test_cbt_jee_p1",
    title: "JEE Advanced 2026 – Paper 1 Official Simulation",
    examId: "exam_jee_adv",
    category: "entrance",
    streamBadge: "JEE Advanced",
    durationMinutes: 180,
    totalQuestions: JEE_ADV_P1_48_QUESTIONS.length,
    totalMarks: 180,
    patternId: "pattern_jee_adv_p1",
    instructions: "Official JEE Advanced Paper 1 Blueprint: Exactly 48 Questions (16 Physics, 16 Chemistry, 16 Mathematics). Each subject has 6 Single-Correct MCQs (+3, -1), 6 Multiple-Correct MSQs (+4, -2 partial marking), and 4 Numerical Value NATs (+4, 0). Duration: 180 minutes. Virtual scientific calculator permitted.",
    sections: ["Physics", "Chemistry", "Mathematics"],
    questions: JEE_ADV_P1_48_QUESTIONS
  },

  // 1B. JEE ADVANCED 2026 – PAPER 2 (54 Questions, 180 mins, 180 marks)
  {
    _id: "test_cbt_jee_p2",
    id: "test_cbt_jee_p2",
    title: "JEE Advanced 2026 – Paper 2 Official Simulation",
    examId: "exam_jee_adv",
    category: "entrance",
    streamBadge: "JEE Advanced",
    durationMinutes: 180,
    totalQuestions: JEE_ADV_P2_54_QUESTIONS.length,
    totalMarks: 180,
    patternId: "pattern_jee_adv_p2",
    instructions: "Official JEE Advanced Paper 2 Blueprint: Exactly 54 Questions (18 Physics, 18 Chemistry, 18 Mathematics). Each subject features 6 Single-Correct MCQs (+3, -1), 6 Multiple-Correct MSQs (+4, -2), 4 Numerical Value NATs (+4, 0), and 2 Matching List questions (+3, -1). Duration: 180 minutes.",
    sections: ["Physics", "Chemistry", "Mathematics"],
    questions: JEE_ADV_P2_54_QUESTIONS
  },

  // 1C. JEE ADVANCED 2026 – FULL EXAM (Paper 1 + Paper 2, 102 Questions, 360 mins, 360 marks)
  {
    _id: "test_cbt_jee_full",
    id: "test_cbt_jee_full",
    title: "JEE Advanced 2026 – Full Exam Simulation (Paper 1 & 2)",
    examId: "exam_jee_adv",
    category: "entrance",
    streamBadge: "JEE Advanced",
    durationMinutes: 360,
    totalQuestions: JEE_ADV_FULL_102_QUESTIONS.length,
    totalMarks: 360,
    patternId: "pattern_jee_adv_full",
    instructions: "Full 2-Paper JEE Advanced Simulation: 102 Questions across Paper 1 and Paper 2. Combines all 6 subjects across both sessions. Duration: 360 minutes total. Cumulative ranking benchmarked against All-India IIT cutoffs.",
    sections: [
      "Physics (Paper 1)", "Chemistry (Paper 1)", "Mathematics (Paper 1)",
      "Physics (Paper 2)", "Chemistry (Paper 2)", "Mathematics (Paper 2)"
    ],
    questions: JEE_ADV_FULL_102_QUESTIONS
  },

  // 1D. Alias for backward compatibility
  {
    _id: "test_cbt_jee",
    id: "test_cbt_jee",
    title: "JEE Advanced 2026 – Paper 1 (Standard)",
    examId: "exam_jee_adv",
    category: "entrance",
    streamBadge: "JEE Advanced",
    durationMinutes: 180,
    totalQuestions: JEE_ADV_P1_48_QUESTIONS.length,
    totalMarks: 180,
    patternId: "pattern_jee_adv_p1",
    instructions: "Official JEE Advanced Paper 1 Blueprint: 48 Questions (16 Physics, 16 Chemistry, 16 Mathematics).",
    sections: ["Physics", "Chemistry", "Mathematics"],
    questions: JEE_ADV_P1_48_QUESTIONS
  },

  // 2. NEET UG 2026 (180 Questions, 180 mins, 720 marks)
  {
    _id: "test_cbt_neet",
    id: "test_cbt_neet",
    title: "NEET UG 2026 Official Simulation (180 Questions)",
    examId: "exam_neet_ug",
    category: "entrance",
    streamBadge: "NEET UG",
    durationMinutes: 180,
    totalQuestions: NEET_UG_180_QUESTIONS.length,
    totalMarks: 720,
    patternId: "pattern_neet_ug",
    instructions: "Official NEET UG Blueprint: Exactly 180 Questions (Physics: 45 Qs / 180M, Chemistry: 45 Qs / 180M, Botany: 45 Qs / 180M, Zoology: 45 Qs / 180M). Single-Correct MCQ format. Marking: +4 for correct, -1 for incorrect, 0 for unattempted. Total Marks: 720. Duration: 180 minutes.",
    sections: ["Physics", "Chemistry", "Botany", "Zoology"],
    questions: NEET_UG_180_QUESTIONS
  },

  // 3A. UPSC CSE PRELIMS – GS PAPER 1 (100 Questions, 120 mins, 200 marks)
  {
    _id: "test_cbt_upsc_gs1",
    id: "test_cbt_upsc_gs1",
    title: "UPSC CSE Prelims 2026 – GS Paper I (100 Questions)",
    examId: "exam_upsc_cse",
    category: "civil_services",
    streamBadge: "UPSC CSE",
    durationMinutes: 120,
    totalQuestions: UPSC_GS1_100_QUESTIONS.length,
    totalMarks: 200,
    patternId: "pattern_upsc_gs1",
    instructions: "Official UPSC Preliminary Examination General Studies Paper I: Exactly 100 Questions across Indian Polity & Governance (20 Qs), Indian Economy (20 Qs), History & Culture (20 Qs), Geography & Environment (25 Qs), and Science & Tech (15 Qs). Marking: +2 marks for correct answer, -0.667 negative penalty. Duration: 120 minutes.",
    sections: [
      "Indian Polity & Governance",
      "Indian Economy",
      "History & Culture",
      "Geography & Environment",
      "General Science & Technology"
    ],
    questions: UPSC_GS1_100_QUESTIONS
  },

  // 3B. UPSC CSE PRELIMS – CSAT PAPER 2 (80 Questions, 120 mins, 200 marks, 33% Qualifying)
  {
    _id: "test_cbt_upsc_csat",
    id: "test_cbt_upsc_csat",
    title: "UPSC CSE Prelims 2026 – CSAT Paper II (80 Questions)",
    examId: "exam_upsc_cse",
    category: "civil_services",
    streamBadge: "UPSC CSAT",
    durationMinutes: 120,
    totalQuestions: UPSC_CSAT_80_QUESTIONS.length,
    totalMarks: 200,
    patternId: "pattern_upsc_csat",
    instructions: "Official UPSC Preliminary Examination CSAT Paper II: Exactly 80 Questions (Reading Comprehension: 27 Qs, Logical Reasoning: 27 Qs, Quantitative Aptitude: 26 Qs). Marking: +2.5 marks for correct, -0.833 negative penalty. Qualifying Cutoff: Candidate MUST score at least 33% (66 marks out of 200) to qualify Prelims.",
    sections: [
      "Reading Comprehension",
      "Logical Reasoning & Analytical Ability",
      "Quantitative Aptitude & Data Sufficiency"
    ],
    questions: UPSC_CSAT_80_QUESTIONS
  },

  // 3C. UPSC CSE PRELIMS – FULL 2-PAPER SIMULATION (180 Questions, 240 mins, 400 marks)
  {
    _id: "test_cbt_upsc_full",
    id: "test_cbt_upsc_full",
    title: "UPSC CSE Prelims 2026 – Combined 2-Paper Full Simulation",
    examId: "exam_upsc_cse",
    category: "civil_services",
    streamBadge: "UPSC CSE",
    durationMinutes: 240,
    totalQuestions: UPSC_FULL_180_QUESTIONS.length,
    totalMarks: 400,
    patternId: "pattern_upsc_full",
    instructions: "Complete UPSC Prelims Simulation: GS Paper 1 (100 Qs / 200M) + CSAT Paper 2 (80 Qs / 200M). Includes automatic CSAT 33% qualification validation and All-India Prelims merit calculation.",
    sections: ["General Studies Paper 1", "CSAT Paper 2 (33% Qualifying)"],
    questions: UPSC_FULL_180_QUESTIONS
  },

  // 3D. Alias for backward compatibility
  {
    _id: "test_cbt_upsc",
    id: "test_cbt_upsc",
    title: "UPSC CSE Prelims – GS Paper 1 (Standard)",
    examId: "exam_upsc_cse",
    category: "civil_services",
    streamBadge: "UPSC CSE",
    durationMinutes: 120,
    totalQuestions: UPSC_GS1_100_QUESTIONS.length,
    totalMarks: 200,
    patternId: "pattern_upsc_gs1",
    instructions: "Official UPSC Preliminary Examination General Studies Paper I (100 Questions).",
    sections: [
      "Indian Polity & Governance",
      "Indian Economy",
      "History & Culture",
      "Geography & Environment",
      "General Science & Technology"
    ],
    questions: UPSC_GS1_100_QUESTIONS
  },

  // 4. GATE COMPUTER SCIENCE & IT 2026 (65 Questions, 180 mins, 100 marks)
  {
    _id: "test_cbt_gate",
    id: "test_cbt_gate",
    title: "GATE Computer Science & IT 2026 (Official Blueprint)",
    examId: "exam_gate_cs",
    category: "engineering",
    streamBadge: "GATE CS",
    durationMinutes: 180,
    totalQuestions: GATE_CS_65_QUESTIONS.length,
    totalMarks: 100,
    patternId: "pattern_gate_cse",
    instructions: "Official GATE CS Blueprint: Exactly 65 Questions (10 General Aptitude [15 marks: 5x1M & 5x2M] + 55 Technical Subject & Engineering Mathematics [85 marks: 25x1M & 30x2M]). Marking: MCQs carry 1/3 negative marking (1-mark MCQ = -0.333, 2-mark MCQ = -0.667). MSQs and NATs carry NO negative marking.",
    sections: ["General Aptitude", "Technical Subject & Engineering Mathematics"],
    questions: GATE_CS_65_QUESTIONS
  },

  // 5. CAT 2026 (68 Questions, 120 mins, 204 marks, 40m Sectional Timers)
  {
    _id: "test_cbt_cat",
    id: "test_cbt_cat",
    title: "CAT 2026 Official Simulation (68 Questions • 40m Sectional Timers)",
    examId: "exam_cat_mba",
    category: "management",
    streamBadge: "CAT MBA",
    durationMinutes: 120,
    totalQuestions: CAT_68_QUESTIONS.length,
    totalMarks: 204,
    patternId: "pattern_cat",
    instructions: "Official CAT 2026 Blueprint: Exactly 68 Questions (VARC: 24 Qs / 72M, DILR: 22 Qs / 66M, QA: 22 Qs / 66M). Each section has a STRICT 40-MINUTE SECTIONAL TIME LIMIT. When 40 minutes expire, candidate is automatically progressed forward and cannot return to previous locked sections. MCQs have +3 / -1 marking; Non-MCQ TITA questions carry +3 / 0 marking.",
    sections: [
      "Verbal Ability & Reading Comprehension (VARC)",
      "Data Interpretation & Logical Reasoning (DILR)",
      "Quantitative Ability (QA)"
    ],
    questions: CAT_68_QUESTIONS
  },

  // 6. FAANG / TECH LEAD PRACTICE ASSESSMENT (40 Questions, 90 mins, 160 Points)
  {
    _id: "test_cbt_swe",
    id: "test_cbt_swe",
    title: "FAANG / Tech Lead Custom Practice Assessment",
    examId: "exam_swe_faang",
    category: "software_engineering",
    streamBadge: "FAANG SWE",
    durationMinutes: 90,
    totalQuestions: SWE_FAANG_40_QUESTIONS.length,
    totalMarks: 160,
    patternId: "pattern_swe_faang",
    instructions: "PrepAI Custom Practice Assessment: 40 Questions benchmarked for Staff / Lead Software Engineers (Coding: 2 problems [60m target], CS Fundamentals: 15 Qs [15m], SQL / DBMS: 8 Qs [5m], OOPs / OS / CN: 10 Qs [5m], Aptitude: 5 Qs [5m]). Total: 160 Practice Points. Clearly labeled as PrepAI custom assessment, not an official company examination.",
    sections: [
      "Hands-on Coding & Algorithms",
      "CS Fundamentals & Data Structures",
      "SQL & Database Architecture",
      "OOPs, Operating Systems & Networks",
      "Quantitative & Analytical Aptitude"
    ],
    questions: SWE_FAANG_40_QUESTIONS
  },

  // 7. SSC CGL TIER-I 2026 (100 Questions, 60 mins, 200 marks)
  {
    _id: "test_cbt_ssc",
    id: "test_cbt_ssc",
    title: "SSC CGL Tier-I 2026 Official Simulation (100 Questions)",
    examId: "exam_ssc_cgl",
    category: "government",
    streamBadge: "SSC CGL",
    durationMinutes: 60,
    totalQuestions: SSC_CGL_100_QUESTIONS.length,
    totalMarks: 200,
    patternId: "pattern_ssc_cgl",
    instructions: "Official SSC CGL Tier-1 Pattern: Exactly 100 Questions (General Intelligence & Reasoning: 25 Qs / 50M, General Awareness: 25 Qs / 50M, Quantitative Aptitude: 25 Qs / 50M, English Comprehension: 25 Qs / 50M). Marking scheme: +2 for correct, -0.50 negative penalty. Total duration: 60 minutes (15 mins target per section).",
    sections: [
      "General Intelligence & Reasoning",
      "General Awareness",
      "Quantitative Aptitude",
      "English Comprehension"
    ],
    questions: SSC_CGL_100_QUESTIONS
  },

  // 8A. IELTS ACADEMIC 2026 (Separate Dropdown, Band 0-9)
  {
    _id: "test_cbt_ielts_academic",
    id: "test_cbt_ielts_academic",
    title: "IELTS Academic Comprehensive Simulation (Band 0–9)",
    examId: "exam_ielts_academic",
    category: "study_abroad",
    streamBadge: "IELTS Academic",
    durationMinutes: 150,
    totalQuestions: IELTS_ACADEMIC_QUESTIONS.length,
    totalMarks: 9,
    patternId: "pattern_ielts_academic",
    instructions: "Official IELTS Academic Standardized Test: 85 Items covering Listening (40 Qs, 30 mins), Reading (40 Qs, 60 mins), Writing (Task 1 & Task 2, 60 mins), and Speaking (3 Parts, 11-14 mins). Scores are calculated and displayed on the official IELTS 9-Band Scale with CEFR mapping, not raw marks out of 160.",
    sections: [
      "Listening Section (40 Qs)",
      "Reading Section (40 Qs)",
      "Writing Task 1",
      "Writing Task 2",
      "Speaking Section (3 Parts)"
    ],
    questions: IELTS_ACADEMIC_QUESTIONS
  },

  // 8B. IELTS GENERAL TRAINING 2026 (Separate Dropdown, Band 0-9)
  {
    _id: "test_cbt_ielts_general",
    id: "test_cbt_ielts_general",
    title: "IELTS General Training Simulation (Band 0–9)",
    examId: "exam_ielts_general",
    category: "study_abroad",
    streamBadge: "IELTS General",
    durationMinutes: 150,
    totalQuestions: IELTS_GENERAL_QUESTIONS.length,
    totalMarks: 9,
    patternId: "pattern_ielts_general",
    instructions: "Official IELTS General Training Standardized Test: 85 Items for Immigration & Work Visas (Listening: 40 Qs, General Workplace Reading: 40 Qs, Letter & Essay Writing: 2 Tasks, Speaking: 3 Parts). Evaluated strictly on the official 9-Band scale.",
    sections: [
      "Listening Section (40 Qs)",
      "Reading Section (40 Qs)",
      "Writing Task 1",
      "Writing Task 2",
      "Speaking Section (3 Parts)"
    ],
    questions: IELTS_GENERAL_QUESTIONS
  },

  // 8C. Alias for backward compatibility
  {
    _id: "test_cbt_ielts",
    id: "test_cbt_ielts",
    title: "IELTS Academic Standard (Band 0–9)",
    examId: "exam_ielts_academic",
    category: "study_abroad",
    streamBadge: "IELTS Academic",
    durationMinutes: 150,
    totalQuestions: IELTS_ACADEMIC_QUESTIONS.length,
    totalMarks: 9,
    patternId: "pattern_ielts_academic",
    instructions: "Official IELTS Academic Simulation (Band 0-9).",
    sections: [
      "Listening Section (40 Qs)",
      "Reading Section (40 Qs)",
      "Writing Task 1",
      "Writing Task 2",
      "Speaking Section (3 Parts)"
    ],
    questions: IELTS_ACADEMIC_QUESTIONS
  },

  // 9. GRE GENERAL TEST 2026 (Separate Dropdown, Scaled 130-170)
  {
    _id: "test_cbt_gre",
    id: "test_cbt_gre",
    title: "GRE General Test Standardized Simulation (Scaled 130–170)",
    examId: "exam_gre_general",
    category: "study_abroad",
    streamBadge: "GRE General",
    durationMinutes: 118,
    totalQuestions: GRE_GENERAL_QUESTIONS.length,
    totalMarks: 340,
    patternId: "pattern_gre_general",
    instructions: "Standardized Computer-Delivered GRE General Test: 55 Items (Analytical Writing: 1 essay [30m], Verbal Section 1: 12 Qs [18m], Verbal Section 2: 15 Qs [23m], Quant Section 1: 12 Qs [21m], Quant Section 2: 15 Qs [26m]). Evaluated on official scaled score ranges: Verbal 130-170, Quantitative 130-170, and Analytical Writing 0.0-6.0.",
    sections: [
      "Analytical Writing (AWA)",
      "Verbal Reasoning Section 1",
      "Verbal Reasoning Section 2",
      "Quantitative Reasoning Section 1",
      "Quantitative Reasoning Section 2"
    ],
    questions: GRE_GENERAL_QUESTIONS
  }
];

module.exports = {
  DEFAULT_EXAMS,
  DEFAULT_TESTS
};
`;

fs.writeFileSync('backend/data/defaultMockTests.js', code, 'utf8');
console.log('Successfully wrote backend/data/defaultMockTests.js!');
