import { Button as RadixButton } from "@radix-ui/themes";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/*
 * ═══════════════════════════════════════════════════
 *  BUTTON — Radix Themes wrapper with variant mapping
 * ═══════════════════════════════════════════════════
 *
 * Covers all 6 Radix button variants + destructive.
 *
 *  Variant      │ Radix variant  │ Color
 *  ─────────────┼────────────────┼────────────
 *  primary      │ classic        │ accent
 *  solid        │ solid          │ accent
 *  secondary    │ soft           │ gray
 *  surface      │ surface        │ accent
 *  outline      │ outline        │ accent
 *  ghost        │ ghost          │ accent
 *  destructive  │ classic        │ red
 */

type ButtonVariant =
  | "primary"
  | "solid"
  | "secondary"
  | "surface"
  | "outline"
  | "ghost"
  | "destructive";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<ComponentPropsWithoutRef<"button">, "color"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}

const sizeMap: Record<ButtonSize, "1" | "2" | "3"> = {
  sm: "1",
  md: "2",
  lg: "3",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const radixSize = sizeMap[size];

  switch (variant) {
    case "primary":
      return (
        <RadixButton variant="classic" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
    case "solid":
      return (
        <RadixButton variant="solid" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
    case "secondary":
      return (
        <RadixButton variant="soft" color="gray" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
    case "surface":
      return (
        <RadixButton variant="surface" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
    case "outline":
      return (
        <RadixButton variant="outline" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
    case "ghost":
      return (
        <RadixButton variant="ghost" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
    case "destructive":
      return (
        <RadixButton variant="classic" color="red" size={radixSize} className={className} {...rest}>
          {children}
        </RadixButton>
      );
  }
}
