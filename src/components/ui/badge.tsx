import { Badge as RadixBadge } from "@radix-ui/themes";
import type { ReactNode } from "react";

/*
 * ═══════════════════════════════════════════════════
 *  BADGE — Radix Themes Badge wrapper
 * ═══════════════════════════════════════════════════
 *
 *  Variant       │ Radix variant  │ Color
 *  ──────────────┼────────────────┼────────────
 *  default       │ solid          │ accent
 *  secondary     │ soft           │ gray
 *  accent        │ soft           │ accent
 *  surface       │ surface        │ accent
 *  destructive   │ solid          │ red
 *  outline       │ outline        │ accent
 */

type BadgeVariant = "default" | "secondary" | "accent" | "surface" | "destructive" | "outline";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  switch (variant) {
    case "default":
      return (
        <RadixBadge variant="solid" className={className}>
          {children}
        </RadixBadge>
      );
    case "secondary":
      return (
        <RadixBadge variant="soft" color="gray" className={className}>
          {children}
        </RadixBadge>
      );
    case "accent":
      return (
        <RadixBadge variant="soft" className={className}>
          {children}
        </RadixBadge>
      );
    case "surface":
      return (
        <RadixBadge variant="surface" className={className}>
          {children}
        </RadixBadge>
      );
    case "destructive":
      return (
        <RadixBadge variant="solid" color="red" className={className}>
          {children}
        </RadixBadge>
      );
    case "outline":
      return (
        <RadixBadge variant="outline" className={className}>
          {children}
        </RadixBadge>
      );
  }
}
