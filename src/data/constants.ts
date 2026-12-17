import {
  AppState,
  Category,
  FinancialStats,
  LangCode,
} from "../types";

export const STORAGE_KEY = "financial_bot_obsidian_v1";

export const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Education",
  "Utilities",
  "Health",
  "Entertainment",
];

export const CAT_LABELS_KN: Record<Category, string> = {
  Food: "ಆಹಾರ",
  Transport: "ಪ್ರಯಾಣ",
  Bills: "ಬಿಲ್‌ಗಳು",
  Shopping: "ಶಾಪಿಂಗ್",
  Education: "ಶಿಕ್ಷಣ",
  Utilities: "ಸೇವೆಗಳು",
  Health: "ಆರೋಗ್ಯ",
  Entertainment: "ಮನರಂಜನೆ",
};

export const CHART_COLORS = [
  "#06B6D4",
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#F43F5E",
  "#38BDF8",
  "#A78BFA",
  "#34D399",
];

export const OFFICIAL_PORTALS = [
  { name: "RBI", desc: "Reserve Bank of India", url: "https://www.rbi.org.in" },
  {
    name: "SEBI Investor",
    desc: "Investor awareness & SIPs",
    url: "https://investor.sebi.gov.in",
  },
  {
    name: "Income Tax India",
    desc: "e-Filing & tax slabs",
    url: "https://www.incometax.gov.in",
  },
  { name: "NPCI", desc: "UPI & digital payments", url: "https://www.npci.org.in" },
  {
    name: "NPS Trust",
    desc: "National Pension System",
    url: "https://www.npstrust.org.in",
  },
  {
    name: "Cybercrime Portal",
    desc: "Report financial fraud",
    url: "https://cybercrime.gov.in",
  },
  {
    name: "AMFI",
    desc: "Mutual fund resources",
    url: "https://www.amfiindia.com",
  },
  {
    name: "RBI Retail Direct",
    desc: "Govt bonds & treasury",
    url: "https://rbiretaildirect.org.in",
  },
];

export interface EduLesson {
  cat: string;
  enTitle: string;
  knTitle: string;
  enSummary: string;
  knSummary: string;
  enSteps: string[];
  knSteps: string[];
}

