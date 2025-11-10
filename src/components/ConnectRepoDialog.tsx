import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Github } from "lucide-react";

interface ConnectRepoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRepoAdded: () => void;
}

export const ConnectRepoDialog = ({ open, onOpenChange, onRepoAdded }: ConnectRepoDialogProps) => {
  const [loading, setLoading] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Parse GitHub URL
      const urlMatch = repoUrl.match(/github.com\/([^/]+)\/([^/]+)/);
      if (!urlMatch) {
        throw new Error("Invalid GitHub URL");
      }

      const [, owner, repo] = urlMatch;
      const repoName = repo.replace(/\.git$/, "");

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase.from("repositories").insert({
        user_id: user.id,
        name: repoName,
        full_name: `${owner}/${repoName}`,
        url: repoUrl,
        description: "",
      });

      if (error) throw error;

      toast.success("Repository connected successfully!");
      setRepoUrl("");
      onOpenChange(false);
      onRepoAdded();
    } catch (error) {
      toast.error((error as Error).message || "Failed to connect repository");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Github className="h-5 w-5 text-primary" />
            Connect GitHub Repository
          </DialogTitle>
          <DialogDescription>
            Enter the URL of your GitHub repository to start analyzing
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleConnect} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="repo-url">Repository URL</Label>
            <Input
              id="repo-url"
              placeholder="https://github.com/username/repository"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Connecting..." : "Connect Repository"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
