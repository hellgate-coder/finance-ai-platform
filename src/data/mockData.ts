import { Transaction } from "./types";

export const mockTransactions: Transaction[] = [
  { id: "1", date: "2025-02-12", amount: -45.99, category: "Food & Dining", description: "Whole Foods Market", type: "expense" },
  { id: "2", date: "2025-02-11", amount: -12.50, category: "Transportation", description: "Uber ride to office", type: "expense" },
  { id: "3", date: "2025-02-11", amount: -89.00, category: "Shopping", description: "Amazon - Electronics", type: "expense" },
  { id: "4", date: "2025-02-10", amount: 3500.00, category: "Income", description: "Salary deposit", type: "income" },
  { id: "5", date: "2025-02-10", amount: -1200.00, category: "Housing", description: "Rent payment", type: "expense" },
  { id: "6", date: "2025-02-09", amount: -35.00, category: "Entertainment", description: "Netflix + Spotify", type: "expense" },
  { id: "7", date: "2025-02-08", amount: -62.30, category: "Food & Dining", description: "Restaurant dinner", type: "expense" },
  { id: "8", date: "2025-02-07", amount: -150.00, category: "Health", description: "Gym membership", type: "expense" },
  { id: "9", date: "2025-02-06", amount: -28.99, category: "Food & Dining", description: "Grocery store", type: "expense" },
  { id: "10", date: "2025-02-05", amount: -55.00, category: "Utilities", description: "Electric bill", type: "expense" },
  { id: "11", date: "2025-02-04", amount: -200.00, category: "Shopping", description: "Clothing store", type: "expense" },
  { id: "12", date: "2025-02-03", amount: 500.00, category: "Income", description: "Freelance payment", type: "income" },
  { id: "13", date: "2025-02-02", amount: -18.50, category: "Transportation", description: "Gas station", type: "expense" },
  { id: "14", date: "2025-02-01", amount: -42.00, category: "Food & Dining", description: "Coffee shop + lunch", type: "expense" },
  { id: "15", date: "2025-01-30", amount: -75.00, category: "Entertainment", description: "Concert tickets", type: "expense" },
  { id: "16", date: "2025-01-28", amount: 3500.00, category: "Income", description: "Salary deposit", type: "income" },
  { id: "17", date: "2025-01-27", amount: -1200.00, category: "Housing", description: "Rent payment", type: "expense" },
  { id: "18", date: "2025-01-25", amount: -95.00, category: "Shopping", description: "Home supplies", type: "expense" },
  { id: "19", date: "2025-01-22", amount: -33.50, category: "Food & Dining", description: "Takeout order", type: "expense" },
  { id: "20", date: "2025-01-20", amount: -120.00, category: "Health", description: "Doctor visit copay", type: "expense" },
];

export const monthlyData = [
  { month: "Sep", income: 3800, expenses: 2900 },
  { month: "Oct", income: 4200, expenses: 3100 },
  { month: "Nov", income: 3900, expenses: 3400 },
  { month: "Dec", income: 5100, expenses: 3800 },
  { month: "Jan", income: 4000, expenses: 3200 },
  { month: "Feb", income: 4000, expenses: 1940 },
];

export const categoryData = [
  { name: "Housing", value: 1200, fill: "hsl(160, 84%, 39%)" },
  { name: "Food & Dining", value: 580, fill: "hsl(200, 80%, 50%)" },
  { name: "Shopping", value: 489, fill: "hsl(280, 65%, 55%)" },
  { name: "Transportation", value: 231, fill: "hsl(35, 92%, 55%)" },
  { name: "Entertainment", value: 235, fill: "hsl(0, 72%, 51%)" },
  { name: "Health", value: 270, fill: "hsl(190, 70%, 45%)" },
  { name: "Utilities", value: 55, fill: "hsl(220, 60%, 55%)" },
];

export const mockInsights = [
  {
    id: "1",
    type: "warning" as const,
    title: "Food spending up 23%",
    description: "Your food & dining expenses increased by $108 compared to last month. Consider meal prepping to save ~$200/month.",
    impact: "-$108/mo",
  },
  {
    id: "2",
    type: "success" as const,
    title: "Great savings rate!",
    description: "You're saving 28% of your income this month — above the recommended 20%. Keep it up!",
    impact: "+$1,120",
  },
  {
    id: "3",
    type: "info" as const,
    title: "Subscription audit",
    description: "You have 3 active subscriptions totaling $35/mo. Cancel unused ones to save $420/year.",
    impact: "$35/mo",
  },
  {
    id: "4",
    type: "warning" as const,
    title: "Entertainment budget exceeded",
    description: "You've spent $235 on entertainment — 17% over your $200 budget. Adjust next month's allocation.",
    impact: "-$35",
  },
];
