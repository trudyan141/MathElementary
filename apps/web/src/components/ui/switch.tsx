"use client";
import * as React from "react";
import { cn } from "@/src/lib/utils";

type SwitchProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};
/** Native button keyboard behavior, with switch semantics and a controlled value. */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ checked, onCheckedChange, className, disabled, onClick, ...props }, ref) => (
    <button {...props} ref={ref} type="button" role="switch" aria-checked={checked}
      disabled={disabled}
      className={cn("inline-flex h-11 w-11 shrink-0 items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className)}
      onClick={event => { onClick?.(event); if (!event.defaultPrevented) onCheckedChange(!checked); }}>
      <span aria-hidden="true" className={cn("pointer-events-none inline-flex h-6 w-11 items-center rounded-full border-2 border-transparent transition-colors", checked ? "bg-primary" : "bg-input")}>
        <span className={cn("block size-5 rounded-full bg-background shadow-sm transition-transform", checked ? "translate-x-5" : "translate-x-0")} />
      </span>
    </button>
  ),
);
Switch.displayName = "Switch";
