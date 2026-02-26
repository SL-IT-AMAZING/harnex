import { Bot, User, SendHorizonal, Sparkles } from "lucide-react";
import { Button } from "./button";

/*
 * ═══════════════════════════════════════════════════
 *  CHAT PANEL — Mock AI chat interface
 * ═══════════════════════════════════════════════════
 */

interface Message {
  role: "user" | "assistant";
  content: string;
}

const mockMessages: Message[] = [
  {
    role: "user",
    content: "Summarize my meeting notes from today",
  },
  {
    role: "assistant",
    content:
      "Here's a summary of your meeting notes:\n\n• Discussed Q3 roadmap priorities\n• Agreed on design system timeline\n• Action items: update wireframes by Friday",
  },
  {
    role: "user",
    content: "Can you help me draft a follow-up email?",
  },
];

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-2.5 ${isUser ? "flex-row-reverse" : ""}`}>
      {/* avatar */}
      <div
        className={[
          "h-7 w-7 rounded-full shrink-0 flex items-center justify-center",
          isUser
            ? "bg-[var(--color-gray-4)] text-[var(--color-gray-11)]"
            : "bg-gradient-to-br from-[var(--color-accent-9)] to-[var(--color-accent-10)] text-white",
        ].join(" ")}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>

      {/* bubble */}
      <div
        className={[
          "max-w-[80%] px-3 py-2 text-[13px] leading-relaxed",
          "rounded-[var(--radius-lg)]",
          isUser
            ? [
                "bg-gradient-to-b from-[var(--color-accent-9)] to-[color-mix(in_srgb,var(--color-accent-9)_90%,black)]",
                "text-white",
                "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.1)]",
                "rounded-br-[var(--radius-sm)]",
              ].join(" ")
            : [
                "bg-[var(--color-gray-3)]",
                "text-[var(--color-fg)]",
                "border border-[var(--color-border)]",
                "shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_1px_2px_rgba(0,0,0,0.04)]",
                "rounded-bl-[var(--radius-sm)]",
              ].join(" "),
        ].join(" ")}
      >
        <p className="whitespace-pre-line m-0">{message.content}</p>
      </div>
    </div>
  );
}

export function ChatPanel() {
  return (
    <div className="flex flex-col h-full bg-[var(--color-bg)] border-l border-[var(--color-border)]">
      {/* header */}
      <div className="flex items-center gap-2 h-12 px-4 border-b border-[var(--color-border)]">
        <Sparkles size={16} className="text-[var(--color-accent-9)]" />
        <span className="text-sm font-semibold text-[var(--color-fg)]">AI Assistant</span>
      </div>

      {/* messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {mockMessages.map((msg, i) => (
          <MessageBubble key={i} message={msg} />
        ))}
      </div>

      {/* input area */}
      <div className="p-3 border-t border-[var(--color-border)]">
        <div
          className={[
            "flex items-end gap-2",
            "border border-[var(--color-gray-6)]",
            "rounded-[var(--radius-lg)]",
            "bg-[var(--color-bg)]",
            "shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]",
            "px-3 py-2",
            "focus-within:border-[var(--color-accent-8)]",
            "focus-within:shadow-[inset_0_1px_2px_rgba(0,0,0,0.06),0_0_0_2px_var(--color-accent-4)]",
            "transition-all duration-150",
          ].join(" ")}
        >
          <textarea
            placeholder="Ask anything about your notes…"
            rows={1}
            className="flex-1 bg-transparent text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-subtle)] resize-none outline-none min-h-[24px]"
          />
          <Button variant="primary" size="sm" className="shrink-0 h-7 w-7 !p-0">
            <SendHorizonal size={14} />
          </Button>
        </div>
      </div>
    </div>
  );
}
