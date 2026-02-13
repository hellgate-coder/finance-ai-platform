import { useState } from "react";
import { LayoutDashboard, Plus, LogOut, Sparkles } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import CategoryChart from "@/components/dashboard/CategoryChart";
import TrendChart from "@/components/dashboard/TrendChart";
import TransactionList from "@/components/dashboard/TransactionList";
import InsightsPanel from "@/components/dashboard/InsightsPanel";
import AIChatPanel from "@/components/dashboard/AIChatPanel";
import AddTransactionForm from "@/components/dashboard/AddTransactionForm";
import { mockTransactions } from "@/data/mockData";
import { Transaction } from "@/data/types";

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (tx: Transaction) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="gradient-primary p-1.5 rounded-lg">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-base font-bold text-card-foreground tracking-tight">FinAI</span>
            <span className="text-[10px] font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full ml-1">Pro</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddForm(true)}
              className="gradient-primary text-primary-foreground px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Greeting */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-card-foreground">Good evening, Alex</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Here's your financial overview for February 2025</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <StatCard title="Total Balance" value="$12,480" change="+2.4% from last month" changeType="positive" icon="balance" />
          <StatCard title="Monthly Income" value="$4,000" change="+$500 freelance" changeType="positive" icon="income" />
          <StatCard title="Monthly Expenses" value="$1,940" change="-8% vs last month" changeType="positive" icon="expense" />
          <StatCard title="Savings Rate" value="28%" change="Above 20% target" changeType="positive" icon="savings" />
        </div>

        {/* Charts + Insights */}
        <div className="grid lg:grid-cols-3 gap-3 mb-6">
          <div className="lg:col-span-2">
            <TrendChart />
          </div>
          <CategoryChart />
        </div>

        {/* Transactions + AI */}
        <div className="grid lg:grid-cols-3 gap-3">
          <TransactionList transactions={transactions} limit={8} />
          <div className="lg:col-span-1 space-y-3">
            <InsightsPanel />
            <AIChatPanel />
          </div>
        </div>
      </main>

      {showAddForm && <AddTransactionForm onAdd={handleAdd} onClose={() => setShowAddForm(false)} />}
    </div>
  );
};

export default Index;
