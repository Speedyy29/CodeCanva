import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle, AlertTriangle, Info, Code2, Sparkles, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface CodeRecommendation {
  id: string;
  file_path: string;
  issue_type: string;
  severity: string;
  description: string;
  current_code: string;
  suggested_code: string;
  reasoning: string;
  created_at: string;
}

interface CodeRecommendationsProps {
  repositoryId: string;
}

export const CodeRecommendations = ({ repositoryId }: CodeRecommendationsProps) => {
  const [recommendations, setRecommendations] = useState<CodeRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);

  const fetchRecommendations = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('code_recommendations')
        .select('*')
        .eq('repository_id', repositoryId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRecommendations(data || []);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
      toast.error('Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  }, [repositoryId]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  const handleScanCodebase = async () => {
    setScanning(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-code', {
        body: { repositoryId }
      });

      if (error) throw error;

      if (data?.error) {
        if (data.error.includes('Rate limit')) {
          toast.error('Rate limit exceeded. Please try again later.');
        } else if (data.error.includes('credits')) {
          toast.error('AI credits depleted. Please add credits to continue.');
        } else {
          toast.error(data.error);
        }
        return;
      }

      toast.success(`Found ${data.count} recommendations`);
      await fetchRecommendations();
    } catch (error) {
      console.error('Scan error:', error);
      toast.error('Failed to scan codebase');
    } finally {
      setScanning(false);
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case 'medium':
        return <Info className="h-5 w-5 text-info" />;
      case 'low':
        return <CheckCircle className="h-5 w-5 text-success" />;
      default:
        return <Info className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    const variants: Record<string, "destructive" | "default" | "secondary" | "outline"> = {
      critical: "destructive",
      high: "destructive",
      medium: "default",
      low: "secondary",
    };
    return <Badge variant={variants[severity] || "default"}>{severity}</Badge>;
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-sm text-muted-foreground">Loading recommendations...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">AI Code Recommendations</h3>
        </div>
        <Button 
          onClick={handleScanCodebase} 
          disabled={scanning}
          size="sm"
          className="gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${scanning ? 'animate-spin' : ''}`} />
          {scanning ? 'Scanning...' : 'Scan Codebase'}
        </Button>
      </div>

      {recommendations.length === 0 ? (
        <Card className="p-8 text-center bg-secondary/30">
          <Code2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <h4 className="font-semibold mb-2">No recommendations yet</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Click "Scan Codebase" to get AI-powered code quality recommendations
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {recommendations.map((rec) => (
            <Card key={rec.id} className="p-4 bg-card/50 border-border hover:border-primary/50 transition-colors">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {getSeverityIcon(rec.severity)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h4 className="font-semibold text-sm">{rec.issue_type}</h4>
                        {getSeverityBadge(rec.severity)}
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">
                        {rec.description}
                      </p>
                      <p className="text-xs font-mono text-primary break-all">
                        {rec.file_path}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Code Blocks */}
                <div className="space-y-2">
                  <div className="bg-destructive/10 rounded-md p-3 border border-destructive/20">
                    <p className="text-xs font-semibold text-destructive mb-2">Current Code:</p>
                    <pre className="text-xs font-mono overflow-x-auto text-foreground">
                      <code>{rec.current_code}</code>
                    </pre>
                  </div>

                  <div className="bg-success/10 rounded-md p-3 border border-success/20">
                    <p className="text-xs font-semibold text-success mb-2">Suggested Code:</p>
                    <pre className="text-xs font-mono overflow-x-auto text-foreground">
                      <code>{rec.suggested_code}</code>
                    </pre>
                  </div>
                </div>

                {/* Reasoning */}
                {rec.reasoning && (
                  <div className="bg-secondary/30 rounded-md p-3 border border-border">
                    <p className="text-xs font-semibold mb-1">Why this matters:</p>
                    <p className="text-xs text-muted-foreground">{rec.reasoning}</p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};