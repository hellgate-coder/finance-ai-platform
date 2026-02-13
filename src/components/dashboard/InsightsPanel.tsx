import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { mockInsights } from "@/data/mockData";

const iconMap = {
  warning: AlertTriangle,
  success: CheckCircle,
  info: Info,
};

const colorMap = {
  warning: "text-warning bg-warning/10",
  success: "text-success bg-success/10",
  info: "text-chart-2 bg-chart-2/10",
};

const InsightsPanel = () => {
  return (
    <div className="glass-card rounded-xl p-5 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="gradient-primary p-1.5 rounded-lg">
          <svg className="h-3.5 w-3.5 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
            <path d="M9 22h6" />
          </svg>
        </div>
        <h3 className="text-sm font-semibold text-card-foreground">AI Insights</h3>
        <span className="ml-auto text-[10px] font-medium gradient-primary text-primary-foreground px-2 py-0.5 rounded-full">
          Powered by AI
        </span>
      </div>
      <div className="space-y-3">
        {mockInsights.map((insight) => {
          const Icon = iconMap[insight.type];
          const colors = colorMap[insight.type];
          return (
            <div key={insight.id} className="p-3 rounded-lg bg-muted/50 border border-border/50">
              <div className="flex items-start gap-2.5">
                <div className={`p-1 rounded-md ${colors} mt-0.5`}>
                  <Icon className="h-3 w-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-semibold text-card-foreground">{insight.title}</p>
                    <span className={`text-[10px] font-mono font-bold ${
                      insight.type === "success" ? "text-success" : insight.type === "warning" ? "text-warning" : "text-muted-foreground"
                    }`}>
                      {insight.impact}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InsightsPanel;
