import { TextField, TextArea } from "@radix-ui/themes";
import { Search } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/*
 * ═══════════════════════════════════════════════════
 *  INPUT — Radix Themes TextField / TextArea wrappers
 * ═══════════════════════════════════════════════════
 */

const sizeMap = {
  sm: "1" as const,
  md: "2" as const,
  lg: "3" as const,
};

/* ── Shared props for text fields ── */
interface SharedInputProps {
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  className?: string;
  style?: CSSProperties;
  id?: string;
  name?: string;
  type?: "text" | "search" | "email" | "password" | "tel" | "url" | "number" | "hidden" | "date" | "datetime-local" | "month" | "time" | "week";
  autoFocus?: boolean;
  required?: boolean;
  readOnly?: boolean;
  "aria-label"?: string;
}

/* ── Text Input ── */
interface TextInputProps extends SharedInputProps {
  inputSize?: "sm" | "md" | "lg";
}

export function TextInput({ inputSize = "md", className, ...rest }: TextInputProps) {
  return (
    <TextField.Root
      variant="classic"
      size={sizeMap[inputSize]}
      className={className}
      {...rest}
    />
  );
}

/* ── Textarea ── */
interface TextareaProps {
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onFocus?: React.FocusEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  className?: string;
  style?: CSSProperties;
  id?: string;
  name?: string;
  rows?: number;
  autoFocus?: boolean;
  required?: boolean;
  readOnly?: boolean;
  "aria-label"?: string;
  textareaSize?: "sm" | "md" | "lg";
  children?: ReactNode;
}

export function Textarea({ textareaSize = "md", className, children, ...rest }: TextareaProps) {
  return (
    <TextArea
      variant="classic"
      size={sizeMap[textareaSize]}
      className={className}
      {...rest}
    />
  );
}

/* ── Search Input ── */
interface SearchInputProps extends SharedInputProps {
  inputSize?: "sm" | "md" | "lg";
}

export function SearchInput({ inputSize = "md", className, ...rest }: SearchInputProps) {
  const iconSize = inputSize === "sm" ? 12 : inputSize === "lg" ? 18 : 15;

  return (
    <TextField.Root
      variant="classic"
      size={sizeMap[inputSize]}
      className={className}
      {...rest}
    >
      <TextField.Slot>
        <Search size={iconSize} />
      </TextField.Slot>
    </TextField.Root>
  );
}
