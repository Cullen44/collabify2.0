import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:     "bg-primary/10 text-primary",
        secondary:   "bg-secondary/10 text-secondary",
        destructive: "bg-destructive/10 text-destructive",
        outline:     "border border-border text-foreground",
        success:     "bg-success-100 text-success-700",
        warning:     "bg-warning-100 text-warning-700",
        flash:       "badge-flash",
        campaign:    "badge-campaign",
        ugc:         "badge-ugc",
        emerging:    "badge-emerging",
        match:       "badge-match",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
