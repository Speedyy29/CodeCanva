import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { ArrowLeft, Code2, Sparkles, Activity, FileCode } from "lucide-react";
import { CodeVisualization } from "@/components/CodeVisualization";
import { AIInsightsPanel } from "@/components/AIInsightsPanel";
import { CodeRecommendations } from "@/components/CodeRecommendations";
import type { Database } from "@/integrations/supabase/types";

type Repository = Database["public"]["Tables"]["repositories"]["Row"];

const RepositoryView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [repository, setRepository] = useState<Repository | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRepository = useCallback(async (repoId: string) => {
    try {
      const { data, error } = await supabase
        .from("repositories")
        .select("*")
        .eq("id", repoId)
        .single();

      if (error) throw error;
      setRepository(data);
    } catch (error) {
      toast.error("Failed to load repository");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (id) {
      fetchRepository(id);
    }
  }, [id, fetchRepository]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading repository...</p>
        </div>
      </div>
    );
  }

  if (!repository) return null;

  return (
    <div className="min-h-screen gradient-hero">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <Code2 className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-xl font-bold">{repository.name}</h1>
                  <p className="text-xs text-muted-foreground">{repository.full_name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="visualization" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mb-6">
            <TabsTrigger value="visualization" className="gap-2">
              <Activity className="h-4 w-4" />
              Visualization
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Insights
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="gap-2">
              <FileCode className="h-4 w-4" />
              AI Scan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visualization">
            <Card className="p-6 gradient-card shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold">Architecture Visualization</h2>
              </div>
              <CodeVisualization repositoryId={repository.id} />
            </Card>
          </TabsContent>

          <TabsContent value="insights">
            <Card className="p-6 gradient-card shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold">AI Insights</h2>
              </div>
              <AIInsightsPanel repositoryId={repository.id} />
            </Card>
          </TabsContent>

          <TabsContent value="recommendations">
            <Card className="p-6 gradient-card shadow-elevated">
              <CodeRecommendations repositoryId={repository.id} />
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default RepositoryView;
