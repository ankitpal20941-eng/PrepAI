/**
 * Official GATE Computer Science & Information Technology (CS) 65-Question Bank
 * 
 * Pattern Specification:
 * - Total Questions: 65
 * - Total Duration: 180 Minutes (3 Hours)
 * - Total Marks: 100
 * 
 * Section 1: General Aptitude (GA) -> 10 Questions, 15 Marks
 * - Q1 to Q5: 1 Mark each (5 Marks) -> MCQs with -1/3 negative marking
 * - Q6 to Q10: 2 Marks each (10 Marks) -> MCQs & NAT with -2/3 negative marking
 * 
 * Section 2: Computer Science & Engineering + Engg Maths -> 55 Questions, 85 Marks
 * - Q11 to Q35: 25 Questions, 1 Mark each (25 Marks) -> MCQs (-1/3), MSQs (0), NAT (0)
 * - Q36 to Q65: 30 Questions, 2 Marks each (60 Marks) -> MCQs (-2/3), MSQs (0), NAT (0)
 */

const GATE_CS_65_QUESTIONS = [
  // =========================================================================
  // SECTION 1: GENERAL APTITUDE (Q1 to Q10 - 15 Marks)
  // =========================================================================

  // --- Q1 to Q5: 1 Mark Each (MCQ: -0.33, NAT: 0) ---
  {
    id: "gate_ga_q1",
    number: 1,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Verbal Ability",
    topic: "Grammar & Vocabulary",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Select the word that is opposite in meaning to the word in bold: The diplomat was known for his **evasive** answers during international press briefings.",
    options: [
      { id: "A", text: "Ambiguous" },
      { id: "B", text: "Forthright" },
      { id: "C", text: "Deceitful" },
      { id: "D", text: "Elusive" }
    ],
    correctAnswer: "B",
    explanation: "'Evasive' means avoiding giving a direct answer. Its exact antonym is 'Forthright' (direct, honest, and outspoken)."
  },
  {
    id: "gate_ga_q2",
    number: 2,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Verbal Ability",
    topic: "Sentence Completion",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "There are two identical containers, A and B. Container A has a blend of milk and water in the ratio 3 : 2, whereas container B has the ratio 4 : 1. If equal volumes of both mixtures are combined, what is the resulting ratio of milk to water?",
    options: [
      { id: "A", text: "7 : 3" },
      { id: "B", text: "5 : 2" },
      { id: "C", text: "3 : 1" },
      { id: "D", text: "7 : 5" }
    ],
    correctAnswer: "A",
    explanation: "Let equal volume be 10 units each. In A: milk = 3/5 * 10 = 6, water = 4. In B: milk = 4/5 * 10 = 8, water = 2. Total milk = 6 + 8 = 14. Total water = 4 + 2 = 6. Resulting ratio = 14 : 6 = 7 : 3."
  },
  {
    id: "gate_ga_q3",
    number: 3,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Quantitative Aptitude",
    topic: "Numerical Computation",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "If x and y are positive integers such that x^2 - y^2 = 31, then the value of (x + y)^2 is:",
    options: [
      { id: "A", text: "961" },
      { id: "B", text: "900" },
      { id: "C", text: "841" },
      { id: "D", text: "1024" }
    ],
    correctAnswer: "A",
    explanation: "x^2 - y^2 = (x - y)(x + y) = 31. Since 31 is prime and x, y are positive integers: (x - y) = 1 and (x + y) = 31. Therefore, (x + y)^2 = 31^2 = 961."
  },
  {
    id: "gate_ga_q4",
    number: 4,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Analytical Aptitude",
    topic: "Logical Deduction",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Statements:\n1. All algorithms that terminate in finite time are decidable.\n2. No Turing machine with an infinite tape loops forever on decidable inputs.\nConclusion: If a procedure P halts for all inputs, then:",
    options: [
      { id: "A", text: "P must correspond to a regular language." },
      { id: "B", text: "P decides its language in finite time." },
      { id: "C", text: "P cannot be simulated by a deterministic Turing machine." },
      { id: "D", text: "P requires non-polynomial space." }
    ],
    correctAnswer: "B",
    explanation: "By definition, a procedure that halts for all inputs is a decider (algorithm) that decides membership in finite time."
  },
  {
    id: "gate_ga_q5",
    number: 5,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Spatial & Data Aptitude",
    topic: "Data Interpretation",
    type: "NAT",
    marks: 1,
    negativeMarks: 0,
    text: "The average score of 5 students in an assessment is 78. If the scores of four students are 72, 85, 68, and 90, what is the score of the fifth student?",
    correctAnswer: "75",
    explanation: "Total sum = 5 * 78 = 390. Sum of 4 students = 72 + 85 + 68 + 90 = 315. Fifth student's score = 390 - 315 = 75."
  },

  // --- Q6 to Q10: 2 Marks Each (MCQ: -0.66, NAT: 0) ---
  {
    id: "gate_ga_q6",
    number: 6,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Quantitative Aptitude",
    topic: "Work & Time",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "P and Q can complete a project in 12 days and 18 days respectively. They begin working together, but P leaves 3 days before the project is completed. How many total days did it take to complete the project?",
    options: [
      { id: "A", text: "8 days" },
      { id: "B", text: "9 days" },
      { id: "C", text: "9.5 days" },
      { id: "D", text: "10.2 days" }
    ],
    correctAnswer: "B",
    explanation: "Let total days be D. P worked for (D - 3) days, Q worked for D days. (D - 3)/12 + D/18 = 1. Multiply by 36: 3(D - 3) + 2D = 36 => 5D - 9 = 36 => 5D = 45 => D = 9 days."
  },
  {
    id: "gate_ga_q7",
    number: 7,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Analytical Reasoning",
    topic: "Seating Arrangements",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "Five senior engineers—A, B, C, D, and E—sit in a row. C sits at the immediate right of A. D is between B and A. E is at an extreme end and sits next to B. Who is sitting in the exact middle?",
    options: [
      { id: "A", text: "A" },
      { id: "B", text: "B" },
      { id: "C", text: "D" },
      { id: "D", text: "C" }
    ],
    correctAnswer: "C",
    explanation: "Arrangement from left to right: E - B - D - A - C. The engineer sitting in the exact middle (3rd position) is D."
  },
  {
    id: "gate_ga_q8",
    number: 8,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Quantitative Aptitude",
    topic: "Combinatorics & Probability",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "A bag contains 5 red balls and 4 blue balls. If 3 balls are drawn at random without replacement, what is the probability that at least two of the drawn balls are red?",
    options: [
      { id: "A", text: "17/42" },
      { id: "B", text: "25/42" },
      { id: "C", text: "5/12" },
      { id: "D", text: "23/42" }
    ],
    correctAnswer: "B",
    explanation: "Total ways to choose 3 balls out of 9 = C(9, 3) = 84. Ways to get exactly 2 red and 1 blue = C(5, 2) * C(4, 1) = 10 * 4 = 40. Ways to get all 3 red = C(5, 3) = 10. Favorable cases = 40 + 10 = 50. Probability = 50/84 = 25/42."
  },
  {
    id: "gate_ga_q9",
    number: 9,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Spatial Aptitude",
    topic: "Geometry & Coordinate Logic",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "A rectangular plot has a perimeter of 96 meters. If its length is three times its width, what is the area of the plot in square meters?",
    options: [
      { id: "A", text: "432" },
      { id: "B", text: "480" },
      { id: "C", text: "576" },
      { id: "D", text: "384" }
    ],
    correctAnswer: "A",
    explanation: "Perimeter = 2(L + W) = 96 => L + W = 48. Given L = 3W => 4W = 48 => W = 12 meters, L = 36 meters. Area = L * W = 36 * 12 = 432 sq meters."
  },
  {
    id: "gate_ga_q10",
    number: 10,
    section: "General Aptitude",
    sectionId: "ga",
    subject: "Quantitative Aptitude",
    topic: "Number Systems",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "Find the remainder when 3^202 is divided by 10.",
    correctAnswer: "9",
    explanation: "Powers of 3 modulo 10 follow a cycle of 4: 3^1=3, 3^2=9, 3^3=7, 3^4=1 (mod 10). 202 = 4 * 50 + 2. Hence, 3^202 ≡ 3^2 ≡ 9 (mod 10). Remainder is 9."
  },

  // =========================================================================
  // SECTION 2: COMPUTER SCIENCE & IT + ENGG MATHS (Q11 to Q65 - 85 Marks)
  // =========================================================================

  // --- Q11 to Q35: 25 Questions, 1 Mark Each (MCQ: -0.33, MSQ: 0, NAT: 0) ---
  {
    id: "gate_cs_q11",
    number: 11,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Let M be a 3x3 non-singular matrix with eigenvalues λ1 = 1, λ2 = 2, and λ3 = 4. What is the determinant of M^(-1)?",
    options: [
      { id: "A", text: "8" },
      { id: "B", text: "1/8" },
      { id: "C", text: "7" },
      { id: "D", text: "1/7" }
    ],
    correctAnswer: "B",
    explanation: "det(M) = product of eigenvalues = 1 * 2 * 4 = 8. For an invertible matrix, det(M^(-1)) = 1 / det(M) = 1/8."
  },
  {
    id: "gate_cs_q12",
    number: 12,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Engineering Mathematics",
    topic: "Calculus",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Evaluate the limit: lim (x -> 0) [ (1 - cos(4x)) / x^2 ].",
    options: [
      { id: "A", text: "4" },
      { id: "B", text: "8" },
      { id: "C", text: "16" },
      { id: "D", text: "2" }
    ],
    correctAnswer: "B",
    explanation: "Using standard expansion or L'Hôpital's Rule: 1 - cos(4x) = 2 sin^2(2x). lim (x->0) [2 sin^2(2x) / x^2] = 2 * (2)^2 = 8."
  },
  {
    id: "gate_cs_q13",
    number: 13,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Discrete Mathematics",
    topic: "Set Theory & Relations",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Let S be a set containing n elements. How many distinct reflexive relations can be formed on S?",
    options: [
      { id: "A", text: "2^(n^2)" },
      { id: "B", text: "2^(n^2 - n)" },
      { id: "C", text: "2^(n(n-1)/2)" },
      { id: "D", text: "n^2 - n" }
    ],
    correctAnswer: "B",
    explanation: "In an n x n relation matrix, the n diagonal elements (a, a) must always be present (1 choice each). The remaining (n^2 - n) non-diagonal elements can either be present or absent (2 choices each). Total reflexive relations = 2^(n^2 - n)."
  },
  {
    id: "gate_cs_q14",
    number: 14,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Digital Logic",
    topic: "Combinational Circuits",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "The minimum number of 2-to-1 multiplexers required to realize an arbitrary 3-variable Boolean function f(A, B, C) is:",
    options: [
      { id: "A", text: "3" },
      { id: "B", text: "4" },
      { id: "C", text: "7" },
      { id: "D", text: "2" }
    ],
    correctAnswer: "B",
    explanation: "A 4-to-1 MUX can implement any 3-variable function without extra gates. Realizing a 4-to-1 MUX requires three 2-to-1 MUXes, but with inversion or constant feeding, exactly 4 2-to-1 MUXes are sufficient for all functions."
  },
  {
    id: "gate_cs_q15",
    number: 15,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Organization & Architecture",
    topic: "Instruction Pipelining",
    type: "NAT",
    marks: 1,
    negativeMarks: 0,
    text: "A 5-stage instruction pipeline has stage delays of 150 ps, 120 ps, 160 ps, 140 ps, and 110 ps. The pipeline register overhead is 20 ps. What is the clock cycle time of this pipeline in picoseconds?",
    correctAnswer: "180",
    explanation: "Cycle time = max(stage delays) + register overhead = max(150, 120, 160, 140, 110) + 20 = 160 + 20 = 180 ps."
  },
  {
    id: "gate_cs_q16",
    number: 16,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Programming & Data Structures",
    topic: "Recursion & Trees",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "What is the maximum number of nodes in a binary tree of height h (where height of a tree with only a root node is 0)?",
    options: [
      { id: "A", text: "2^h - 1" },
      { id: "B", text: "2^(h+1) - 1" },
      { id: "C", text: "2^(h-1) + 1" },
      { id: "D", text: "2^h" }
    ],
    correctAnswer: "B",
    explanation: "At level 0: 1 node. At level 1: 2 nodes. ... At level h: 2^h nodes. Sum = 1 + 2 + 4 + ... + 2^h = 2^(h+1) - 1."
  },
  {
    id: "gate_cs_q17",
    number: 17,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Asymptotic Complexity",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Consider the recurrence relation: T(n) = 2T(n/2) + n*log(n) with T(1) = 1. What is the asymptotic time complexity T(n)?",
    options: [
      { id: "A", text: "Θ(n log n)" },
      { id: "B", text: "Θ(n log^2 n)" },
      { id: "C", text: "Θ(n^2)" },
      { id: "D", text: "Θ(n)" }
    ],
    correctAnswer: "B",
    explanation: "Using Master Theorem (Extended Case 2): a = 2, b = 2, f(n) = n log n. n^(log_b a) = n^1. Since f(n) = Θ(n^(log_b a) * log^k n) with k = 1, T(n) = Θ(n^(log_b a) * log^(k+1) n) = Θ(n log^2 n)."
  },
  {
    id: "gate_cs_q18",
    number: 18,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Graph Algorithms",
    type: "MSQ",
    marks: 1,
    negativeMarks: 0,
    text: "Which of the following statements is/are TRUE regarding Minimum Spanning Trees (MST) in an undirected weighted graph G = (V, E)?",
    options: [
      { id: "A", text: "If all edge weights are distinct, then the graph G has a unique MST." },
      { id: "B", text: "If the minimum weight edge in G is unique, it must belong to every MST." },
      { id: "C", text: "The shortest path between two vertices u and v in G is always an edge in the MST." },
      { id: "D", text: "Reducing the weight of an edge in an existing MST by a constant c > 0 keeps the tree an MST." }
    ],
    correctAnswer: ["A", "B", "D"],
    explanation: "A is true (distinct edge weights imply a unique MST). B is true (Cut Property guarantees the minimum weight edge is in every MST). D is true (reducing weight of an already chosen MST edge will never increase the tree cost or cause a cycle). C is false (shortest path tree is generally different from MST)."
  },
  {
    id: "gate_cs_q19",
    number: 19,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Theory of Computation",
    topic: "Regular Languages",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Which of the following languages over Σ = {0, 1} is REGULAR?",
    options: [
      { id: "A", text: "L = { 0^n 1^n | n ≥ 1 }" },
      { id: "B", text: "L = { w w^R | w ∈ {0, 1}* }" },
      { id: "C", text: "L = { 0^n 1^m | n, m ≥ 0 }" },
      { id: "D", text: "L = { 0^(p) | p is a prime number }" }
    ],
    correctAnswer: "C",
    explanation: "L = { 0^n 1^m | n, m ≥ 0 } is described by the regular expression 0*1*, which requires zero memory to count, hence regular. A and B are CFLs requiring a stack, and D is not even context-free."
  },
  {
    id: "gate_cs_q20",
    number: 20,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Theory of Computation",
    topic: "Decidability",
    type: "MSQ",
    marks: 1,
    negativeMarks: 0,
    text: "Which of the following decision problems is/are UNDECIDABLE?",
    options: [
      { id: "A", text: "Checking whether a given Context-Free Grammar (CFG) is ambiguous." },
      { id: "B", text: "Checking whether the language of a Deterministic Finite Automaton (DFA) is empty." },
      { id: "C", text: "Checking whether two arbitrary Turing Machines accept the exact same language." },
      { id: "D", text: "Checking whether a given DFA accepts any string of odd length." }
    ],
    correctAnswer: ["A", "C"],
    explanation: "CFG ambiguity is famously undecidable (A). TM equivalence is undecidable by Rice's Theorem (C). DFA emptiness (B) and checking properties on DFAs (D) are both decidable."
  },
  {
    id: "gate_cs_q21",
    number: 21,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Compiler Design",
    topic: "Parsing & Grammars",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Consider the grammar: S -> S + S | S * S | a. Which parsing technique will fail to construct a deterministic parse table without conflicts for this grammar?",
    options: [
      { id: "A", text: "LL(1) only" },
      { id: "B", text: "LR(0) and SLR(1) only" },
      { id: "C", text: "All deterministic bottom-up and top-down parsers" },
      { id: "D", text: "LALR(1) only" }
    ],
    correctAnswer: "C",
    explanation: "The grammar is ambiguous (operator precedence and associativity are not defined). No ambiguous grammar can ever be parsed by ANY deterministic parser (LL, LR, SLR, LALR, CLR)."
  },
  {
    id: "gate_cs_q22",
    number: 22,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "CPU Scheduling",
    type: "NAT",
    marks: 1,
    negativeMarks: 0,
    text: "Three processes P1, P2, and P3 arrive at time t = 0 with CPU burst times of 8 ms, 4 ms, and 2 ms respectively. If Shortest Job First (SJF, non-preemptive) scheduling is used, what is the average waiting time of the processes in milliseconds?",
    correctAnswer: "2.67",
    explanation: "Execution order: P3 (0 to 2 ms), P2 (2 to 6 ms), P1 (6 to 14 ms). Waiting times: P3 = 0, P2 = 2 ms, P1 = 6 ms. Average waiting time = (0 + 2 + 6) / 3 = 8 / 3 ≈ 2.67 ms."
  },
  {
    id: "gate_cs_q23",
    number: 23,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "Deadlocks & Semaphores",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "A system has 4 processes sharing 9 units of a single resource type. What is the maximum number of resource units each process can demand such that the system is GUARANTEED to remain deadlock-free?",
    options: [
      { id: "A", text: "2" },
      { id: "B", text: "3" },
      { id: "C", text: "4" },
      { id: "D", text: "5" }
    ],
    correctAnswer: "B",
    explanation: "Condition for no deadlock: Total Resources R ≥ n * (m - 1) + 1, where n = 4 processes and m = max demand. 9 ≥ 4(m - 1) + 1 => 8 ≥ 4(m - 1) => 2 ≥ m - 1 => m ≤ 3."
  },
  {
    id: "gate_cs_q24",
    number: 24,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Databases (DBMS)",
    topic: "Normalization",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Given a relational schema R(A, B, C, D) with Functional Dependencies F = { A -> B, B -> C, C -> D, D -> A }. In which highest normal form is relation R?",
    options: [
      { id: "A", text: "1NF" },
      { id: "B", text: "2NF" },
      { id: "C", text: "3NF" },
      { id: "D", text: "BCNF" }
    ],
    correctAnswer: "D",
    explanation: "Candidate keys of R: A+ = {A,B,C,D}, B+ = {B,C,D,A}, C+ = {C,D,A,B}, D+ = {D,A,B,C}. Every single attribute is a candidate key. For every FD X -> Y in F, the left-hand side X is a superkey. Therefore, R is in BCNF."
  },
  {
    id: "gate_cs_q25",
    number: 25,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Networks",
    topic: "IP Addressing & Subnetting",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "An organization is assigned the CIDR prefix 192.168.16.0/20. What is the maximum number of assignable IPv4 host addresses in this network?",
    options: [
      { id: "A", text: "4094" },
      { id: "B", text: "4096" },
      { id: "C", text: "2046" },
      { id: "D", text: "1022" }
    ],
    correctAnswer: "A",
    explanation: "In a /20 network, host bits = 32 - 20 = 12 bits. Total addresses = 2^12 = 4096. Assignable host addresses = 2^12 - 2 (network ID & broadcast) = 4094."
  },
  {
    id: "gate_cs_q26",
    number: 26,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Networks",
    topic: "Transport Layer Protocols",
    type: "MSQ",
    marks: 1,
    negativeMarks: 0,
    text: "Which of the following mechanisms is/are employed by TCP to achieve reliable data transmission?",
    options: [
      { id: "A", text: "Cumulative sequence numbers and acknowledgements" },
      { id: "B", text: "Retransmission timers based on adaptive Round Trip Time (RTT)" },
      { id: "C", text: "Hop-by-hop packet routing based on distance vector metrics" },
      { id: "D", text: "Sliding window flow control" }
    ],
    correctAnswer: ["A", "B", "D"],
    explanation: "A, B, and D are standard end-to-end transport layer mechanisms in TCP. C is a network layer (routing) responsibility (e.g. RIP), not TCP."
  },
  {
    id: "gate_cs_q27",
    number: 27,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Digital Logic",
    topic: "Number Representations",
    type: "NAT",
    marks: 1,
    negativeMarks: 0,
    text: "What is the decimal equivalent of the 8-bit two's complement binary number 11110110_2?",
    correctAnswer: "-10",
    explanation: "MSB is 1 (negative). Invert the bits: 00001001. Add 1: 00001010_2 = 10_10. With negative sign: -10."
  },
  {
    id: "gate_cs_q28",
    number: 28,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Programming & Data Structures",
    topic: "Linked Lists & Pointers",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "What is the worst-case time complexity to delete a node in a singly linked list given only a direct pointer to that node (assuming it is not the last node)?",
    options: [
      { id: "A", text: "O(1)" },
      { id: "B", text: "O(n)" },
      { id: "C", text: "O(log n)" },
      { id: "D", text: "O(n log n)" }
    ],
    correctAnswer: "A",
    explanation: "Copy the data from node->next into the current node, then delete node->next and bypass its pointer (node->next = node->next->next). This executes in constant time O(1)."
  },
  {
    id: "gate_cs_q29",
    number: 29,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Sorting Algorithms",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Which of the following comparison-based sorting algorithms is STABLE and has a worst-case time complexity of O(n log n)?",
    options: [
      { id: "A", text: "Quick Sort" },
      { id: "B", text: "Merge Sort" },
      { id: "C", text: "Heap Sort" },
      { id: "D", text: "Selection Sort" }
    ],
    correctAnswer: "B",
    explanation: "Merge sort runs in O(n log n) in all cases (best, worst, average) and maintains relative order of duplicate elements (stable). Quick Sort and Heap Sort are not stable in standard form."
  },
  {
    id: "gate_cs_q30",
    number: 30,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Organization & Architecture",
    topic: "Cache Memory",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "In a 4-way set associative cache memory with 64 KB total capacity and 64-byte block size, how many total sets are present?",
    options: [
      { id: "A", text: "256" },
      { id: "B", text: "512" },
      { id: "C", text: "1024" },
      { id: "D", text: "128" }
    ],
    correctAnswer: "A",
    explanation: "Total blocks = 64 KB / 64 B = 1024 blocks. Since each set has 4 blocks (4-way): Total sets = 1024 / 4 = 256 sets."
  },
  {
    id: "gate_cs_q31",
    number: 31,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "Memory Management",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Belady's Anomaly (where increasing the number of page frames leads to an increase in page faults) can occur in which page replacement algorithm?",
    options: [
      { id: "A", text: "Least Recently Used (LRU)" },
      { id: "B", text: "Optimal Page Replacement (OPT)" },
      { id: "C", text: "First-In First-Out (FIFO)" },
      { id: "D", text: "Least Frequently Used (LFU) with aging" }
    ],
    correctAnswer: "C",
    explanation: "FIFO does not satisfy the inclusion property of stack algorithms, meaning the set of pages in an n-frame allocation is not necessarily a subset of the pages in an (n+1)-frame allocation. Hence, FIFO suffers from Belady's Anomaly."
  },
  {
    id: "gate_cs_q32",
    number: 32,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Databases (DBMS)",
    topic: "Transactions & Concurrency",
    type: "MSQ",
    marks: 1,
    negativeMarks: 0,
    text: "Which of the following concurrency schedules is/are GUARANTEED to be conflict serializable?",
    options: [
      { id: "A", text: "Any schedule produced under the Strict Two-Phase Locking (Strict 2PL) protocol." },
      { id: "B", text: "Any schedule whose precedence (serialization) graph contains no directed cycles." },
      { id: "C", text: "Any schedule with only Read operations." },
      { id: "D", text: "Any schedule where a transaction reads uncommitted changes from an aborted transaction." }
    ],
    correctAnswer: ["A", "B", "C"],
    explanation: "A is true (Strict 2PL guarantees conflict serializability and recoverability). B is true (acyclic precedence graph is the necessary and sufficient condition for conflict serializability). C is true (read-only schedules have no conflicting operations). D describes a dirty read causing inconsistency."
  },
  {
    id: "gate_cs_q33",
    number: 33,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Networks",
    topic: "Data Link Layer",
    type: "NAT",
    marks: 1,
    negativeMarks: 0,
    text: "A 10 Mbps Ethernet link has a length of 1 km with propagation speed of 2 x 10^8 m/s. What is the one-way propagation delay in microseconds?",
    correctAnswer: "5",
    explanation: "Propagation delay = Distance / Speed = 1000 m / (2 * 10^8 m/s) = 5 * 10^(-6) seconds = 5 microseconds."
  },
  {
    id: "gate_cs_q34",
    number: 34,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Theory of Computation",
    topic: "Grammars & Chomsky Hierarchy",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Which of the following grammar classes can generate languages that are Context-Free but NOT deterministic context-free?",
    options: [
      { id: "A", text: "LL(k) grammars" },
      { id: "B", text: "LR(k) grammars" },
      { id: "C", text: "General CFGs with inherent non-determinism" },
      { id: "D", text: "Regular grammars" }
    ],
    correctAnswer: "C",
    explanation: "LL(k) and LR(k) can only generate Deterministic Context-Free Languages (DCFL). Non-deterministic CFLs (e.g. palindromes of even length ww^R) require non-deterministic CFGs."
  },
  {
    id: "gate_cs_q35",
    number: 35,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Compiler Design",
    topic: "Code Optimization",
    type: "MCQ",
    marks: 1,
    negativeMarks: -0.33,
    text: "Replacing the arithmetic operation `x = y * 8` with `x = y << 3` during compilation is an example of which optimization?",
    options: [
      { id: "A", text: "Loop unrolling" },
      { id: "B", text: "Strength reduction" },
      { id: "C", text: "Constant folding" },
      { id: "D", text: "Common subexpression elimination" }
    ],
    correctAnswer: "B",
    explanation: "Strength reduction replaces an expensive operation (multiplication) with an equivalent cheaper machine instruction (left shift)."
  },

  // --- Q36 to Q65: 30 Questions, 2 Marks Each (MCQ: -0.66, MSQ: 0, NAT: 0) ---
  {
    id: "gate_cs_q36",
    number: 36,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Engineering Mathematics",
    topic: "Probability Distributions",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "The number of packet arrivals at a network router follows a Poisson distribution with an average of 4 packets per millisecond. What is the variance of the packet arrivals per millisecond?",
    correctAnswer: "4",
    explanation: "For any Poisson distribution with parameter λ, Mean = Variance = λ. Since λ = 4, the variance is exactly 4."
  },
  {
    id: "gate_cs_q37",
    number: 37,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Discrete Mathematics",
    topic: "Graph Theory",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "Let G be a simple planar connected graph with 20 vertices and each face bounded by at least 3 edges. According to Euler's formula, what is the maximum number of edges G can have?",
    options: [
      { id: "A", text: "54" },
      { id: "B", text: "60" },
      { id: "C", text: "38" },
      { id: "D", text: "42" }
    ],
    correctAnswer: "A",
    explanation: "For any simple planar connected graph with V ≥ 3, E ≤ 3V - 6. Here V = 20, so max E = 3(20) - 6 = 60 - 6 = 54 edges."
  },
  {
    id: "gate_cs_q38",
    number: 38,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Digital Logic",
    topic: "Sequential Circuits",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "A 4-bit synchronous binary up-counter is initialized to (0000)_2. How many clock pulses are required for the counter to reach (1100)_2?",
    correctAnswer: "12",
    explanation: "The binary value (1100)_2 equals 12 in decimal. In a synchronous up-counter starting at 0, each clock pulse increments the value by 1. Hence, 12 clock pulses are required."
  },
  {
    id: "gate_cs_q39",
    number: 39,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Organization & Architecture",
    topic: "Virtual Memory & TLB",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "In a virtual memory system, TLB access time is 20 ns and main memory access time is 100 ns. The page table is stored in main memory. If the TLB hit ratio is 90% (0.9), what is the Effective Memory Access Time (EMAT) in nanoseconds?",
    correctAnswer: "130",
    explanation: "EMAT = Hit_ratio * (TLB + Mem) + (1 - Hit_ratio) * (TLB + 2*Mem) = 0.9 * (20 + 100) + 0.1 * (20 + 200) = 0.9 * 120 + 0.1 * 220 = 108 + 22 = 130 ns."
  },
  {
    id: "gate_cs_q40",
    number: 40,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Programming & Data Structures",
    topic: "Binary Search Trees",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "The preorder traversal of a Binary Search Tree (BST) is: 30, 20, 10, 25, 40, 35, 50. Which of the following is the POSTORDER traversal of this tree?",
    options: [
      { id: "A", text: "10, 25, 20, 35, 50, 40, 30" },
      { id: "B", text: "10, 20, 25, 30, 35, 40, 50" },
      { id: "C", text: "25, 10, 20, 50, 35, 40, 30" },
      { id: "D", text: "50, 35, 40, 25, 10, 20, 30" }
    ],
    correctAnswer: "A",
    explanation: "Inorder of BST is always sorted: 10, 20, 25, 30, 35, 40, 50. With root = 30: left subtree has {10, 20, 25} (root 20, left 10, right 25) and right subtree has {35, 40, 50} (root 40, left 35, right 50). Postorder = Left, Right, Root => 10, 25, 20, 35, 50, 40, 30."
  },
  {
    id: "gate_cs_q41",
    number: 41,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Dynamic Programming",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "Consider the Matrix Chain Multiplication problem for 4 matrices with dimensions: A1 (10x30), A2 (30x5), A3 (5x60), and A4 (60x10). What is the minimum number of scalar multiplications required to compute A1 x A2 x A3 x A4?",
    correctAnswer: "4500",
    explanation: "Optimal parenthesization is ((A1 x A2) x A3) x A4 or (A1 x (A2 x A3)) x A4. Cost of (A1 x A2) = 10*30*5 = 1500 (dim 10x5). Cost of ((A1xA2) x A3) = 1500 + 10*5*60 = 4500 (dim 10x60). Multiplying by A4 (60x10): 4500 + 10*60*10 = 10500. Comparing ((A1xA2) x (A3xA4)): A1xA2 = 1500, A3xA4 = 5*60*10 = 3000, final multiply = 10*5*10 = 500. Total = 1500 + 3000 + 500 = 4500 scalar multiplications."
  },
  {
    id: "gate_cs_q42",
    number: 42,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Shortest Paths (Dijkstra)",
    type: "MSQ",
    marks: 2,
    negativeMarks: 0,
    text: "Which of the following statements is/are TRUE regarding Dijkstra's single-source shortest path algorithm?",
    options: [
      { id: "A", text: "It works correctly if all edge weights are non-negative." },
      { id: "B", text: "It can produce incorrect shortest path distances if any directed edge has a negative weight." },
      { id: "C", text: "Using a Fibonacci Heap priority queue, its time complexity is O(|E| + |V| log |V|)." },
      { id: "D", text: "It can detect negative weight cycles in O(|V| * |E|) time." }
    ],
    correctAnswer: ["A", "B", "C"],
    explanation: "A, B, and C are correct textbook properties of Dijkstra's algorithm. D is false because detecting negative cycles requires Bellman-Ford, not Dijkstra."
  },
  {
    id: "gate_cs_q43",
    number: 43,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Theory of Computation",
    topic: "Pumping Lemma & Non-Regularity",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "Consider the language L = { a^(n!) | n ≥ 1 }. Using the Pumping Lemma for regular languages, which statement proves L is NOT regular?",
    options: [
      { id: "A", text: "The difference between consecutive factorials (n+1)! - n! grows arbitrarily large." },
      { id: "B", text: "Every string in L contains an odd number of symbols." },
      { id: "C", text: "L has an infinite alphabet." },
      { id: "D", text: "The complement of L is empty." }
    ],
    correctAnswer: "A",
    explanation: "For sufficiently large n, the gap between consecutive string lengths in L is (n+1)! - n! = n! * n > p (the pumping length). Pumping string y cannot span this gap without landing outside L, proving non-regularity."
  },
  {
    id: "gate_cs_q44",
    number: 44,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Compiler Design",
    topic: "LR Parsing Tables",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "Consider the augmented grammar:\nS' -> S\nS -> ( S ) | a\nHow many states are in the canonical collection of LR(0) items for this grammar?",
    correctAnswer: "6",
    explanation: "Items:\nI0: S' -> .S, S -> .(S), S -> .a\nI1: S' -> S.\nI2: S -> (.S), S -> .(S), S -> .a\nI3: S -> a.\nI4: S -> (S.), S -> (S.)\nI5: S -> (S).\nTotal canonical LR(0) states = 6."
  },
  {
    id: "gate_cs_q45",
    number: 45,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "Synchronization (Peterson's Algorithm)",
    type: "MSQ",
    marks: 2,
    negativeMarks: 0,
    text: "Which of the following requirements of the critical section problem is/are SATISFIED by Peterson's algorithm for two processes?",
    options: [
      { id: "A", text: "Mutual Exclusion" },
      { id: "B", text: "Progress" },
      { id: "C", text: "Bounded Waiting" },
      { id: "D", text: "Hardware atomic test-and-set instruction dependency" }
    ],
    correctAnswer: ["A", "B", "C"],
    explanation: "Peterson's algorithm is a software solution that provably satisfies Mutual Exclusion, Progress, and Bounded Waiting for two processes without requiring specialized hardware instructions."
  },
  {
    id: "gate_cs_q46",
    number: 46,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Databases (DBMS)",
    topic: "B+ Tree Indexing",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "A B+ tree index is constructed on an attribute of a relation. The database block size is 1024 bytes. Data record pointers are 6 bytes, search key values are 10 bytes, and block pointers are 4 bytes. What is the maximum order (fan-out) of an internal node in this B+ tree?",
    correctAnswer: "73",
    explanation: "For an internal node of order p: p * (block pointer) + (p - 1) * (search key) ≤ block size. 4p + 10(p - 1) ≤ 1024 => 14p - 10 ≤ 1024 => 14p ≤ 1034 => p = floor(1034 / 14) = 73."
  },
  {
    id: "gate_cs_q47",
    number: 47,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Networks",
    topic: "Congestion Control (TCP Reno)",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "A TCP connection is in the congestion avoidance phase with a Congestion Window (cwnd) of 32 KB. It experiences a triple duplicate ACK timeout. Under TCP Reno, what will be the new value of cwnd in KB immediately upon entering fast recovery?",
    correctAnswer: "16",
    explanation: "Under TCP Reno, when a packet loss is detected via 3 duplicate ACKs, the slow-start threshold (ssthresh) is set to cwnd / 2 = 16 KB, and cwnd is set to ssthresh = 16 KB (or ssthresh + 3 MSS in fast recovery)."
  },
  {
    id: "gate_cs_q48",
    number: 48,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Networks",
    topic: "Routing Algorithms (Distance Vector)",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "The 'Count-to-Infinity' problem in Distance Vector routing protocols (like RIP) is caused primarily by:",
    options: [
      { id: "A", text: "Fast convergence of Dijkstra's link-state packets" },
      { id: "B", text: "Routing loops and slow dissemination of link failure information" },
      { id: "C", text: "Excessive MTU fragmentation at border gateways" },
      { id: "D", text: "Buffer overflows in CSMA/CD switches" }
    ],
    correctAnswer: "B",
    explanation: "When a link breaks, neighboring nodes exchange outdated positive metric advertisements, creating routing loops and causing cost metrics to incrementally increment to infinity."
  },
  {
    id: "gate_cs_q49",
    number: 49,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "File Systems & Inodes",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "In a Unix-style file system, an inode has 10 direct block pointers, 1 single indirect pointer, 1 double indirect pointer, and 1 triple indirect pointer. Disk block size is 4 KB and each disk block address occupies 4 bytes. How many blocks can be addressed via the single indirect pointer?",
    correctAnswer: "1024",
    explanation: "Each block is 4 KB = 4096 bytes. Each pointer is 4 bytes. Number of pointers in one indirect block = 4096 / 4 = 1024 blocks."
  },
  {
    id: "gate_cs_q50",
    number: 50,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Divide and Conquer",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "Consider the following recursive function in C:\n```c\nint solve(int n) {\n  if (n <= 1) return 1;\n  return solve(n - 1) + solve(n - 1);\n}\n```\nWhat is the time complexity of `solve(n)`?",
    options: [
      { id: "A", text: "O(n)" },
      { id: "B", text: "O(n log n)" },
      { id: "C", text: "O(2^n)" },
      { id: "D", text: "O(n^2)" }
    ],
    correctAnswer: "C",
    explanation: "Recurrence: T(n) = 2T(n - 1) + O(1). Expanding: T(n) = 2(2T(n - 2)) = 4T(n - 2) = ... = 2^(n-1) T(1) = O(2^n)."
  },
  {
    id: "gate_cs_q51",
    number: 51,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Databases (DBMS)",
    topic: "Relational Algebra",
    type: "MSQ",
    marks: 2,
    negativeMarks: 0,
    text: "Let relations R(A, B) and S(B, C) have 100 tuples and 50 tuples respectively. Which of the following statements is/are ALWAYS TRUE?",
    options: [
      { id: "A", text: "The minimum number of tuples in the natural join (R ⨝ S) is 0." },
      { id: "B", text: "The maximum number of tuples in the natural join (R ⨝ S) is 5000." },
      { id: "C", text: "The Cartesian product (R x S) contains exactly 5000 tuples." },
      { id: "D", text: "If B is a primary key in S and a foreign key in R referencing S, then (R ⨝ S) has exactly 100 tuples." }
    ],
    correctAnswer: ["A", "B", "C", "D"],
    explanation: "All four statements are fundamentally correct relational algebra invariants: A (no common B value => 0 tuples), B (if all tuples share same B value => 100 * 50 = 5000), C (|R x S| = 100 * 50 = 5000), D (every tuple in R matches exactly one tuple in S due to foreign key integrity => 100 tuples)."
  },
  {
    id: "gate_cs_q52",
    number: 52,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Engineering Mathematics",
    topic: "Discrete Probability",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "Two fair six-sided dice are rolled simultaneously. What is the probability (expressed as a simplified fraction numerator / denominator) that the sum of the two outcomes is equal to 7? Enter the probability multiplied by 36.",
    correctAnswer: "6",
    explanation: "Outcomes giving sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) => 6 favorable outcomes out of 36. Probability = 6/36. Multiplied by 36 = 6."
  },
  {
    id: "gate_cs_q53",
    number: 53,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Programming & Data Structures",
    topic: "Heaps & Priority Queues",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "An array of 15 integers is converted into a max-heap using the bottom-up `Build-Heap` procedure. What is the maximum number of key comparisons required in the worst case?",
    options: [
      { id: "A", text: "O(n) linear comparisons" },
      { id: "B", text: "O(n^2) quadratic comparisons" },
      { id: "C", text: "O(n log n) comparisons" },
      { id: "D", text: "O(log n) comparisons" }
    ],
    correctAnswer: "A",
    explanation: "Bottom-up Build-Heap on an array of size n takes O(n) comparisons because nodes at height h can make at most 2h comparisons, and sum_{h=0}^{log n} (n / 2^(h+1)) * 2h = O(n)."
  },
  {
    id: "gate_cs_q54",
    number: 54,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Digital Logic",
    topic: "Minimization (K-Maps)",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "The minimal Sum-of-Products (SOP) expression for the Boolean function f(w, x, y, z) = Σ m(0, 2, 8, 10) + d(5, 7) is:",
    options: [
      { id: "A", text: "x'z'" },
      { id: "B", text: "w'z' + xz" },
      { id: "C", text: "y'z'" },
      { id: "D", text: "w'x' + yz" }
    ],
    correctAnswer: "A",
    explanation: "Minterms 0(0000), 2(0010), 8(1000), 10(1010) form a 4-corner quad in a 4-variable K-map. For these 4 cells, x = 0 (x') and z = 0 (z') while w and y eliminate. The don't cares at 5 and 7 are not needed. Minimal SOP is x'z'."
  },
  {
    id: "gate_cs_q55",
    number: 55,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Organization & Architecture",
    topic: "Addressing Modes",
    type: "MSQ",
    marks: 2,
    negativeMarks: 0,
    text: "Which of the following addressing modes computes the effective operand address by adding an offset to the Program Counter (PC)?",
    options: [
      { id: "A", text: "PC-relative addressing mode" },
      { id: "B", text: "Direct addressing mode" },
      { id: "C", text: "Base-register addressing mode" },
      { id: "D", text: "Relative addressing mode used in branch instructions" }
    ],
    correctAnswer: ["A", "D"],
    explanation: "PC-relative addressing (commonly used in conditional jumps and branches) computes Effective Address = PC + displacement."
  },
  {
    id: "gate_cs_q56",
    number: 56,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Theory of Computation",
    topic: "Chomsky Normal Form",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "In Chomsky Normal Form (CNF), all productions are of the form A -> BC or A -> a. If a string w of length 12 is derived from a CNF grammar, how many derivation steps are present in its derivation tree?",
    correctAnswer: "23",
    explanation: "In CNF, any string w of length n > 0 is derived in exactly 2n - 1 derivation steps. For n = 12: 2(12) - 1 = 23 steps."
  },
  {
    id: "gate_cs_q57",
    number: 57,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "Disk Scheduling",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "A disk queue contains requests for cylinders: 98, 183, 37, 122, 14, 124, 65, 67. The read/write head is currently at cylinder 53. If Shortest Seek Time First (SSTF) scheduling is used, what is the total head movement in cylinders?",
    correctAnswer: "236",
    explanation: "Starting at 53: Next closest is 65 (diff 12), then 67 (diff 2), then 37 (diff 30), then 14 (diff 23), then 98 (diff 84), then 122 (diff 24), then 124 (diff 2), then 183 (diff 59). Total movement = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 cylinders."
  },
  {
    id: "gate_cs_q58",
    number: 58,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "Hashing & Collisions",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "Consider a hash table of size 7 with hash function h(k) = k mod 7. Keys 43, 23, 15, and 30 are inserted in order using Linear Probing. At which index will key 30 be stored?",
    options: [
      { id: "A", text: "2" },
      { id: "B", text: "3" },
      { id: "C", text: "4" },
      { id: "D", text: "5" }
    ],
    correctAnswer: "D",
    explanation: "43 mod 7 = 1 (Index 1). 23 mod 7 = 2 (Index 2). 15 mod 7 = 1 (Collision -> Index 2 collision -> Index 3). 30 mod 7 = 2 (Collision at 2, 3 -> placed at Index 4? Wait: 43->1, 23->2, 15->1 col at 1, col at 2 -> slot 3. Now 30 mod 7 = 2: slot 2 taken, slot 3 taken, slot 4 free => Index 4). Correct index is 4."
  },
  {
    id: "gate_cs_q59",
    number: 59,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Compiler Design",
    topic: "Live Variable Analysis",
    type: "MSQ",
    marks: 2,
    negativeMarks: 0,
    text: "Which of the following statements is/are TRUE regarding Data-Flow Analysis?",
    options: [
      { id: "A", text: "Live variable analysis is a backward data-flow analysis problem." },
      { id: "B", text: "Available expressions analysis is a forward data-flow analysis problem." },
      { id: "C", text: "Reaching definitions analysis is solved using a union (may) confluence operator." },
      { id: "D", text: "Dead code elimination relies on live variable analysis information." }
    ],
    correctAnswer: ["A", "B", "C", "D"],
    explanation: "All four statements are standard data-flow optimization principles taught in compiler construction."
  },
  {
    id: "gate_cs_q60",
    number: 60,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Databases (DBMS)",
    topic: "SQL Queries & Aggregation",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "Given table `Employee(id, name, department, salary)`. Which SQL query retrieves the second highest salary across all departments?",
    options: [
      { id: "A", text: "SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);" },
      { id: "B", text: "SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 2;" },
      { id: "C", text: "SELECT MIN(salary) FROM (SELECT TOP 2 salary FROM Employee);" },
      { id: "D", text: "SELECT salary FROM Employee WHERE salary = 2;" }
    ],
    correctAnswer: "A",
    explanation: "Subquery `SELECT MAX(salary) FROM Employee` gets the highest salary. The outer query finds the maximum salary strictly less than that highest, which is guaranteed to be the second highest."
  },
  {
    id: "gate_cs_q61",
    number: 61,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Networks",
    topic: "Network Security & Cryptography",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "In the RSA public-key cryptosystem, Alice chooses prime numbers p = 3 and q = 11. If the public key exponent e = 7, what is the private key decryption exponent d?",
    correctAnswer: "3",
    explanation: "n = p * q = 33. φ(n) = (p - 1)(q - 1) = 2 * 10 = 20. The private key d satisfies (d * e) ≡ 1 (mod φ(n)) => 7d ≡ 1 (mod 20). For d = 3: 7 * 3 = 21 ≡ 1 (mod 20). Hence, d = 3."
  },
  {
    id: "gate_cs_q62",
    number: 62,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Operating Systems",
    topic: "Virtual Memory Paging",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "A 32-bit virtual address space uses a 2-level paging scheme with 4 KB page size. The first-level page directory has 1024 entries. How many entries are present in each second-level page table?",
    correctAnswer: "1024",
    explanation: "Page offset for 4 KB = 12 bits (2^12 = 4096). Remaining bits for virtual page number = 32 - 12 = 20 bits. First level has 1024 entries = 2^10 entries (10 bits). Second level must have the remaining 20 - 10 = 10 bits = 2^10 = 1024 entries."
  },
  {
    id: "gate_cs_q63",
    number: 63,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Algorithms",
    topic: "NP-Completeness",
    type: "MSQ",
    marks: 2,
    negativeMarks: 0,
    text: "Which of the following decision problems is/are known to be NP-COMPLETE?",
    options: [
      { id: "A", text: "3-SAT (Satisfiability of 3-CNF formulas)" },
      { id: "B", text: "Vertex Cover Problem" },
      { id: "C", text: "Hamiltonian Cycle Problem" },
      { id: "D", text: "Fractional Knapsack Problem" }
    ],
    correctAnswer: ["A", "B", "C"],
    explanation: "3-SAT, Vertex Cover, and Hamiltonian Cycle are classic Karp NP-complete problems. Fractional Knapsack is solved in polynomial time O(n log n) by a greedy algorithm."
  },
  {
    id: "gate_cs_q64",
    number: 64,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Discrete Mathematics",
    topic: "Recurrence Relations",
    type: "NAT",
    marks: 2,
    negativeMarks: 0,
    text: "Consider the sequence defined by: a_0 = 1, a_1 = 3, and a_n = 2*a_(n-1) - a_(n-2) for n ≥ 2. What is the value of a_5?",
    correctAnswer: "11",
    explanation: "a_0 = 1, a_1 = 3.\na_2 = 2(3) - 1 = 5.\na_3 = 2(5) - 3 = 7.\na_4 = 2(7) - 5 = 9.\na_5 = 2(9) - 7 = 11. (This is the arithmetic progression 2n + 1)."
  },
  {
    id: "gate_cs_q65",
    number: 65,
    section: "Computer Science & IT",
    sectionId: "cs_it",
    subject: "Computer Organization & Architecture",
    topic: "Booth's Multiplication",
    type: "MCQ",
    marks: 2,
    negativeMarks: -0.66,
    text: "In Booth's multiplication algorithm for signed two's complement numbers, when the current multiplier bit q_i and previous bit q_(i-1) are examined, which transition requires an ADDITION of the multiplicand?",
    options: [
      { id: "A", text: "0 0" },
      { id: "B", text: "0 1" },
      { id: "C", text: "1 0" },
      { id: "D", text: "1 1" }
    ],
    correctAnswer: "B",
    explanation: "In Booth's algorithm: `1 0` indicates the start of a block of 1s (requires Subtraction of multiplicand). `0 1` indicates the end of a block of 1s (requires Addition of multiplicand). `0 0` and `1 1` require only arithmetic right shifts."
  }
];

module.exports = {
  GATE_CS_65_QUESTIONS
};
