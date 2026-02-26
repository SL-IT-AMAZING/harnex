import { useState, type ReactNode } from "react";
import { Sidebar } from "../components/ui/sidebar";
import { ChatPanel } from "../components/ui/chat-panel";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { TextInput } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { Card } from "../components/ui/card";
import {
  Star,
  Share2,
  Settings,
  Check,
  FileText,
  Plus,
  Download,
  X,
} from "lucide-react";

/* ═══════════════════════════════════════════════════
 *  SCREENS PAGE — Full realistic screen mock-ups
 * ═══════════════════════════════════════════════════ */

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-14">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[var(--color-fg)] tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

/* ── Settings nav item ── */

function SettingsNavItem({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={[
        "py-2 px-3 text-[13px] rounded-[var(--radius-sm)] cursor-pointer transition-colors duration-100",
        active
          ? "bg-[var(--color-accent-3)] text-[var(--color-accent-11)] font-medium"
          : "text-[var(--color-fg-muted)] hover:bg-[var(--color-gray-3)] hover:text-[var(--color-fg)]",
      ].join(" ")}
    >
      {label}
    </div>
  );
}

/* ── Setting row ── */

function SettingRow({
  label,
  description,
  children,
  last = false,
}: {
  label: string;
  description: string;
  children: ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={[
        "flex items-center justify-between gap-6 py-5",
        last ? "" : "border-b border-[var(--color-border)]",
      ].join(" ")}
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-[var(--color-fg)]">
          {label}
        </span>
        <span className="text-xs text-[var(--color-fg-subtle)]">
          {description}
        </span>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
 *  NOTE TAB DATA & CONTENT
 * ═══════════════════════════════════════════════════ */

interface NoteTab {
  id: string;
  title: string;
  badge?: string;
}

const INITIAL_TABS: NoteTab[] = [
  { id: "meeting-notes", title: "Meeting Notes", badge: "Draft" },
  { id: "quick-notes", title: "Quick Notes" },
  { id: "api-design", title: "API Design" },
];

function NoteContent({ tabId }: { tabId: string }) {
  if (tabId === "meeting-notes") {
    return (
      <>
        <h1 className="text-3xl font-bold text-[var(--color-fg)] tracking-tight">
          Meeting Notes
        </h1>
        <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">
          January 15, 2026 · 2:30 PM
        </p>

        <p className="mt-5 text-sm leading-relaxed text-[var(--color-fg-muted)]">
          Discussed the Q3 roadmap priorities with the product and engineering
          leads. We agreed to focus on three key areas: improving onboarding
          flow, shipping the collaborative editing feature, and hardening the
          design system for external adoption.
        </p>

        <div className="mt-5 bg-[var(--color-accent-2)] border border-[var(--color-accent-5)] rounded-[var(--radius-md)] p-3">
          <div className="flex items-center gap-2 mb-1">
            <Check size={14} className="text-[var(--color-accent-11)]" />
            <span className="text-xs font-semibold text-[var(--color-accent-11)]">
              Action Item
            </span>
          </div>
          <p className="text-sm text-[var(--color-accent-12)]">
            Update wireframes by Friday
          </p>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[var(--color-fg-muted)]">
          The team also discussed component library adoption metrics. Usage has
          grown 40% since Q2 — most teams now pull from the shared Radix-based
          primitives rather than building bespoke UI elements.
        </p>

        <blockquote className="mt-5 border-l-2 border-[var(--color-gray-6)] pl-4 italic text-sm text-[var(--color-fg-subtle)]">
          &ldquo;Developer experience is the product. If it takes more than two
          clicks to build a standard form, we&rsquo;ve already failed.&rdquo;
        </blockquote>
      </>
    );
  }

  if (tabId === "quick-notes") {
    return (
      <>
        <h1 className="text-3xl font-bold text-[var(--color-fg)] tracking-tight">
          Quick Notes
        </h1>
        <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">
          January 14, 2026 · 10:00 AM
        </p>

        <p className="mt-5 text-sm leading-relaxed text-[var(--color-fg-muted)]">
          Random ideas and thoughts captured on the fly.
        </p>

        <ul className="mt-4 space-y-2.5">
          {[
            "Research tab-based UIs in Obsidian and Notion",
            "Consider virtualized rendering for large note lists",
            "Design token audit — some gray shades look off in dark mode",
            "Add drag-to-reorder for editor tabs",
            "Explore keyboard shortcut system for power users",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--color-fg-muted)]">
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[var(--color-gray-7)] shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-5 bg-[var(--color-gray-2)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-3">
          <p className="text-xs font-mono text-[var(--color-fg-muted)]">
            npm install @radix-ui/react-tabs
          </p>
        </div>
      </>
    );
  }

  if (tabId === "api-design") {
    return (
      <>
        <h1 className="text-3xl font-bold text-[var(--color-fg)] tracking-tight">
          API Design
        </h1>
        <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">
          January 13, 2026 · 3:15 PM
        </p>

        <h2 className="mt-6 text-base font-semibold text-[var(--color-fg)]">
          Endpoints
        </h2>

        <div className="mt-3 space-y-2">
          {[
            { method: "GET", path: "/api/notes", desc: "List all notes" },
            { method: "POST", path: "/api/notes", desc: "Create a note" },
            { method: "PATCH", path: "/api/notes/:id", desc: "Update note" },
            { method: "DELETE", path: "/api/notes/:id", desc: "Delete note" },
          ].map((ep) => (
            <div key={ep.path} className="flex items-center gap-3 text-sm">
              <span className="text-[11px] font-mono font-semibold text-[var(--color-accent-11)] bg-[var(--color-accent-2)] px-1.5 py-0.5 rounded w-[52px] text-center shrink-0">
                {ep.method}
              </span>
              <span className="font-mono text-xs text-[var(--color-fg)]">
                {ep.path}
              </span>
              <span className="text-[var(--color-fg-subtle)] text-xs">
                — {ep.desc}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[var(--color-fg-muted)]">
          All endpoints return JSON. Auth via Bearer token in the Authorization
          header. Rate limited to 100 req/min per user.
        </p>

        <div className="mt-5 bg-[var(--color-accent-2)] border border-[var(--color-accent-5)] rounded-[var(--radius-md)] p-3">
          <div className="flex items-center gap-2 mb-1">
            <Check size={14} className="text-[var(--color-accent-11)]" />
            <span className="text-xs font-semibold text-[var(--color-accent-11)]">
              Next Steps
            </span>
          </div>
          <p className="text-sm text-[var(--color-accent-12)]">
            Add pagination support — cursor-based, not offset
          </p>
        </div>
      </>
    );
  }

  // Untitled / new tab
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <FileText
        size={36}
        className="text-[var(--color-fg-subtle)]"
        strokeWidth={1.25}
      />
      <p className="mt-3 text-sm font-medium text-[var(--color-fg)]">
        New Note
      </p>
      <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">
        Start typing to begin
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
 *  MAIN COMPONENT
 * ═══════════════════════════════════════════════════ */

export function ScreensPage() {
  const [tabs, setTabs] = useState<NoteTab[]>(INITIAL_TABS);
  const [activeTabId, setActiveTabId] = useState("meeting-notes");

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  function closeTab(id: string) {
    if (tabs.length === 1) return;
    const next = tabs.filter((t) => t.id !== id);
    setTabs(next);
    if (activeTabId === id) setActiveTabId(next[0].id);
  }

  function addTab() {
    const id = `new-${Date.now()}`;
    setTabs((prev) => [...prev, { id, title: "Untitled" }]);
    setActiveTabId(id);
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page header */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-[var(--color-fg)] tracking-tight">
          Screens
        </h1>
        <p className="mt-1.5 text-sm text-[var(--color-fg-muted)] max-w-xl leading-relaxed">
          Full realistic screen mock-ups showing how Harnex components compose
          into complete application views — from the main editor to settings and
          empty states.
        </p>
      </div>

      {/* ─────────────────────────────────────────────
       *  1. MAIN APP — 3-PANEL LAYOUT
       * ───────────────────────────────────────────── */}
      <Section
        title="Main App — 3-Panel Layout"
        description="The primary Harnex interface showing the sidebar file tree, tabbed rich text editor, and AI chat assistant side by side."
      >
        <Card padding="none" className="overflow-clip">
          <div className="flex h-[520px]">
            {/* Left: Sidebar */}
            <div className="w-56 shrink-0">
              <Sidebar />
            </div>

            {/* Center: Tabbed Editor */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* ── Tab bar ── */}
              <div className="flex items-end h-9 bg-[var(--color-bg-subtle)] shrink-0 px-1">
                {/* Scrollable tab list */}
                <div className="flex items-end gap-0.5 flex-1 min-w-0 h-full overflow-x-auto">
                  {tabs.map((tab) => {
                    const isActive = tab.id === activeTabId;
                    return (
                      <div
                        key={tab.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveTabId(tab.id)}
                        className={[
                          "group flex items-center gap-1.5 px-2.5 h-[27px] min-w-0 max-w-[150px] text-[12px] rounded-t-md cursor-pointer shrink-0 select-none transition-colors border",
                          isActive
                            ? "bg-[var(--color-bg)] border-[var(--color-border)] text-[var(--color-fg)] font-medium -mb-px relative z-[1]"
                            : "border-transparent text-[var(--color-fg-muted)] hover:bg-[var(--color-gray-3)] hover:text-[var(--color-fg)]",
                        ].join(" ")}
                        style={isActive ? { borderBottomColor: "var(--color-bg)" } : {}}
                      >
                        <FileText size={11} className="shrink-0 opacity-50" />
                        <span className="truncate">{tab.title}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            closeTab(tab.id);
                          }}
                          className={[
                            "ml-0.5 shrink-0 w-[14px] h-[14px] flex items-center justify-center rounded hover:bg-[var(--color-gray-4)] text-[var(--color-fg-subtle)] transition-opacity",
                            isActive
                              ? "opacity-40 hover:opacity-100"
                              : "opacity-0 group-hover:opacity-60 hover:!opacity-100",
                          ].join(" ")}
                        >
                          <X size={9} />
                        </button>
                      </div>
                    );
                  })}

                  {/* New tab button */}
                  <button
                    onClick={addTab}
                    className="flex items-center justify-center w-5 h-5 mx-1 self-end mb-1 rounded hover:bg-[var(--color-gray-3)] text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)] transition-colors shrink-0"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                {/* Right: action buttons */}
                <div className="flex items-center gap-0.5 pb-1 shrink-0">
                  {activeTab.badge && (
                    <Badge variant="secondary" className="mr-1">
                      {activeTab.badge}
                    </Badge>
                  )}
                  <Button variant="ghost" size="sm">
                    <Star size={13} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 size={13} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Settings size={13} />
                  </Button>
                </div>
              </div>

              {/* Editor content */}
              <div className="flex-1 p-8 overflow-y-auto">
                <NoteContent tabId={activeTab.id} />
              </div>
            </div>

            {/* Right: Chat Panel */}
            <div className="w-72 shrink-0 border-l border-[var(--color-border)]/50">
              <ChatPanel />
            </div>
          </div>
        </Card>
      </Section>

      {/* ─────────────────────────────────────────────
       *  2. SETTINGS SCREEN
       * ───────────────────────────────────────────── */}
      <Section
        title="Settings Screen"
        description="A full settings interface with left navigation and a form-based content area for configuring the application."
      >
        <Card padding="none" className="overflow-clip">
          <div className="flex h-[520px]">
            {/* Left: Settings Nav */}
            <div className="w-48 shrink-0 bg-[var(--color-bg-subtle)] relative z-10 flex flex-col" style={{ boxShadow: 'var(--sidebar-shadow)' }}>
              {/* Nav header */}
              <div className="flex items-center h-12 px-4 border-b border-[var(--color-border)]">
                <span className="text-sm font-semibold text-[var(--color-fg)]">
                  Settings
                </span>
              </div>
              {/* Nav items */}
              <div className="flex flex-col gap-0.5 p-2">
                <SettingsNavItem label="General" active />
                <SettingsNavItem label="Appearance" />
                <SettingsNavItem label="Editor" />
                <SettingsNavItem label="AI Assistant" />
                <SettingsNavItem label="Storage" />
                <SettingsNavItem label="About" />
              </div>
            </div>

            {/* Right: Settings Content */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Content header */}
              <div className="flex items-center h-12 px-6 border-b border-[var(--color-border)]">
                <span className="text-sm font-semibold text-[var(--color-fg)]">
                  General
                </span>
              </div>

              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <SettingRow
                  label="App Language"
                  description="Choose the interface language"
                >
                  <Button variant="surface" size="sm">
                    English (US)
                  </Button>
                </SettingRow>

                <SettingRow
                  label="Dark Mode"
                  description="Toggle dark theme"
                >
                  <Switch defaultChecked />
                </SettingRow>

                <SettingRow
                  label="Auto-save"
                  description="Save notes automatically"
                >
                  <Switch defaultChecked />
                </SettingRow>

                <SettingRow
                  label="Auto-save Interval"
                  description="How often to auto-save"
                >
                  <div className="flex gap-1">
                    <Button variant="surface" size="sm">
                      5s
                    </Button>
                    <Button variant="primary" size="sm">
                      10s
                    </Button>
                    <Button variant="surface" size="sm">
                      30s
                    </Button>
                  </div>
                </SettingRow>

                <SettingRow
                  label="Default Note Location"
                  description="Where new notes are created"
                >
                  <TextInput
                    inputSize="sm"
                    value="~/Documents/Harnex/notes"
                    readOnly
                    className="w-56"
                  />
                </SettingRow>

                <SettingRow
                  label="Notification Sound"
                  description="Play sound on events"
                  last
                >
                  <Switch />
                </SettingRow>

                {/* Bottom actions */}
                <div className="flex items-center gap-3 pt-6">
                  <Button variant="primary">Save Changes</Button>
                  <Button variant="ghost">Reset to Defaults</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      {/* ─────────────────────────────────────────────
       *  3. EMPTY STATE SCREEN
       * ───────────────────────────────────────────── */}
      <Section
        title="Empty State Screen"
        description="What the app looks like when no note is selected — guiding users to create or pick a note."
      >
        <Card padding="none" className="overflow-clip">
          <div className="flex h-[520px]">
            {/* Left: Sidebar */}
            <div className="w-56 shrink-0">
              <Sidebar />
            </div>

            {/* Right: Empty state */}
            <div className="flex-1 flex flex-col items-center justify-center">
              {/* Icon circle */}
              <div className="h-20 w-20 rounded-full bg-[var(--color-gray-3)] flex items-center justify-center">
                <FileText
                  size={48}
                  className="text-[var(--color-fg-subtle)]"
                  strokeWidth={1.25}
                />
              </div>

              <h2 className="mt-5 text-lg font-semibold text-[var(--color-fg)]">
                Select a note
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-fg-muted)] max-w-sm text-center leading-relaxed">
                Choose a note from the sidebar to start editing, or create a new
                one.
              </p>

              {/* Action buttons */}
              <div className="flex items-center gap-3 mt-6">
                <Button variant="primary">
                  <Plus size={15} className="mr-1.5" />
                  New Note
                </Button>
                <Button variant="outline">
                  <Download size={15} className="mr-1.5" />
                  Import
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </Section>
    </div>
  );
}
