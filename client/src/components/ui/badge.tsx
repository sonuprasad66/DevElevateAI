import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Badge = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium border border-white/15", className)} {...props} />
);