export const EDU_LESSONS: EduLesson[] = [
  {
    cat: "Budgeting",
    enTitle: "The 50 / 30 / 20 Rule",
    knTitle: "50 / 30 / 20 ಬಜೆಟ್ ನಿಯಮ",
    enSummary:
      "Allocate monthly income into Needs (50%), Wants (30%), and Savings (20%) for stress-free balance.",
    knSummary:
      "ಮಾಸಿಕ ಆದಾಯವನ್ನು ಅಗತ್ಯಗಳು (50%), ಆಸೆಗಳು (30%) ಮತ್ತು ಉಳಿತಾಯ (20%) ಎಂದು ಹಂಚಿಕೊಳ್ಳಿ.",
    enSteps: [
      "List fixed needs like rent, food, and bills first.",
      "Automate your 20% savings transfer on payday.",
      "Review discretionary wants weekly.",
    ],
    knSteps: [
      "ಮೊದಲು ಬಾಡಿಗೆ, ಆಹಾರ ಮತ್ತು ಬಿಲ್‌ಗಳಂತಹ ಅಗತ್ಯಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ.",
      "ಆದಾಯ ಬಂದ ದಿನವೇ 20% ಉಳಿತಾಯ ವರ್ಗಾವಣೆ ಮಾಡಿ.",
      "ವಾರಕ್ಕೊಮ್ಮೆ ಆಸೆಗಳ ಖರ್ಚನ್ನು ಪರಿಶೀಲಿಸಿ.",
    ],
  },
  {
    cat: "Saving",
    enTitle: "Automate Smart Saving Habits",
    knTitle: "ಸ್ವಯಂಚಾಲಿತ ಉಳಿತಾಯ ಅಭ್ಯಾಸ",
    enSummary:
      "Pay yourself first by moving a fixed amount into savings before daily spending begins.",
    knSummary:
      "ದೈನಂದಿನ ಖರ್ಚು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ನಿಗದಿತ ಮೊತ್ತವನ್ನು ಉಳಿತಾಯ ಖಾತೆಗೆ ವರ್ಗಾಯಿಸಿ.",
    enSteps: [
      "Start with ₹1,000–₹5,000 monthly auto-debit.",
      "Separate daily UPI account from savings.",
      "Increase savings by 5% every year.",
    ],
    knSteps: [
      "ಮಾಸಿಕ ₹1,000–₹5,000 ಆಟೋ-ಡೆಬಿಟ್ ಪ್ರಾರಂಭಿಸಿ.",
      "ದೈನಂದಿನ UPI ಖಾತೆಯನ್ನು ಉಳಿತಾಯ ಖಾತೆಯಿಂದ ಪ್ರತ್ಯೇಕಿಸಿ.",
      "ಪ್ರತಿ ವರ್ಷ ಉಳಿತಾಯವನ್ನು 5% ಹೆಚ್ಚಿಸಿ.",
    ],
  },
  {
    cat: "Emergency Funds",
    enTitle: "Building a 6-Month Safety Net",
    knTitle: "6 ತಿಂಗಳ ತುರ್ತು ನಿಧಿ ಯೋಜನೆ",
    enSummary:
      "Keep 3 to 6 months of essential expenses in a liquid, low-risk account for unexpected events.",
    knSummary:
      "ಅನಿರೀಕ್ಷಿತ ಸಂದರ್ಭಗಳಿಗಾಗಿ 3 ರಿಂದ 6 ತಿಂಗಳ ಅಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಸುರಕ್ಷಿತ ಖಾತೆಯಲ್ಲಿ ಇರಿಸಿ.",
    enSteps: [
      "Total your essential monthly costs.",
      "Multiply by 6 to set your target.",
      "Store in a high-yield savings account or liquid FD.",
    ],
    knSteps: [
      "ನಿಮ್ಮ ಮಾಸಿಕ ಅಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಲೆಕ್ಕ ಹಾಕಿ.",
      "ಗುರಿ ನಿರ್ಧರಿಸಲು 6 ರಿಂದ ಗುಣಿಸಿ.",
      "ಉಳಿತಾಯ ಖಾತೆ ಅಥವಾ FD ನಲ್ಲಿ ಇರಿಸಿ.",
    ],
  },
  {
    cat: "Investing",
    enTitle: "SIP & Power of Compounding",
    knTitle: "SIP ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ ಶಕ್ತಿ",
    enSummary:
      "Invest consistently via Systematic Investment Plans to grow long-term wealth through compounding.",
    knSummary:
      "ಚಕ್ರಬಡ್ಡಿಯ ಮೂಲಕ ದೀರ್ಘಕಾಲದ ಸಂಪತ್ತು ಬೆಳೆಸಲು ನಿಯಮಿತವಾಗಿ SIP ನಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡಿ.",
    enSteps: [
      "Pick diversified index or mutual funds.",
      "Stay invested for 5–10+ years.",
      "Remember the Rule of 72 (72 ÷ annual return).",
    ],
    knSteps: [
      "ವೈವಿಧ್ಯಮಯ ಇಂಡೆಕ್ಸ್ ಅಥವಾ ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಆರಿಸಿ.",
      "5–10+ ವರ್ಷಗಳ ಕಾಲ ಹೂಡಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ.",
      "72 ರ ನಿಯಮವನ್ನು ನೆನಪಿಡಿ (72 ÷ ವಾರ್ಷಿಕ ಲಾಭ).",
    ],
  },
  {
    cat: "Credit & Debt",
    enTitle: "Managing Credit Score (750+)",
    knTitle: "ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ (750+) ನಿರ್ವಹಣೆ",
    enSummary:
      "A strong credit score lowers loan interest rates and unlocks better financial opportunities.",
    knSummary:
      "ಉತ್ತಮ ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ ಸಾಲದ ಬಡ್ಡಿ ದರವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ ಮತ್ತು ಉತ್ತಮ ಅವಕಾಶಗಳನ್ನು ನೀಡುತ್ತದೆ.",
    enSteps: [
      "Pay credit card bills in full before due date.",
      "Keep credit utilization below 30%.",
      "Avoid taking multiple loans simultaneously.",
    ],
    knSteps: [
      "ಗಡುವು ದಿನಾಂಕದೊಳಗೆ ಸಂಪೂರ್ಣ ಬಿಲ್ ಪಾವತಿಸಿ.",
      "ಕ್ರೆಡಿಟ್ ಬಳಕೆಯನ್ನು 30% ಕ್ಕಿಂತ ಕಡಿಮೆ ಇಡಿ.",
      "ಒಂದೇ ಸಮಯದಲ್ಲಿ ಹಲವು ಸಾಲಗಳನ್ನು ತಪ್ಪಿಸಿ.",
    ],
  },
  {
    cat: "Digital Safety",
    enTitle: "UPI & Cyber Fraud Safety",
    knTitle: "UPI ಮತ್ತು ಸೈಬರ್ ವಂಚನೆ ಸುರಕ್ಷತೆ",
    enSummary:
      "Protect your bank account by understanding how UPI PINs, OTPs, and phishing links work.",
    knSummary:
      "UPI PIN, OTP ಮತ್ತು ನಕಲಿ ಲಿಂಕ್‌ಗಳ ಬಗ್ಗೆ ತಿಳಿದುಕೊಂಡು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ರಕ್ಷಿಸಿ.",
    enSteps: [
      "A UPI PIN is ONLY needed to send money, never receive.",
      "Never share OTPs or screen-sharing apps.",
      "Report fraud immediately at cybercrime.gov.in or call 1930.",
    ],
    knSteps: [
      "ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಅಗತ್ಯ, ಪಡೆಯಲು ಬೇಡ.",
      "OTP ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
      "ವಂಚನೆಯಾದರೆ cybercrime.gov.in ಅಥವಾ 1930 ಗೆ ವರದಿ ಮಾಡಿ.",
    ],
  },
];

