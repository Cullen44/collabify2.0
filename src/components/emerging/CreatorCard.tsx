import { Star, Users, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { formatFollowerCount } from "@/lib/utils";

interface CreatorCardProps {
  creator: {
    id: string;
    name: string;
    handle: string;
    platform: string;
    followerCount: number;
    engagementRate: number;
    categories: string[];
    avatarUrl?: string;
  };
  onCollaborate?: (id: string) => void;
}

export function CreatorCard({ creator, onCollaborate }: CreatorCardProps) {
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-card-hover">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          {creator.avatarUrl ? (
            <img src={creator.avatarUrl} alt={creator.name} className="h-12 w-12 rounded-full object-cover" />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerging-bg">
              <Star className="h-5 w-5 text-emerging-text" />
            </div>
          )}
          <div>
            <p className="font-semibold">{creator.name}</p>
            <p className="text-sm text-muted-foreground">@{creator.handle}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {creator.categories.map((cat) => (
            <Badge key={cat} variant="emerging">{cat}</Badge>
          ))}
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>{formatFollowerCount(creator.followerCount)}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>{(creator.engagementRate * 100).toFixed(1)}% ER</span>
          </div>
        </div>
        <Badge variant="outline">{creator.platform}</Badge>
      </CardContent>
      {onCollaborate && (
        <CardFooter>
          <Button variant="outline" size="sm" className="w-full" onClick={() => onCollaborate(creator.id)}>
            Collaborate
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
