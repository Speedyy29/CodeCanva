import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GitBranch, ExternalLink, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Database } from "@/integrations/supabase/types";

type Repository = Database["public"]["Tables"]["repositories"]["Row"];

interface RepositoryCardProps {
  repository: Repository;
}

export const RepositoryCard = ({ repository }: RepositoryCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="p-6 gradient-card shadow-elevated hover:shadow-glow transition-smooth cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <GitBranch className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-lg truncate">{repository.name}</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {repository.description || "No description available"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {repository.language && (
          <Badge variant="secondary" className="text-xs">
            {repository.language}
          </Badge>
        )}
        {repository.stars && repository.stars > 0 && (
          <Badge variant="outline" className="text-xs">
            ★ {repository.stars}
          </Badge>
        )}
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          className="flex-1"
          onClick={() => navigate(`/repository/${repository.id}`)}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Visualize
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => window.open(repository.url, "_blank")}
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};