export const SUGGESTED_PROMPTS: Record<LangCode, string[]> = {
  en: [
    "Analyze my budget health",
    "Apply 50/30/20 rule",
    "How to save ₹10,000/month?",
    "Emergency fund target",
    "SIP vs FD comparison",
    "Tips to reduce Food spend",
  ],
  kn: [
    "ನನ್ನ ಬಜೆಟ್ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಿಸಿ",
    "50/30/20 ನಿಯಮ ಅನ್ವಯಿಸಿ",
    "ತಿಂಗಳಿಗೆ ₹10,000 ಉಳಿಸುವುದು ಹೇಗೆ?",
    "ತುರ್ತು ನಿಧಿ ಗುರಿ ಎಷ್ಟು?",
    "SIP ಮತ್ತು FD ಹೋಲಿಕೆ",
    "ಆಹಾರದ ಖರ್ಚು ಕಡಿಮೆ ಮಾಡುವುದು ಹೇಗೆ?",
  ],
};

export const I18N = {
  en: {
    brandStatus: "AI Ready",
    navModulesLabel: "Workspace",
    navSystemLabel: "System",
    navDashboard: "Dashboard",
    navChatbot: "AI Chatbot",
    navBudget: "Budget Planner",
    navExpenses: "Expense Tracker",
    navSavings: "Savings & Goals",
    navEducation: "Education Hub",
    navArch: "Architecture & API",
    btnReset: "Reset",
    btnArchShort: "Architecture & API",
    aiInsightsBadge: "AI Insights",
    liveSyncBadge: "Live Sync",
    btnAiDiagnostic: "Ask AI Diagnostic",
    kpiIncome: "Monthly Income",
    kpiIncomeSub: "Active monthly inflow",
    kpiBudget: "Planned Budget",
    kpiExpenses: "Total Expenses",
    kpiRemaining: "Remaining Safe Spend",
    utilizationLbl: "Budget Utilization",
    healthScoreTitle: "Financial Health Score",
    savingsRateLbl: "Savings Rate",
    adherenceLbl: "Budget Adherence",
    barChartTitle: "Income vs Budget vs Spend",
    doughnutTitle: "Expense Breakdown",
    recentTxTitle: "Recent Transactions",
    viewAllLbl: "View All",
    goalsPreviewTitle: "Savings Goals",
    manageLbl: "Manage",
    colDesc: "Description",
    colCat: "Category",
    colDate: "Date",
    colAmt: "Amount",
    colMode: "Mode",
    colActions: "Actions",
    chatTitle: "Financial Bot AI",
    chatSubtitle: "Bilingual English & Kannada · Voice STT/TTS Ready",
    btnClearChat: "Clear Chat",
    btnSend: "Send",
    liveSnapTitle: "Live Financial Snapshot",
    includeCtxLbl: "Include Live Context",
    quickNavTitle: "Quick Module Links",
    voiceTipTitle: "Bilingual Voice Tip",
    voiceTipBody:
      "Toggle EN | ಕನ್ನಡ in the header anytime. Voice input and Read Aloud automatically adapt between en-IN and kn-IN locales.",
    bpCoreTitle: "Income & Monthly Cap",
    btnAiOptimize: "AI Optimize Budget",
    lblMonthlyIncome: "Monthly Income (₹)",
    lblPlannedBudget: "Planned Budget (₹)",
    btnSaveBudget: "Save Income & Budget",
    tunerTitle: "50 / 30 / 20 Allocation Tuner",
    lblNeeds: "Needs",
    lblWants: "Wants",
    lblSavingsAlloc: "Savings & Investments",
    catCapsTitle: "Category Spending Caps",
    btnSaveCaps: "Save Category Caps",
    addExpTitle: "Add Expense",
    btnAddExp: "+ Add Expense",
    btnCancel: "Cancel",
    btnExportCsv: "Export CSV",
    calcTitle: "Calculator",
    lblContribution: "Monthly Investment",
    lblReturnRate: "Expected Return (% p.a.)",
    lblTenure: "Tenure (Years)",
    lblInvested: "Total Invested",
    lblEstReturns: "Estimated Returns",
    lblMaturity: "Maturity Value",
    growthChartTitle: "Wealth Growth Projection",
    compoundingTag: "Compounding Curve",
    goalsMgrTitle: "Savings Goals Manager",
    btnAddGoal: "+ Add Goal",
    portalsTitle: "Official Indian Financial Portals",
  },
  kn: {
    brandStatus: "AI ಸಿದ್ಧ",
    navModulesLabel: "ಕಾರ್ಯಸ್ಥಳ",
    navSystemLabel: "ವ್ಯವಸ್ಥೆ",
    navDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    navChatbot: "AI ಚಾಟ್‌ಬಾಟ್",
    navBudget: "ಬಜೆಟ್ ಯೋಜನೆ",
    navExpenses: "ಖರ್ಚು ದಾಖಲೆ",
    navSavings: "ಉಳಿತಾಯ & ಗುರಿಗಳು",
    navEducation: "ಶಿಕ್ಷಣ ಕೇಂದ್ರ",
    navArch: "ವಿನ್ಯಾಸ & API",
    btnReset: "ಮರುಹೊಂದಿಸಿ",
    btnArchShort: "ವಿನ್ಯಾಸ & API",
    aiInsightsBadge: "AI ಒಳನೋಟಗಳು",
    liveSyncBadge: "ಲೈವ್ ಸಿಂಕ್",
    btnAiDiagnostic: "AI ವಿಶ್ಲೇಷಣೆ ಕೇಳಿ",
    kpiIncome: "ಮಾಸಿಕ ಆದಾಯ",
    kpiIncomeSub: "ಸಕ್ರಿಯ ಮಾಸಿಕ ಆದಾಯ",
    kpiBudget: "ಯೋಜಿತ ಬಜೆಟ್",
    kpiExpenses: "ಒಟ್ಟು ಖರ್ಚು",
    kpiRemaining: "ಉಳಿದ ಸುರಕ್ಷಿತ ಮೊತ್ತ",
    utilizationLbl: "ಬಜೆಟ್ ಬಳಕೆ",
    healthScoreTitle: "ಹಣಕಾಸು ಆರೋಗ್ಯ ಅಂಕ",
    savingsRateLbl: "ಉಳಿತಾಯ ದರ",
    adherenceLbl: "ಬಜೆಟ್ ಪಾಲನೆ",
    barChartTitle: "ಆದಾಯ vs ಬಜೆಟ್ vs ಖರ್ಚು",
    doughnutTitle: "ಖರ್ಚು ವಿಂಗಡಣೆ",
    recentTxTitle: "ಇತ್ತೀಚಿನ ವಹಿವಾಟುಗಳು",
    viewAllLbl: "ಎಲ್ಲವನ್ನು ನೋಡಿ",
    goalsPreviewTitle: "ಉಳಿತಾಯ ಗುರಿಗಳು",
    manageLbl: "ನಿರ್ವಹಿಸಿ",
    colDesc: "ವಿವರಣೆ",
    colCat: "ವರ್ಗ",
    colDate: "ದಿನಾಂಕ",
    colAmt: "ಮೊತ್ತ",
    colMode: "ವಿಧಾನ",
    colActions: "ಕ್ರಿಯೆಗಳು",
    chatTitle: "ಫೈನಾನ್ಷಿಯಲ್ ಬಾಟ್ AI",
    chatSubtitle: "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ · ಧ್ವನಿ STT/TTS ಸಿದ್ಧ",
    btnClearChat: "ಚಾಟ್ ಅಳಿಸಿ",
    btnSend: "ಕಳುಹಿಸಿ",
    liveSnapTitle: "ಲೈವ್ ಹಣಕಾಸು ಚಿತ್ರಣ",
    includeCtxLbl: "ಲೈವ್ ಮಾಹಿತಿ ಸೇರಿಸಿ",
    quickNavTitle: "ತ್ವರಿತ ವಿಭಾಗಗಳು",
    voiceTipTitle: "ದ್ವಿಭಾಷಾ ಧ್ವನಿ ಸಲಹೆ",
    voiceTipBody:
      "ಮೇಲಿನ ಬಾರ್‌ನಲ್ಲಿ EN | ಕನ್ನಡ ಬದಲಾಯಿಸಿ. ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಮತ್ತು ಓದುವಿಕೆ ತಾನಾಗಿಯೇ en-IN ಮತ್ತು kn-IN ಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.",
    bpCoreTitle: "ಆದಾಯ & ಮಾಸಿಕ ಮಿತಿ",
    btnAiOptimize: "AI ಬಜೆಟ್ ಸಲಹೆ",
    lblMonthlyIncome: "ಮಾಸಿಕ ಆದಾಯ (₹)",
    lblPlannedBudget: "ಯೋಜಿತ ಬಜೆಟ್ (₹)",
    btnSaveBudget: "ಆದಾಯ & ಬಜೆಟ್ ಉಳಿಸಿ",
    tunerTitle: "50 / 30 / 20 ಹಂಚಿಕೆ ಟ್ಯೂನರ್",
    lblNeeds: "ಅಗತ್ಯಗಳು",
    lblWants: "ಆಸೆಗಳು",
    lblSavingsAlloc: "ಉಳಿತಾಯ & ಹೂಡಿಕೆ",
    catCapsTitle: "ವರ್ಗವಾರು ಖರ್ಚು ಮಿತಿಗಳು",
    btnSaveCaps: "ಮಿತಿಗಳನ್ನು ಉಳಿಸಿ",
    addExpTitle: "ಖರ್ಚು ಸೇರಿಸಿ",
    btnAddExp: "+ ಖರ್ಚು ಸೇರಿಸಿ",
    btnCancel: "ರದ್ದು",
    btnExportCsv: "CSV ಡೌನ್‌ಲೋಡ್",
    calcTitle: "ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    lblContribution: "ಮಾಸಿಕ ಹೂಡಿಕೆ",
    lblReturnRate: "ಅಂದಾಜು ಲಾಭ (% ವಾರ್ಷಿಕ)",
    lblTenure: "ಅವಧಿ (ವರ್ಷಗಳು)",
    lblInvested: "ಒಟ್ಟು ಹೂಡಿಕೆ",
    lblEstReturns: "ಅಂದಾಜು ಲಾಭ",
    lblMaturity: "ಒಟ್ಟು ಮೌಲ್ಯ",
    growthChartTitle: "ಸಂಪತ್ತು ಬೆಳವಣಿಗೆ ನಕ್ಷೆ",
    compoundingTag: "ಚಕ್ರಬಡ್ಡಿ ರೇಖೆ",
    goalsMgrTitle: "ಉಳಿತಾಯ ಗುರಿಗಳ ನಿರ್ವಹಣೆ",
    btnAddGoal: "+ ಗುರಿ ಸೇರಿಸಿ",
    portalsTitle: "ಅಧಿಕೃತ ಭಾರತೀಯ ಹಣಕಾಸು ಪೋರ್ಟಲ್‌ಗಳು",
  },
} as const;

