import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline" | "muted" | "status" | "lime";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className = "",
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center gap-1.5 font-code font-medium tracking-[0.08em] uppercase leading-none whitespace-nowrap transition-colors";

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-1 rounded-full",
    md: "text-xs px-3 py-1.5 rounded-full",
  };

  const variantStyles = {
    default:
      "bg-[#171924] text-[#A5A9C0] border border-[rgba(255,255,255,0.09)] hover:border-[rgba(165,160,220,0.38)]",
    accent:
      "bg-[rgba(165,160,220,0.13)] text-[#F0EEF4] border border-[rgba(165,160,220,0.36)]",
    outline:
      "bg-transparent text-[#A5A9C0] border border-[rgba(255,255,255,0.14)] hover:text-[#F0EEF4] hover:border-[rgba(165,160,220,0.35)]",
    muted:
      "bg-[#111218] text-[#9DA2BE] border border-[rgba(255,255,255,0.08)]",
    status:
      "bg-[#1E2030] text-[#B8B4E8] border border-[rgba(165,160,220,0.34)]",
    lime:
      "bg-[rgba(165,160,220,0.14)] text-[#F0EEF4] border border-[rgba(165,160,220,0.38)] font-semibold",
  };

  return (
    <span
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
