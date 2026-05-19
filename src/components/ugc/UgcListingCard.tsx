import { ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { UgcListing } from "@/types";

interface UgcListingCardProps {
  listing: UgcListing;
  onContact?: (id: string) => void;
}

export function UgcListingCard({ listing, onContact }: UgcListingCardProps) {
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-card-hover">
      <CardHeader>
        <div className="flex items-start gap-2">
          <ShoppingBag className="mt-0.5 h-4 w-4 shrink-0 text-ugc-text" />
          <div>
            <CardTitle className="text-base">{listing.title}</CardTitle>
            <CardDescription className="mt-1 line-clamp-2">{listing.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {listing.categories.map((cat) => (
            <Badge key={cat} variant="ugc">{cat}</Badge>
          ))}
        </div>
        {listing.sampleUrls.length > 0 && (
          <div className="grid grid-cols-3 gap-1">
            {listing.sampleUrls.slice(0, 3).map((url, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-md bg-muted">
                <img src={url} alt={`Sample ${i + 1}`} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        )}
        <p className="text-sm font-semibold text-ugc-text">{formatCurrency(listing.ratePerPost)} / post</p>
      </CardContent>
      {onContact && (
        <CardFooter>
          <Button variant="outline" size="sm" className="w-full" onClick={() => onContact(listing.id)}>
            Contact Creator
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
