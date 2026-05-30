import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-11 w-full rounded-xl border border-white/15 bg-slate-900/60 px-3 text-slate-100 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-cyan-400/60",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
