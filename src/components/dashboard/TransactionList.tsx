import { Transaction } from "@/data/types";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
}

const TransactionList = ({ transactions, limit }: TransactionListProps) => {
  const items = limit ? transactions.slice(0, limit) : transactions;

  return (
    <div className="glass-card rounded-xl p-5 animate-fade-in">
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Recent Transactions</h3>
      <div className="space-y-1">
        {items.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between py-2.5 px-2 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`p-1.5 rounded-lg ${tx.type === "income" ? "bg-success/10" : "bg-destructive/10"}`}>
                {tx.type === "income" ? (
                  <ArrowDownLeft className="h-3.5 w-3.5 text-success" />
                ) : (
                  <ArrowUpRight className="h-3.5 w-3.5 text-destructive" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-card-foreground">{tx.description}</p>
                <p className="text-xs text-muted-foreground">{tx.category} · {tx.date}</p>
              </div>
            </div>
            <span className={`text-sm font-mono font-semibold ${tx.type === "income" ? "text-success" : "text-card-foreground"}`}>
              {tx.type === "income" ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
