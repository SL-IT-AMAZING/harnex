import { useState } from "react";
import { Sun, Moon, Palette, Layers, Puzzle, Monitor } from "lucide-react";
import { Theme, Tabs } from "@radix-ui/themes";

import { FoundationsPage } from "./pages/FoundationsPage";
import { ComponentsPage } from "./pages/ComponentsPage";
import { PatternsPage } from "./pages/PatternsPage";
import { ScreensPage } from "./pages/ScreensPage";

/*
 * ═══════════════════════════════════════════════════
 *  HARNEX DESIGN SYSTEM — Shell
 * ═══════════════════════════════════════════════════
 *
 * 4-tab navigation:
 *   Foundations  — Color, Typography, Spacing, Radius, Icons
 *   Components  — All individual UI components
 *   Patterns    — Reusable component compositions
 *   Screens     — Full page mock-ups
 */

const TABS = [
  { id: "foundations", label: "Foundations", icon: Palette },
  { id: "components", label: "Components", icon: Layers },
  { id: "patterns", label: "Patterns", icon: Puzzle },
  { id: "screens", label: "Screens", icon: Monitor },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [tab, setTab] = useState<TabId>("foundations");

  const toggleTheme = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <Theme
      accentColor="bronze"
      grayColor="sand"
      radius="medium"
      scaling="100%"
      appearance={theme}
    >
      <div className="min-h-screen bg-[var(--color-bg)] transition-colors duration-300">
        {/* ════════════════ HEADER ════════════════ */}
        <header
          className={[
            "sticky top-0 z-50",
            "bg-[var(--color-bg)]/80 backdrop-blur-xl",
            "border-b border-[var(--color-border)]",
          ].join(" ")}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Top row: brand + toggle */}
            <div className="h-14 flex items-center justify-between">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-accent-9)] to-[var(--color-accent-10)] flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.15)]">
                  <span className="text-sm font-bold text-white">H</span>
                </div>
                <div>
                  <h1 className="text-base font-bold tracking-tight text-[var(--color-fg)] leading-tight">
                    Harnex Design System
                  </h1>
                  <p className="text-[10px] text-[var(--color-fg-subtle)] leading-tight">
                    Bronze · Sand · v0.3
                  </p>
                </div>
              </div>

              {/* Theme toggle */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-[var(--color-fg-muted)]">
                  {theme === "light" ? "Light" : "Dark"}
                </span>
                <button
                  onClick={toggleTheme}
                  className={[
                    "h-8 w-8 flex items-center justify-center",
                    "rounded-[var(--radius-md)]",
                    "bg-gradient-to-b from-[var(--color-gray-1)] to-[var(--color-gray-3)]",
                    "border border-[var(--color-gray-6)]",
                    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.7),inset_0_-1px_0_0_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.08)]",
                    "hover:from-[var(--color-gray-2)] hover:to-[var(--color-gray-4)]",
                    "active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)]",
                    "transition-all duration-150",
                    "cursor-pointer",
                  ].join(" ")}
                  aria-label="Toggle theme"
                >
                  {theme === "light" ? (
                    <Moon size={14} className="text-[var(--color-fg-muted)]" />
                  ) : (
                    <Sun size={14} className="text-[var(--color-fg-muted)]" />
                  )}
                </button>
              </div>
            </div>

            {/* Tab navigation */}
            <Tabs.Root
              value={tab}
              onValueChange={(v) => setTab(v as TabId)}
            >
              <Tabs.List size="2">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <Tabs.Trigger key={id} value={id} className="cursor-pointer">
                    <Icon size={14} />
                    {label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Root>
          </div>
        </header>

        {/* ════════════════ CONTENT ════════════════ */}
        <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          {tab === "foundations" && <FoundationsPage />}
          {tab === "components" && <ComponentsPage />}
          {tab === "patterns" && <PatternsPage theme={theme} setTheme={setTheme} />}
          {tab === "screens" && <ScreensPage />}
        </main>

        {/* ════════════════ FOOTER ════════════════ */}
        <footer className="border-t border-[var(--color-border)] py-6">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-[var(--radius-sm)] bg-gradient-to-br from-[var(--color-accent-9)] to-[var(--color-accent-10)] flex items-center justify-center">
                <span className="text-[9px] font-bold text-white">H</span>
              </div>
              <p className="text-xs text-[var(--color-fg-subtle)]">
                Harnex · Radix Themes · Tailwind v4 · Lucide
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[var(--color-accent-9)]" />
              <span className="text-xs text-[var(--color-fg-subtle)]">v0.3.0</span>
            </div>
          </div>
        </footer>
      </div>
    </Theme>
  );
}
