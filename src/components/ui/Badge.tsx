"use client";

import { HTMLAttributes } from "react";

type BadgeVariant = "default" | "cyan" | "pink" | "success" | "warning";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-surface-2 text-text-secondary border-surface-3",
  cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30",
  pink: "bg-accent-pink/10 text-accent-pink border-accent-pink/30",
  success: "bg-success/10 text-success border-success/30",
  warning: "bg-warning/10 text-warning border-warning/30",
};

export function Badge({
  variant = "default",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center
        px-2.5 py-0.5
        text-xs font-[family-name:var(--font-ui)]
        rounded-full
        border
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