export function createDefaultState(): AppState {
  const daysAgo = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().split("T")[0];
  };
  return {
    theme: "dark",
    lang: "en",
    includeContext: true,
    income: 50000,
    plannedBudget: 35000,
    caps: {
      Food: 7000,
      Transport: 3000,
      Bills: 12000,
      Shopping: 4000,
      Education: 3500,
      Utilities: 2500,
      Health: 1500,
      Entertainment: 1500,
    },
    expenses: [
      { id: "tx1", desc: "House Rent", amount: 12000, category: "Bills", date: daysAgo(1), mode: "Bank Transfer" },
      { id: "tx2", desc: "Grocery & Fresh Mart", amount: 2850, category: "Food", date: daysAgo(2), mode: "UPI" },
      { id: "tx3", desc: "Electricity & Water Bill", amount: 1600, category: "Utilities", date: daysAgo(3), mode: "UPI" },
      { id: "tx4", desc: "College Reference Books", amount: 1500, category: "Education", date: daysAgo(5), mode: "Card" },
      { id: "tx5", desc: "Metro & Commute Pass", amount: 950, category: "Transport", date: daysAgo(6), mode: "UPI" },
      { id: "tx6", desc: "Weekend Dining", amount: 850, category: "Food", date: daysAgo(7), mode: "UPI" },
      { id: "tx7", desc: "Essentials Shopping", amount: 900, category: "Shopping", date: daysAgo(9), mode: "Card" },
      { id: "tx8", desc: "Pharmacy & Care", amount: 450, category: "Health", date: daysAgo(11), mode: "Cash" },
      { id: "tx9", desc: "Streaming & Media", amount: 350, category: "Entertainment", date: daysAgo(12), mode: "UPI" },
    ],
    goals: [
      { id: "g1", title: "Emergency Fund", target: 100000, saved: 42000, date: "2027-12-31" },
      { id: "g2", title: "New Laptop", target: 65000, saved: 35000, date: "2027-06-30" },
    ],
    chat: [
      {
        role: "bot",
        mode: "SMART ENGINE",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        text: "Welcome **Nidhishree**! I am **Financial Bot**, connected live to your ₹50,000 income, ₹35,000 budget, and ₹21,450 expenses. Ask me anything in **English or Kannada**, use voice input, or click a suggested chip below.",
        link: { label: "Open Budget Planner", mod: "budget" },
      },
    ],
  };
}

