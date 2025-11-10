import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle, TrendingUp, Zap } from "lucide-react";

interface AIInsightsPanelProps {
  repositoryId: string;
}

export const AIInsightsPanel = ({ repositoryId }: AIInsightsPanelProps) => {
  const insights = [
    {
      type: "warning",
      icon: AlertCircle,
      title: "High Complexity Detected",
      description: "UserService has cyclomatic complexity of 42. Consider refactoring.",
      severity: "medium",
    },
    {
      type: "success",
      icon: CheckCircle,
      title: "Good Test Coverage",
      description: "85% test coverage across the codebase",
      severity: "low",
    },
    {
      type: "info",
      icon: TrendingUp,
      title: "Performance Opportunity",
      description: "Database queries could benefit from indexing",
      severity: "medium",
    },
    {
      type: "tip",
      icon: Zap,
      title: "Quick Win",
      description: "Remove unused imports in 12 files",
      severity: "low",
    },
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case "warning":
        return "text-warning";
      case "success":
        return "text-success";
      case "info":
        return "text-info";
      case "tip":
        return "text-primary";
      default:
        return "text-muted-foreground";
    }
  };

  const getSeverityBadge = (severity: string) => {
    const variants: Record<string, "destructive" | "default" | "secondary"> = {
      high: "destructive",
      medium: "default",
      low: "secondary",
    };
    return <Badge variant={variants[severity] || "default"}>{severity}</Badge>;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          AI-powered analysis of your codebase
        </p>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <Card key={index} className="p-4 bg-secondary/50 border-border">
              <div className="flex items-start gap-3">
                <Icon className={`h-5 w-5 mt-0.5 ${getIconColor(insight.type)}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-sm">{insight.title}</h4>
                    {getSeverityBadge(insight.severity as string)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {insight.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-4 bg-primary/10 border-primary/20 mt-6">
        <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          Code Quality Score
        </h4>
        <div className="flex items-center gap-3">
          <div className="text-3xl font-bold text-primary">82</div>
          <div className="text-xs text-muted-foreground">
            Above average for projects of similar size
          </div>
        </div>
      </Card>
    </div>
  );
};
