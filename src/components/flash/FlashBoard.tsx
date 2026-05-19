"use client";

import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatRelative } from "@/lib/utils";
import type { FlashPost } from "@/types";

interface FlashBoardProps {
  posts?: FlashPost[];
  isLoading?: boolean;
}

export function FlashBoard({ posts, isLoading }: FlashBoardProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardHeader><Skeleton className="h-5 w-3/4" /></CardHeader>
            <CardContent><Skeleton className="h-4 w-full" /></CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts?.map((post) => (
        <FlashPostCard key={post.id} post={post} />
      ))}
      {!posts?.length && (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <Zap className="mb-2 h-8 w-8" />
          <p>No flash posts yet. Be the first!</p>
        </div>
      )}
    </div>
  );
}

function FlashPostCard({ post }: { post: FlashPost }) {
  return (
    <Card className="transition-shadow hover:shadow-card-hover">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-base">{post.title}</CardTitle>
          <Badge variant="flash">Flash</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{post.body}</p>
        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
          {post.budget && <span className="font-medium text-flash-text">{formatCurrency(post.budget)}</span>}
          <span>{formatRelative(post.createdAt)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
