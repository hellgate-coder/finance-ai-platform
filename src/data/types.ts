export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  type: "income" | "expense";
}

export interface Insight {
  id: string;
  type: "success" | "warning" | "info";
  title: string;
  description: string;
  impact: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