export function formatINR(val: number): string {
  return "₹" + Math.round(Number(val) || 0).toLocaleString("en-IN");
}

export function getCatLabel(c: Category, lang: LangCode): string {
  return lang === "kn" ? CAT_LABELS_KN[c] || c : c;
}

export function computeStats(state: AppState): FinancialStats {
  const spent = state.expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const remaining = state.plannedBudget - spent;
  const netSavings = state.income - spent;
  const savingsRate =
    state.income > 0 ? Math.max(0, Math.round((netSavings / state.income) * 100)) : 0;
  const util =
    state.plannedBudget > 0 ? Math.round((spent / state.plannedBudget) * 100) : 0;
  const adherence = Math.max(
    0,
    Math.min(
      100,
      util <= 100
        ? Math.round(100 - Math.max(0, util - 65) * 0.4)
        : Math.max(10, 100 - (util - 100) * 2)
    )
  );
  const score = Math.max(
    15,
    Math.min(99, Math.round(savingsRate * 0.55 + adherence * 0.45 + 10))
  );
  const byCat = {} as Record<Category, number>;
  CATEGORIES.forEach((c) => {
    byCat[c] = 0;
  });
  state.expenses.forEach((e) => {
    byCat[e.category] = (byCat[e.category] || 0) + Number(e.amount);
  });
  const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const topCat: [Category, number] =
    sorted.length > 0 ? [sorted[0][0] as Category, sorted[0][1]] : ["Food", 0];
  return { spent, remaining, netSavings, savingsRate, util, adherence, score, byCat, topCat };
}

