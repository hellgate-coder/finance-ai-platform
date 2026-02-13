import { useState } from "react";
import { Plus, Upload, X } from "lucide-react";
import { Transaction } from "@/data/types";

interface AddTransactionFormProps {
  onAdd: (tx: Transaction) => void;
  onClose: () => void;
}

const categories = ["Food & Dining", "Transportation", "Shopping", "Housing", "Entertainment", "Health", "Utilities", "Income"];

const AddTransactionForm = ({ onAdd, onClose }: AddTransactionFormProps) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [type, setType] = useState<"expense" | "income">("expense");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;
    const numAmount = parseFloat(amount);
    onAdd({
      id: Date.now().toString(),
      description: description.trim(),
      amount: type === "expense" ? -Math.abs(numAmount) : Math.abs(numAmount),
      category,
      date,
      type,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="glass-card rounded-2xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-card-foreground">Add Transaction</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            {(["expense", "income"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => { setType(t); if (t === "income") setCategory("Income"); else setCategory(categories[0]); }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                  type === t ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {t === "expense" ? "Expense" : "Income"}
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Description</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Coffee at Starbucks"
              className="w-full bg-muted/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              required
              maxLength={100}
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-muted/50 border border-border/50 rounded-lg px-3 py-2 text-sm font-mono text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
                required
              />
            </div>
            <div className="flex-1">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-muted/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-card-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>
          </div>

          {type === "expense" && (
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-muted/50 border border-border/50 rounded-lg px-3 py-2 text-sm text-card-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              >
                {categories.filter((c) => c !== "Income").map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          )}

          <button type="submit" className="w-full gradient-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90">
            <Plus className="h-4 w-4 inline mr-1" />
            Add Transaction
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-border/50">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-dashed border-border text-xs text-muted-foreground hover:text-card-foreground hover:border-primary/50 transition-all">
            <Upload className="h-3.5 w-3.5" />
            Upload CSV file
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTransactionForm;
