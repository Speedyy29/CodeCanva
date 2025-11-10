import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Code2, LogOut, Plus, GitBranch, Sparkles, Activity } from "lucide-react";
import { ConnectRepoDialog } from "@/components/ConnectRepoDialog";
import { RepositoryCard } from "@/components/RepositoryCard";
import type { Database } from "@/integrations/supabase/types";

type Repository = Database["public"]["Tables"]["repositories"]["Row"];

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [showConnectDialog, setShowConnectDialog] = useState(false);

  const checkUser = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }
    setUser({ email: session.user.email });
    setLoading(false);
  }, [navigate]);

  const fetchRepositories = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("repositories")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setRepositories(data || []);
    } catch (error) {
      toast.error("Failed to load repositories");
    }
  }, []);

  useEffect(() => {
    checkUser();
    fetchRepositories();
  }, [checkUser, fetchRepositories]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const handleRepoAdded = () => {
    fetchRepositories();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Code2 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-info bg-clip-text text-transparent">
                CodeCanvas
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                {user?.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Repositories</h2>
              <p className="text-muted-foreground">
                Connect repositories to visualize and analyze your code architecture
              </p>
            </div>
            <Button onClick={() => setShowConnectDialog(true)} className="shadow-glow">
              <Plus className="h-4 w-4 mr-2" />
              Connect Repository
            </Button>
          </div>

          {repositories.length === 0 ? (
            <Card className="p-12 text-center gradient-card shadow-elevated">
              <div className="max-w-md mx-auto">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <GitBranch className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">No repositories yet</h3>
                <p className="text-muted-foreground mb-6">
                  Connect your first GitHub repository to start visualizing your code architecture
                </p>
                <Button onClick={() => setShowConnectDialog(true)} size="lg" className="shadow-glow">
                  <Plus className="h-5 w-5 mr-2" />
                  Connect Your First Repository
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repositories.map((repo) => (
                <RepositoryCard key={repo.id} repository={repo} />
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="p-6 gradient-card shadow-elevated">
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-lg">AI Insights</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Get intelligent suggestions to improve your code quality and architecture
            </p>
          </Card>

          <Card className="p-6 gradient-card shadow-elevated">
            <div className="flex items-center gap-3 mb-3">
              <GitBranch className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-lg">Visual Architecture</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Interactive diagrams showing dependencies, classes, and relationships
            </p>
          </Card>

          <Card className="p-6 gradient-card shadow-elevated">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-lg">Code Analysis</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Detect complexity, tech debt, and performance bottlenecks
            </p>
          </Card>
        </div>
      </main>

      <ConnectRepoDialog
        open={showConnectDialog}
        onOpenChange={setShowConnectDialog}
        onRepoAdded={handleRepoAdded}
      />
    </div>
  );
};

export default Dashboard;
