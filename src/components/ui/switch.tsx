import { Switch as RadixSwitch } from "@radix-ui/themes";

/*
 * ═══════════════════════════════════════════════════
 *  SWITCH — Radix Themes Switch wrapper
 * ═══════════════════════════════════════════════════
 */

interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const sizeMap = {
  sm: "1" as const,
  md: "2" as const,
};

export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  size = "md",
  className,
}: SwitchProps) {
  return (
    <RadixSwitch
      variant="classic"
      size={sizeMap[size]}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={className}
    />
  );
}
