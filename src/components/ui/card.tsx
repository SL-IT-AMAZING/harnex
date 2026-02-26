import { Card as RadixCard, Heading, Text } from "@radix-ui/themes";
import type { ReactNode } from "react";

/*
 * ═══════════════════════════════════════════════════
 *  CARD — Radix Themes Card with sub-components
 * ═══════════════════════════════════════════════════
 */

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingMap: Record<string, "1" | "2" | "3" | "5"> = {
  none: "1",
  sm: "1",
  md: "3",
  lg: "5",
};

export function Card({ children, className = "", padding = "md" }: CardProps) {
  const noPad = padding === "none" ? "p-0" : "";
  return (
    <RadixCard variant="surface" size={paddingMap[padding]} className={`${noPad} ${className}`}>
      {children}
    </RadixCard>
  );
}

/* ── Card sub-components ── */

export function CardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Heading as="h3" size="3" weight="bold" className={className}>
      {children}
    </Heading>
  );
}

export function CardDescription({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Text as="p" size="2" color="gray" className={className}>
      {children}
    </Text>
  );
}

export function CardContent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mt-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mt-4 flex items-center gap-2 ${className}`}>
      {children}
    </div>
  );
}