export function buildOfflineReply(q: string, state: AppState, s: FinancialStats): string {
  const l = q.toLowerCase();
  if (state.lang === "kn") {
    if (l.includes("50/30")) {
      return `ನಿಮ್ಮ **${formatINR(state.income)}** ಆದಾಯಕ್ಕೆ **50/30/20 ನಿಯಮ**:\n• **ಅಗತ್ಯಗಳು (50%):** ${formatINR(state.income * 0.5)}\n• **ಆಸೆಗಳು (30%):** ${formatINR(state.income * 0.3)}\n• **ಉಳಿತಾಯ (20%):** ${formatINR(state.income * 0.2)}`;
    }
    if (l.includes("ತುರ್ತು")) {
      return `ನಿಮ್ಮ ಮಾಸಿಕ ಖರ್ಚು **${formatINR(s.spent)}** ಆಧರಿಸಿ, 6 ತಿಂಗಳ ತುರ್ತು ನಿಧಿ ಗುರಿ **${formatINR(s.spent * 6)}**.`;
    }
    if (l.includes("sip") || l.includes("fd")) {
      return `**SIP:** 5+ ವರ್ಷಗಳ ದೀರ್ಘಕಾಲದ ಸಂಪತ್ತು ಬೆಳವಣಿಗೆಗೆ ಉತ್ತಮ.\n**FD:** 1–2 ವರ್ಷಗಳ ಅಲ್ಪಾವಧಿ ಗುರಿಗಳಿಗೆ ಸುರಕ್ಷಿತ ಲಾಭ ನೀಡುತ್ತದೆ.`;
    }
    return `ನಿಮ್ಮ ಲೈವ್ ಹಣಕಾಸು ಸ್ಥಿತಿ:\n• **ಆದಾಯ:** ${formatINR(state.income)} | **ಬಜೆಟ್:** ${formatINR(state.plannedBudget)}\n• **ಖರ್ಚು:** ${formatINR(s.spent)} (${s.util}%) | **ಉಳಿಕೆ:** ${formatINR(s.remaining)}\n• **ಆರೋಗ್ಯ ಅಂಕ:** ${s.score}/100`;
  }
  if (l.includes("50/30")) {
    return `For your **${formatINR(state.income)}** monthly income:\n• **Needs (50%):** ${formatINR(state.income * 0.5)}\n• **Wants (30%):** ${formatINR(state.income * 0.3)}\n• **Savings & Investments (20%):** ${formatINR(state.income * 0.2)}`;
  }
  if (l.includes("emergency")) {
    return `At your current spend of **${formatINR(s.spent)}/month**, aim for **${formatINR(s.spent * 3)} – ${formatINR(s.spent * 6)}** inside a liquid emergency fund.`;
  }
  if (l.includes("sip") || l.includes("fd")) {
    return `**Monthly SIP:** Ideal for 5+ year compounding wealth goals.\n**Fixed Deposit (FD):** Safe, guaranteed returns best suited for 1–2 year short-term goals.`;
  }
  if (l.includes("food")) {
    return `Your Food spend is **${formatINR(s.byCat.Food)}**. Planning meals weekly and limiting weekend dining by 20% can free up **${formatINR(s.byCat.Food * 0.2)}** every month.`;
  }
  return `Live Diagnostic:\n• **Income:** ${formatINR(state.income)} | **Budget:** ${formatINR(state.plannedBudget)}\n• **Total Spent:** ${formatINR(s.spent)} (${s.util}% utilized)\n• **Remaining Safe Spend:** ${formatINR(s.remaining)}\n• **Health Score:** ${s.score}/100 (Savings Rate: ${s.savingsRate}%)`;
}
