export type ThemeMode = "dark" | "light";
export type LangCode = "en" | "kn";
export type ModuleId =
  | "dashboard"
  | "chatbot"
  | "budget"
  | "expenses"
  | "savings"
  | "education";

export type Category =
  | "Food"
  | "Transport"
  | "Bills"
  | "Shopping"
  | "Education"
  | "Utilities"
  | "Health"
  | "Entertainment";

export type PaymentMode = "UPI" | "Cash" | "Card" | "Bank Transfer";

export interface Expense {
  id: string;
  desc: string;
  amount: number;
  category: Category;
  date: string;
  mode: PaymentMode;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  saved: number;
  date: string;
}

export interface ChatLink {
  label: string;
  mod: ModuleId;
}

export interface ChatMessage {
  role: "user" | "bot";
  text: string;
  mode?: string;
  time?: string;
  link?: ChatLink;
}

export interface AppState {
  theme: ThemeMode;
  lang: LangCode;
  includeContext: boolean;
  income: number;
  plannedBudget: number;
  caps: Record<Category, number>;
  expenses: Expense[];
  goals: Goal[];
  chat: ChatMessage[];
}

export interface FinancialStats {
  spent: number;
  remaining: number;
  netSavings: number;
  savingsRate: number;
  util: number;
  adherence: number;
  score: number;
  byCat: Record<Category, number>;
  topCat: [Category, number];
}
