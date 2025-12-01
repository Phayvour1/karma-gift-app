import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "gold";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-transparent bg-christmas-red text-white hover:bg-christmas-red/80",
    secondary: "border-transparent bg-white/10 text-white hover:bg-white/20",
    outline: "text-foreground",
    destructive: "border-transparent bg-red-500 text-white hover:bg-red-500/80",
    gold: "border-transparent bg-christmas-gold text-black hover:bg-christmas-gold/80",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
