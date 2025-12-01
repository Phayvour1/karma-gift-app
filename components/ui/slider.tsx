import * as React from "react";
import { cn } from "@/lib/utils";

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  valueLabel?: string;
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, label, valueLabel, ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {(label || valueLabel) && (
          <div className="flex justify-between text-sm">
            {label && <label className="font-medium text-white/80">{label}</label>}
            {valueLabel && <span className="text-white/60">{valueLabel}</span>}
          </div>
        )}
        <input
          type="range"
          ref={ref}
          className={cn(
            "w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-christmas-gold focus:outline-none focus:ring-2 focus:ring-christmas-gold/50",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
Slider.displayName = "Slider";
