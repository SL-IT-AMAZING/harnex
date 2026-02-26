import { useState } from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { TextInput, Textarea } from "../components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import {
  FileText,
  Code2,
  Check,
  ChevronDown,
  Bold,
  Italic,
  Strikethrough,
  Link,
  ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  MoreHorizontal,
  Trash2,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════
 *  Section — reusable wrapper for each pattern showcase
 * ═══════════════════════════════════════════════════════════ */

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--color-gray-12)" }}
        >
          {title}
        </h2>
        {description && (
          <p className="text-sm" style={{ color: "var(--color-gray-9)" }}>
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  Pattern 1 — Form Group
 * ═══════════════════════════════════════════════════════════ */

function FormGroupPattern() {
  return (
    <Section
      title="Form Group"
      description="Composing labels, inputs, helpers, error states, and action rows into realistic form layouts."
    >
      <Card>
        <CardHeader>
          <CardTitle>Create New Note</CardTitle>
          <CardDescription>
            Fill in the details below to create a new note.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-5">
            {/* Title field */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium"
                style={{ color: "var(--color-gray-12)" }}
              >
                Title
              </label>
              <TextInput placeholder="Enter note title..." />
              <span
                className="text-xs"
                style={{ color: "var(--color-gray-9)" }}
              >
                Required. Max 100 characters.
              </span>
            </div>

            {/* Content field */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium"
                style={{ color: "var(--color-gray-12)" }}
              >
                Content
              </label>
              <Textarea placeholder="Start writing..." rows={4} />
              <span
                className="text-xs"
                style={{ color: "var(--color-gray-9)" }}
              >
                Supports markdown formatting.
              </span>
            </div>

            {/* Tags field */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium"
                style={{ color: "var(--color-gray-12)" }}
              >
                Tags
              </label>
              <TextInput placeholder="Add tags..." />
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <Badge variant="accent">Work</Badge>
                <Badge variant="accent">Design</Badge>
                <Badge variant="secondary">Draft</Badge>
                <Button variant="outline" size="sm">
                  + Add Tag
                </Button>
              </div>
            </div>

            {/* Error state example */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium"
                style={{ color: "var(--color-red-11, #e5484d)" }}
              >
                Email
              </label>
              <TextInput
                placeholder="you@example.com"
                className="border-[var(--color-red-7,#f3aeaf)]"
                style={
                  {
                    "--text-field-border-color":
                      "var(--color-red-7, #f3aeaf)",
                  } as React.CSSProperties
                }
              />
              <span
                className="text-xs"
                style={{ color: "var(--color-red-11, #e5484d)" }}
              >
                Please enter a valid email address.
              </span>
            </div>

            {/* Actions row */}
            <div className="flex items-center gap-3 pt-2">
              <Button variant="primary" size="md">
                <Check size={16} className="mr-1.5" />
                Save Note
              </Button>
              <Button variant="secondary" size="md">
                Cancel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  Pattern 2 — Toolbar
 * ═══════════════════════════════════════════════════════════ */

function ToolbarPattern() {
  return (
    <Section
      title="Toolbar"
      description="Icon-only actions, separators, dropdowns, and status badges composed into an editor toolbar."
    >
      <Card className="!bg-[var(--color-gray-2)]">
        <div className="flex items-center gap-1 flex-wrap">
          {/* Text formatting */}
          <Button variant="ghost" size="sm" aria-label="Bold">
            <Bold size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Italic">
            <Italic size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Strikethrough">
            <Strikethrough size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Code">
            <Code2 size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Link">
            <Link size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Image">
            <ImageIcon size={15} />
          </Button>

          {/* Separator */}
          <div
            className="w-px h-5 mx-1"
            style={{ backgroundColor: "var(--color-gray-6)" }}
          />

          {/* Heading dropdown */}
          <Button variant="ghost" size="sm">
            Heading 1
            <ChevronDown size={14} className="ml-1 opacity-60" />
          </Button>

          {/* Separator */}
          <div
            className="w-px h-5 mx-1"
            style={{ backgroundColor: "var(--color-gray-6)" }}
          />

          {/* Alignment */}
          <Button variant="ghost" size="sm" aria-label="Align left">
            <AlignLeft size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Align center">
            <AlignCenter size={15} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Align right">
            <AlignRight size={15} />
          </Button>

          {/* Separator */}
          <div
            className="w-px h-5 mx-1"
            style={{ backgroundColor: "var(--color-gray-6)" }}
          />

          {/* Status badge */}
          <Badge variant="surface">Markdown</Badge>
        </div>
      </Card>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  Pattern 3 — List Item
 * ═══════════════════════════════════════════════════════════ */

const listItems = [
  {
    icon: FileText,
    title: "Meeting Notes",
    description: "Updated 2 hours ago",
    badge: { label: "Work", variant: "accent" as const },
    time: "2:30 PM",
    active: true,
  },
  {
    icon: FileText,
    title: "Project Roadmap",
    description: "Q3 planning document",
    badge: { label: "Planning", variant: "surface" as const },
    time: "Yesterday",
    active: false,
  },
  {
    icon: Code2,
    title: "API Reference",
    description: "REST endpoints documentation",
    badge: { label: "Published", variant: "default" as const },
    time: "Jan 12",
    active: false,
  },
  {
    icon: FileText,
    title: "Journal Entry",
    description: "Personal reflection and ideas",
    badge: { label: "Personal", variant: "secondary" as const },
    time: "Jan 10",
    active: false,
  },
];

function ListItemPattern() {
  return (
    <Section
      title="List Item"
      description="Rows with icons, metadata, badges, and actions — suitable for file lists, note lists, or any collection."
    >
      <Card padding="none">
        <div className="flex flex-col">
          {listItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3 py-3 px-4 transition-colors cursor-pointer hover:bg-[var(--color-gray-3)] ${
                  item.active ? "bg-[var(--color-accent-3)]" : ""
                }`}
                style={
                  i < listItems.length - 1
                    ? {
                        borderBottom:
                          "1px solid var(--color-gray-6)",
                      }
                    : undefined
                }
              >
                {/* Left: icon + text */}
                <div
                  className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-md"
                  style={{ backgroundColor: "var(--color-gray-3)" }}
                >
                  <Icon
                    size={16}
                    style={{ color: "var(--color-gray-11)" }}
                  />
                </div>

                <div className="flex flex-col min-w-0 flex-1">
                  <span
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--color-gray-12)" }}
                  >
                    {item.title}
                  </span>
                  <span
                    className="text-xs truncate"
                    style={{ color: "var(--color-gray-9)" }}
                  >
                    {item.description}
                  </span>
                </div>

                {/* Right: badge + time + action */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <Badge variant={item.badge.variant}>
                    {item.badge.label}
                  </Badge>
                  <span
                    className="text-xs whitespace-nowrap"
                    style={{ color: "var(--color-gray-9)" }}
                  >
                    {item.time}
                  </span>
                  <Button variant="ghost" size="sm" aria-label="More options">
                    <MoreHorizontal size={15} />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  Pattern 4 — Dialog / Modal (Static Mock)
 * ═══════════════════════════════════════════════════════════ */

function DialogPattern() {
  return (
    <Section
      title="Dialog / Modal"
      description="A static mock of a confirmation dialog — illustrating overlay, card, copy, and action layout."
    >
      <Card padding="none">
        {/* Simulated dimmed overlay */}
        <div
          className="relative flex items-center justify-center rounded-xl py-16 px-4"
          style={{ backgroundColor: "var(--color-gray-3)" }}
        >
          {/* Dark scrim hint */}
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              backgroundColor: "var(--color-gray-a4, rgba(0,0,0,0.12))",
            }}
          />

          {/* Dialog card */}
          <div
            className="relative z-10 w-full max-w-md rounded-xl p-6 shadow-lg flex flex-col gap-4"
            style={{
              backgroundColor: "var(--color-gray-1)",
              border: "1px solid var(--color-gray-6)",
            }}
          >
            <div className="flex flex-col gap-1.5">
              <h3
                className="text-base font-bold"
                style={{ color: "var(--color-gray-12)" }}
              >
                Delete Note?
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-gray-11)" }}
              >
                This action cannot be undone. This will permanently delete
                &lsquo;Meeting Notes&rsquo; and all associated data.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="secondary" size="md">
                Cancel
              </Button>
              <Button variant="destructive" size="md">
                <Trash2 size={15} className="mr-1.5" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  Pattern 5 — Empty State
 * ═══════════════════════════════════════════════════════════ */

function EmptyStatePattern() {
  return (
    <Section
      title="Empty State"
      description="A centered placeholder shown when a collection has no items — guiding users toward their first action."
    >
      <Card>
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          {/* Large muted icon area */}
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 80,
              height: 80,
              backgroundColor: "var(--color-gray-3)",
            }}
          >
            <FileText
              size={48}
              strokeWidth={1.25}
              style={{ color: "var(--color-gray-7)" }}
            />
          </div>

          <div className="flex flex-col items-center gap-1.5 max-w-sm text-center">
            <h3
              className="text-lg font-semibold"
              style={{ color: "var(--color-gray-12)" }}
            >
              No notes yet
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--color-gray-9)" }}
            >
              Create your first note to get started. Your notes are stored
              locally and never leave your device.
            </p>
          </div>

          <Button variant="primary" size="md">
            + Create Note
          </Button>
        </div>
      </Card>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  Pattern 6 — Settings Row
 * ═══════════════════════════════════════════════════════════ */

function SettingsRowPattern({
  theme,
  setTheme,
}: {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
}) {
  const [fontSize, setFontSize] = useState<"Small" | "Medium" | "Large">(
    "Medium",
  );
  const [exportFormat, setExportFormat] = useState<"Markdown" | "JSON">(
    "Markdown",
  );

  const rows: {
    label: string;
    description: string;
    control: React.ReactNode;
  }[] = [
    {
      label: "Dark Mode",
      description: "Toggle between light and dark themes",
      control: (
        <Switch
          checked={theme === "dark"}
          onCheckedChange={(c) => setTheme(c ? "dark" : "light")}
        />
      ),
    },
    {
      label: "Auto-save",
      description: "Automatically save notes while editing",
      control: <Switch defaultChecked />,
    },
    {
      label: "AI Suggestions",
      description: "Show AI-powered writing suggestions inline",
      control: <Switch defaultChecked />,
    },
    {
      label: "Notification Sound",
      description: "Play a sound for notifications",
      control: <Switch />,
    },
    {
      label: "Default Font Size",
      description: "Set the base font size for the editor",
      control: (
        <div className="flex items-center gap-1">
          {(["Small", "Medium", "Large"] as const).map((s) => (
            <Button
              key={s}
              variant={fontSize === s ? "primary" : "surface"}
              size="sm"
              onClick={() => setFontSize(s)}
            >
              {s}
            </Button>
          ))}
        </div>
      ),
    },
    {
      label: "Export Format",
      description: "Choose default export format",
      control: (
        <div className="flex items-center gap-1">
          {(["Markdown", "JSON"] as const).map((f) => (
            <Button
              key={f}
              variant={exportFormat === f ? "primary" : "outline"}
              size="sm"
              onClick={() => setExportFormat(f)}
            >
              {f}
            </Button>
          ))}
        </div>
      ),
    },
  ];

  return (
    <Section
      title="Settings Row"
      description="Label-description pairs with right-aligned controls — switches, segmented buttons, and toggles."
    >
      <Card>
        <div className="flex flex-col">
          {rows.map((row, i) => (
            <div key={row.label}>
              <div className="flex items-center justify-between gap-6 py-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--color-gray-12)" }}
                  >
                    {row.label}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-gray-9)" }}
                  >
                    {row.description}
                  </span>
                </div>
                <div className="flex-shrink-0">{row.control}</div>
              </div>
              {i < rows.length - 1 && (
                <div
                  className="h-px"
                  style={{ backgroundColor: "var(--color-gray-6)" }}
                />
              )}
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════
 *  PatternsPage — top-level export
 * ═══════════════════════════════════════════════════════════ */

export function PatternsPage({
  theme,
  setTheme,
}: {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
}) {
  return (
    <div className="flex flex-col gap-12 max-w-3xl">
      <div className="flex flex-col gap-1">
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--color-gray-12)" }}
        >
          Patterns
        </h1>
        <p className="text-sm" style={{ color: "var(--color-gray-9)" }}>
          Reusable UI compositions built from the core component primitives.
          Each pattern demonstrates how components combine in real-world
          contexts.
        </p>
      </div>

      <FormGroupPattern />
      <ToolbarPattern />
      <ListItemPattern />
      <DialogPattern />
      <EmptyStatePattern />
      <SettingsRowPattern theme={theme} setTheme={setTheme} />
    </div>
  );
}
