import { Megaphone, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Campaign, CampaignStatus } from "@/types";

const STATUS_VARIANT: Record<CampaignStatus, "default" | "success" | "warning" | "destructive" | "outline"> = {
  DRAFT:     "outline",
  ACTIVE:    "success",
  PAUSED:    "warning",
  COMPLETED: "default",
  CANCELLED: "destructive",
};

interface CampaignCardProps {
  campaign: Campaign;
  onApply?: (id: string) => void;
}

export function CampaignCard({ campaign, onApply }: CampaignCardProps) {
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-card-hover">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-campaign-text" />
            <CardTitle className="text-base">{campaign.name}</CardTitle>
          </div>
          <Badge variant={STATUS_VARIANT[campaign.status]}>{campaign.status}</Badge>
        </div>
        {campaign.description && (
          <CardDescription className="line-clamp-2">{campaign.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {campaign.categories.map((cat) => (
            <Badge key={cat} variant="campaign">{cat}</Badge>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(campaign.startDate)} – {formatDate(campaign.endDate)}</span>
        </div>
        <p className="text-sm font-semibold text-campaign-text">{formatCurrency(campaign.budget)} budget</p>
      </CardContent>
      {onApply && campaign.status === "ACTIVE" && (
        <CardFooter>
          <Button variant="outline" size="sm" className="w-full" onClick={() => onApply(campaign.id)}>
            Apply
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
