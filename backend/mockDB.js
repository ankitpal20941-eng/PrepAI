const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dbPath = path.join(__dirname, 'db.json');

// Initialize database file
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify({
    users: [],
    questions: [],
    results: [],
    bookmarks: [],
    exams: [],
    tests: [],
    attempts: [],
    interviews: [],
    studyPlans: [],
    flashcards: [],
    auditLogs: [],
    rubrics: [],
    subscriptions: [],
    dailyUsage: [],
    performanceReports: [],
    pricingPlans: [],
    examPatterns: []
  }, null, 2));
}

const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

const createModel = (collectionName) => {
  const db = readDB();
  if (!db[collectionName]) {
    db[collectionName] = [];
    writeDB(db);
  }
  return {
    findOne: async (query) => {
      const db = readDB();
      return db[collectionName].find(item => {
        let match = true;
        for (let key in query) {
          if (item[key] !== query[key]) match = false;
        }
        return match;
      }) || null;
    },
    findById: async (id) => {
      const db = readDB();
      return db[collectionName].find(item => item._id === id || item.id === id) || null;
    },
    find: (query = {}) => {
      const db = readDB();
      let results = db[collectionName] || [];
      for (let key in query) {
        results = results.filter(item => item[key] === query[key]);
      }
      return {
        limit: function(count) {
          if (typeof count === 'number') results = results.slice(0, count);
          return this;
        },
        sort: function(opts) { 
          if (opts && (opts.createdAt === -1 || opts.startedAt === -1 || opts.submittedAt === -1)) {
            results = [...results].sort((a,b) => {
              const dateB = new Date(b.createdAt || b.startedAt || b.submittedAt || 0);
              const dateA = new Date(a.createdAt || a.startedAt || a.submittedAt || 0);
              return dateB - dateA;
            });
          }
          return this; 
        },
        then: function(resolve) { resolve(results); }
      };
    },
    create: async (data) => {
      const db = readDB();
      const id = data.id || crypto.randomBytes(12).toString('hex');
      const _id = data._id || id;
      const newItem = {
        ...data,
        _id,
        id,
        createdAt: data.createdAt || new Date().toISOString()
      };
      if (!db[collectionName]) db[collectionName] = [];
      db[collectionName].push(newItem);
      writeDB(db);
      return { ...newItem, save: async () => newItem };
    },
    insertMany: async (dataArray) => {
      const db = readDB();
      const newItems = dataArray.map(item => {
        const id = item.id || crypto.randomBytes(12).toString('hex');
        return {
          ...item,
          _id: item._id || id,
          id,
          createdAt: item.createdAt || new Date().toISOString()
        };
      });
      db[collectionName] = [...(db[collectionName] || []), ...newItems];
      writeDB(db);
      return newItems;
    },
    countDocuments: async (query = {}) => {
      const db = readDB();
      let results = db[collectionName] || [];
      for (let key in query) {
        results = results.filter(item => item[key] === query[key]);
      }
      return results.length;
    },
    distinct: async (field) => {
      const db = readDB();
      const items = (db[collectionName] || []).map(item => item[field]).filter(Boolean);
      return [...new Set(items)];
    },
    findByIdAndUpdate: async (id, patch) => {
      const db = readDB();
      const index = (db[collectionName] || []).findIndex(item => item._id === id || item.id === id);
      if (index === -1) return null;
      const updated = {
        ...db[collectionName][index],
        ...patch,
        updatedAt: new Date().toISOString()
      };
      db[collectionName][index] = updated;
      writeDB(db);
      return updated;
    },
    findOneAndUpdate: async (query, update, options = {}) => {
      const db = readDB();
      if (!db[collectionName]) db[collectionName] = [];
      let index = db[collectionName].findIndex(item => {
        let match = true;
        for (let key in query) {
          if (item[key] !== query[key]) match = false;
        }
        return match;
      });

      if (index === -1) {
        if (options.upsert) {
          const id = crypto.randomBytes(12).toString('hex');
          const newItem = {
            ...query,
            ...(update.$set || update),
            _id: id,
            id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          db[collectionName].push(newItem);
          writeDB(db);
          return newItem;
        }
        return null;
      }

      const patch = update.$set || update;
      const inc = update.$inc;
      const updated = { ...db[collectionName][index], ...patch, updatedAt: new Date().toISOString() };
      if (inc) {
        for (let field in inc) {
          updated[field] = (Number(updated[field]) || 0) + Number(inc[field]);
        }
      }
      db[collectionName][index] = updated;
      writeDB(db);
      return updated;
    },
    updateOne: async (query, update) => {
      const db = readDB();
      const index = (db[collectionName] || []).findIndex(item => {
        let match = true;
        for (let key in query) {
          if (item[key] !== query[key]) match = false;
        }
        return match;
      });
      if (index === -1) return { matchedCount: 0, modifiedCount: 0 };
      const patch = update.$set || update;
      const inc = update.$inc;
      const updated = { ...db[collectionName][index], ...patch, updatedAt: new Date().toISOString() };
      if (inc) {
        for (let field in inc) {
          updated[field] = (Number(updated[field]) || 0) + Number(inc[field]);
        }
      }
      db[collectionName][index] = updated;
      writeDB(db);
      return { matchedCount: 1, modifiedCount: 1, updatedItem: updated };
    },
    deleteOne: async (query) => {
      const db = readDB();
      const initialLength = (db[collectionName] || []).length;
      db[collectionName] = (db[collectionName] || []).filter(item => {
        let match = true;
        for (let key in query) {
          if (item[key] !== query[key]) match = false;
        }
        return !match;
      });
      writeDB(db);
      return { deletedCount: initialLength - db[collectionName].length };
    }
  };
};

// Default configurable pricing plans
const DEFAULT_PRICING_PLANS = [
  {
    id: 'free',
    tier: 'free',
    name: 'Free Plan',
    price: 0,
    currency: 'INR',
    billingCycle: 'lifetime',
    dailyMockTestLimit: 3,
    aiQueryDailyLimit: 5,
    interviewDailyLimit: 1,
    codingPracticeLimit: 5,
    targetAudience: 'New students & early exam explorers',
    badge: 'Current Plan',
    popular: false,
    features: [
      { text: '3 Mock test attempts per day', included: true },
      { text: 'Basic results with marks & percentage', included: true },
      { text: 'Correct, incorrect & unattempted counts', included: true },
      { text: 'Standard syllabus answer review', included: true },
      { text: 'Basic AI tutor queries (5/day)', included: true },
      { text: 'Limited interview practice (1 track/day)', included: true },
      { text: 'Basic performance overview', included: true },
      { text: 'Basic study planner', included: true },
      { text: 'Limited coding practice sandbox', included: true },
      { text: 'Section-wise performance breakdown', included: false },
      { text: 'Deep AI-generated answer explanations', included: false },
      { text: 'Topic-wise weakness detection & revision', included: false },
      { text: 'Full historical test analytics & charts', included: false },
      { text: 'AI voice mock interviews', included: false },
      { text: 'Resume ATS scanner & question generator', included: false },
      { text: 'Downloadable PDF performance reports', included: false }
    ],
    permissions: {
      voiceInterview: false,
      advancedAnalytics: false,
      resumeAnalyzer: false,
      deepAiExplanation: false,
      unlimitedHistory: false,
      pdfDownload: false,
      personalizedPlanner: false,
      codingLabAdvanced: false,
      smartRevision: false
    }
  },
  {
    id: 'starter',
    tier: 'starter',
    name: 'Starter Plan',
    price: 99,
    currency: 'INR',
    billingCycle: 'monthly',
    dailyMockTestLimit: 10,
    aiQueryDailyLimit: 25,
    interviewDailyLimit: 5,
    codingPracticeLimit: 20,
    targetAudience: 'Regular practitioners wanting expanded preparation',
    badge: 'Popular for Daily Practice',
    popular: false,
    features: [
      { text: '10 Mock tests per day (Expanded allowance)', included: true },
      { text: 'Detailed mock test performance reports', included: true },
      { text: 'Section-wise performance analysis', included: true },
      { text: 'Topic-wise accuracy & error tracking', included: true },
      { text: 'Full historical test attempt logs', included: true },
      { text: 'Detailed answer explanations & tips', included: true },
      { text: '25 Daily AI tutor queries', included: true },
      { text: '5 AI interview simulation sessions/day', included: true },
      { text: 'Smart revision notebook & saved questions', included: true },
      { text: 'Basic personalized study recommendations', included: true },
      { text: 'Expanded coding practice test cases', included: true },
      { text: 'AI voice mock interviews', included: false },
      { text: 'Resume ATS scanner & question generator', included: false },
      { text: 'Downloadable PDF performance reports', included: true }
    ],
    permissions: {
      voiceInterview: false,
      advancedAnalytics: true,
      resumeAnalyzer: false,
      deepAiExplanation: true,
      unlimitedHistory: true,
      pdfDownload: true,
      personalizedPlanner: false,
      codingLabAdvanced: true,
      smartRevision: true
    }
  },
  {
    id: 'pro',
    tier: 'pro',
    name: 'Pro Plan',
    price: 199,
    currency: 'INR',
    billingCycle: 'monthly',
    dailyMockTestLimit: 50,
    aiQueryDailyLimit: 100,
    interviewDailyLimit: 20,
    codingPracticeLimit: 100,
    targetAudience: 'Serious national exam & corporate placement aspirants',
    badge: 'Most Popular',
    popular: true,
    features: [
      { text: 'Unlimited mock test attempts (50/day fair-use)', included: true },
      { text: 'Advanced AI tutor with unlimited doubt solving', included: true },
      { text: 'AI interview simulator with voice audio mode', included: true },
      { text: 'Technical, HR & resume-based interview tracks', included: true },
      { text: 'Detailed AI evaluation with STAR rubric feedback', included: true },
      { text: 'Advanced analytics & score improvement charts', included: true },
      { text: 'Automated subject & topic weakness detection', included: true },
      { text: 'Personalized AI study planner with calendar sync', included: true },
      { text: 'Smart revision system & mistake retry loop', included: true },
      { text: 'Advanced coding sandbox with full test runner', included: true },
      { text: 'Resume ATS scanner & customized question generator', included: true },
      { text: 'Downloadable PDF test & interview reports', included: true },
      { text: 'Complete test, interview & progress history', included: true },
      { text: 'Priority low-latency AI response routing', included: true }
    ],
    permissions: {
      voiceInterview: true,
      advancedAnalytics: true,
      resumeAnalyzer: true,
      deepAiExplanation: true,
      unlimitedHistory: true,
      pdfDownload: true,
      personalizedPlanner: true,
      codingLabAdvanced: true,
      smartRevision: true
    }
  },
  {
    id: 'annual_pro',
    tier: 'annual_pro',
    name: 'Annual Pro Plan',
    price: 1499,
    currency: 'INR',
    billingCycle: 'yearly',
    monthlyEquivalent: 125,
    dailyMockTestLimit: 50,
    aiQueryDailyLimit: 100,
    interviewDailyLimit: 20,
    codingPracticeLimit: 100,
    targetAudience: 'Aspirants preparing across the full academic year',
    badge: 'Best Value • Save 37%',
    popular: false,
    savingsText: '₹125/month billed as ₹1,499/year',
    features: [
      { text: 'All Pro features included for 365 days', included: true },
      { text: 'Unlimited mock tests subject to fair use', included: true },
      { text: 'Advanced AI tutor & voice interview practice', included: true },
      { text: 'Personalized AI study planner & weakness tracker', included: true },
      { text: 'Coding lab with 30+ SWE & DSA problem sandbox', included: true },
      { text: 'Resume ATS scanner & interview generator', included: true },
      { text: 'Smart revision system with spaced repetition deck', included: true },
      { text: 'Downloadable official PDF performance certificates', included: true },
      { text: 'Complete learning history & benchmark trends', included: true },
      { text: 'Zero interruption priority customer support', included: true }
    ],
    permissions: {
      voiceInterview: true,
      advancedAnalytics: true,
      resumeAnalyzer: true,
      deepAiExplanation: true,
      unlimitedHistory: true,
      pdfDownload: true,
      personalizedPlanner: true,
      codingLabAdvanced: true,
      smartRevision: true
    }
  }
];

// Self-seed pricing plans and exam patterns if empty
const { OFFICIAL_EXAM_PATTERNS } = require('./data/examPatterns');

const seedPricingPlansAndPatterns = () => {
  try {
    const db = readDB();
    if (!db.pricingPlans || db.pricingPlans.length === 0) {
      db.pricingPlans = DEFAULT_PRICING_PLANS;
      writeDB(db);
    }
    if (!db.examPatterns || db.examPatterns.length === 0) {
      db.examPatterns = OFFICIAL_EXAM_PATTERNS;
      writeDB(db);
    }
    // Also ensure collections exist
    ['subscriptions', 'dailyUsage', 'performanceReports', 'attempts', 'examPatterns'].forEach(coll => {
      if (!db[coll]) {
        db[coll] = [];
        writeDB(db);
      }
    });
  } catch (err) {
    console.warn('[MockDB] Pricing plans & patterns init note:', err.message);
  }
};
seedPricingPlansAndPatterns();

module.exports = {
  User: createModel('users'),
  Question: createModel('questions'),
  Result: createModel('results'),
  Bookmark: createModel('bookmarks'),
  Exam: createModel('exams'),
  Test: createModel('tests'),
  Attempt: createModel('attempts'),
  TestAttempt: createModel('attempts'),
  Interview: createModel('interviews'),
  StudyPlan: createModel('studyPlans'),
  Flashcard: createModel('flashcards'),
  AuditLog: createModel('auditLogs'),
  Rubric: createModel('rubrics'),
  Subscription: createModel('subscriptions'),
  DailyUsage: createModel('dailyUsage'),
  PerformanceReport: createModel('performanceReports'),
  PricingPlan: createModel('pricingPlans'),
  ExamPattern: createModel('examPatterns'),
  DEFAULT_PRICING_PLANS,
  OFFICIAL_EXAM_PATTERNS
};
