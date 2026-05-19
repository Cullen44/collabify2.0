import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { MatchScore } from "@/types";

interface MatchScoreCardProps {
  match: MatchScore;
  creatorName?: string;
  onView?: (creatorId: string) => void;
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function MatchScoreCard({ match, creatorName, onView }: MatchScoreCardProps) {
  const overallPct = Math.round(match.score * 100);

  return (
    <Card className="flex flex-col transition-shadow hover:shadow-card-hover">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-match-text" />
            <CardTitle className="text-base">{creatorName ?? match.creatorId}</CardTitle>
          </div>
          <Badge variant="match">{overallPct}% match</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-2.5">
        <ScoreBar label="Category fit"     value={match.breakdown.category} />
        <ScoreBar label="Audience overlap" value={match.breakdown.audience} />
        <ScoreBar label="Engagement"       value={match.breakdown.engagement} />
        <ScoreBar label="Platform"         value={match.breakdown.platform} />
      </CardContent>
      {onView && (
        <CardFooter>
          <Button size="sm" className="w-full" onClick={() => onView(match.creatorId)}>
            View profile
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
