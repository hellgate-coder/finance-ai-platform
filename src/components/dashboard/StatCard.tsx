import { DollarSign, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: "income" | "expense" | "savings" | "balance";
}

const iconMap = {
  income: TrendingUp,
  expense: TrendingDown,
  savings: PiggyBank,
  balance: DollarSign,
};

const StatCard = ({ title, value, change, changeType, icon }: StatCardProps) => {
  const Icon = iconMap[icon];

  return (
    <div className="glass-card rounded-xl p-5 animate-fade-in stat-glow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <p className="text-2xl font-bold tracking-tight text-card-foreground">{value}</p>
      <p className={`text-xs mt-1 font-medium ${
        changeType === "positive" ? "text-success" : changeType === "negative" ? "text-destructive" : "text-muted-foreground"
      }`}>
        {change}
      </p>
    </div>
  );
};

export default StatCard;
