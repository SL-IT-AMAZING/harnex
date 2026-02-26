import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { TextInput, Textarea, SearchInput } from "../components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import {
  Plus,
  Trash2,
  Settings,
  Download,
  Share2,
  Copy,
  Star,
  Zap,
  ArrowRight,
  Check,
  Eye,
  Sparkles,
} from "lucide-react";

/* ═══════════════════════════════════════════════════
 *  SECTION / SUBSECTION — layout primitives
 * ═══════════════════════════════════════════════════ */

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
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-[var(--color-fg)]">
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

function Subsection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-subtle)]">
        {label}
      </h3>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
 *  COMPONENTS PAGE
 * ═══════════════════════════════════════════════════ */

export function ComponentsPage() {
  return (
    <div className="space-y-16">
      {/* ────────────────────────────────────────────
       *  1. BUTTONS
       * ──────────────────────────────────────────── */}
      <Section
        title="Buttons"
        description="7 variants × 3 sizes. Classic, solid, soft, surface, outline, ghost, and destructive treatments built on Radix Themes."
      >
        {/* ── a) Variant × Size matrix ── */}
        <Subsection label="Variant × Size Matrix">
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="py-3 pr-6 text-left text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-subtle)]">
                      Variant
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-subtle)]">
                      sm
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-subtle)]">
                      md
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-widest text-[var(--color-fg-subtle)]">
                      lg
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      "primary",
                      "solid",
                      "secondary",
                      "surface",
                      "outline",
                      "ghost",
                      "destructive",
                    ] as const
                  ).map((variant) => (
                    <tr
                      key={variant}
                      className="border-b border-[var(--color-border)] last:border-b-0"
                    >
                      <td className="py-3 pr-6 font-mono text-xs text-[var(--color-fg-muted)]">
                        {variant}
                      </td>
                      <td className="py-3 px-4">
                        <Button variant={variant} size="sm">
                          Button
                        </Button>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant={variant} size="md">
                          Button
                        </Button>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant={variant} size="lg">
                          Button
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Subsection>

        {/* ── b) Individual variant sections ── */}

        {/* Primary / Classic */}
        <Subsection label="Primary / Classic">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="sm">
              <Plus size={14} />
              New Note
            </Button>
            <Button variant="primary" size="md">
              <Plus size={16} />
              New Note
            </Button>
            <Button variant="primary" size="lg">
              <Plus size={18} />
              New Note
            </Button>
            <Button variant="primary" size="md" disabled>
              <Plus size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* Solid */}
        <Subsection label="Solid">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="solid" size="sm">
              <Sparkles size={14} />
              Generate
            </Button>
            <Button variant="solid" size="md">
              <Sparkles size={16} />
              Generate
            </Button>
            <Button variant="solid" size="lg">
              <Sparkles size={18} />
              Generate
            </Button>
            <Button variant="solid" size="md" disabled>
              <Sparkles size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* Secondary */}
        <Subsection label="Secondary">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary" size="sm">
              <Settings size={14} />
              Settings
            </Button>
            <Button variant="secondary" size="md">
              <Download size={16} />
              Export
            </Button>
            <Button variant="secondary" size="lg">
              <Share2 size={18} />
              Share
            </Button>
            <Button variant="secondary" size="md" disabled>
              <Settings size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* Surface */}
        <Subsection label="Surface">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="surface" size="sm">
              <Eye size={14} />
              Preview
            </Button>
            <Button variant="surface" size="md">
              <Eye size={16} />
              Preview
            </Button>
            <Button variant="surface" size="lg">
              <Eye size={18} />
              Preview
            </Button>
            <Button variant="surface" size="md" disabled>
              <Eye size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* Outline */}
        <Subsection label="Outline">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm">
              <Copy size={14} />
              Copy
            </Button>
            <Button variant="outline" size="md">
              <Copy size={16} />
              Copy Link
            </Button>
            <Button variant="outline" size="lg">
              <ArrowRight size={18} />
              Continue
            </Button>
            <Button variant="outline" size="md" disabled>
              <Copy size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* Ghost */}
        <Subsection label="Ghost">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="ghost" size="sm">
              <Star size={14} />
              Star
            </Button>
            <Button variant="ghost" size="md">
              <Zap size={16} />
              Quick Action
            </Button>
            <Button variant="ghost" size="lg">
              Learn More
            </Button>
            <Button variant="ghost" size="md" disabled>
              <Star size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* Destructive */}
        <Subsection label="Destructive">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="destructive" size="sm">
              <Trash2 size={14} />
              Delete
            </Button>
            <Button variant="destructive" size="md">
              <Trash2 size={16} />
              Delete Note
            </Button>
            <Button variant="destructive" size="lg">
              <Trash2 size={18} />
              Delete All
            </Button>
            <Button variant="destructive" size="md" disabled>
              <Trash2 size={16} />
              Disabled
            </Button>
          </div>
        </Subsection>

        {/* ── c) Icon-only buttons ── */}
        <Subsection label="Icon-Only Buttons">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="!h-7 !w-7 !p-0">
              <Star size={14} />
            </Button>
            <Button variant="ghost" size="sm" className="!h-7 !w-7 !p-0">
              <Settings size={14} />
            </Button>
            <Button variant="ghost" size="sm" className="!h-7 !w-7 !p-0">
              <Share2 size={14} />
            </Button>
            <Button variant="ghost" size="sm" className="!h-7 !w-7 !p-0">
              <Copy size={14} />
            </Button>
            <Button variant="ghost" size="sm" className="!h-7 !w-7 !p-0">
              <Trash2 size={14} />
            </Button>
          </div>
        </Subsection>

        {/* ── d) Button group composition ── */}
        <Subsection label="Button Group Composition">
          <Card>
            <div className="flex items-center gap-3">
              <Button variant="primary" size="md">
                <Check size={16} />
                Save
              </Button>
              <Button variant="secondary" size="md">
                Cancel
              </Button>
              <Button variant="ghost" size="md">
                <Trash2 size={16} />
                Delete
              </Button>
            </div>
          </Card>
        </Subsection>
      </Section>

      {/* ────────────────────────────────────────────
       *  2. BADGES
       * ──────────────────────────────────────────── */}
      <Section
        title="Badges"
        description="Status indicators, labels, and tags. 6 variants built on Radix Themes Badge."
      >
        {/* All 6 variants */}
        <Subsection label="All Variants">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="surface">Surface</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </Subsection>

        {/* Usage examples in context */}
        <Subsection label="Usage in Context">
          <div className="space-y-4">
            {/* Example 1 */}
            <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-4 py-3">
              <span className="text-sm font-medium text-[var(--color-fg)]">
                Meeting Notes
              </span>
              <Badge variant="accent">Work</Badge>
              <Badge variant="secondary">Draft</Badge>
            </div>

            {/* Example 2 */}
            <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-4 py-3">
              <span className="text-sm font-medium text-[var(--color-fg)]">
                API Reference
              </span>
              <Badge variant="default">Published</Badge>
              <Badge variant="surface">v2.1</Badge>
            </div>

            {/* Example 3 */}
            <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-4 py-3">
              <span className="text-sm font-medium text-[var(--color-fg)]">
                Legacy Code
              </span>
              <Badge variant="destructive">Deprecated</Badge>
              <Badge variant="outline">REST</Badge>
            </div>
          </div>
        </Subsection>
      </Section>

      {/* ────────────────────────────────────────────
       *  3. INPUTS
       * ──────────────────────────────────────────── */}
      <Section
        title="Inputs"
        description="Text fields, textareas, and search inputs. Classic variant with 3 sizes."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left card — Text Input */}
          <Card>
            <CardHeader>
              <CardTitle>Text Input</CardTitle>
              <CardDescription>
                Standard text fields in sm, md, and lg.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Small
                  </label>
                  <TextInput
                    inputSize="sm"
                    placeholder="Small input…"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Medium
                  </label>
                  <TextInput
                    inputSize="md"
                    placeholder="Medium input…"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Large
                  </label>
                  <TextInput
                    inputSize="lg"
                    placeholder="Large input…"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Disabled
                  </label>
                  <TextInput
                    inputSize="md"
                    placeholder="Cannot edit…"
                    disabled
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right card — Textarea & Search */}
          <Card>
            <CardHeader>
              <CardTitle>Textarea &amp; Search</CardTitle>
              <CardDescription>
                Multi-line text and search inputs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Textarea — Medium
                  </label>
                  <Textarea
                    textareaSize="md"
                    placeholder="Write your note…"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Textarea — Large
                  </label>
                  <Textarea
                    textareaSize="lg"
                    placeholder="Long-form content…"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Search — Medium
                  </label>
                  <SearchInput
                    inputSize="md"
                    placeholder="Search notes…"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--color-fg-muted)]">
                    Search — Small
                  </label>
                  <SearchInput
                    inputSize="sm"
                    placeholder="Quick find…"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* ────────────────────────────────────────────
       *  4. SWITCH / TOGGLE
       * ──────────────────────────────────────────── */}
      <Section
        title="Switch / Toggle"
        description="Binary on/off controls. Classic variant with md and sm sizes."
      >
        <Card>
          <div className="divide-y divide-[var(--color-border)]">
            {/* Row 1 — Dark Mode */}
            <div className="flex items-center justify-between py-4 first:pt-0">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[var(--color-fg)]">
                  Dark Mode
                </p>
                <p className="text-xs text-[var(--color-fg-muted)]">
                  Switch between light and dark appearance.
                </p>
              </div>
              <Switch />
            </div>

            {/* Row 2 — AI Suggestions */}
            <div className="flex items-center justify-between py-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[var(--color-fg)]">
                  AI Suggestions
                </p>
                <p className="text-xs text-[var(--color-fg-muted)]">
                  Get intelligent writing suggestions as you type.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            {/* Row 3 — Notifications */}
            <div className="flex items-center justify-between py-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[var(--color-fg)]">
                  Notifications
                </p>
                <p className="text-xs text-[var(--color-fg-muted)]">
                  Receive alerts for shared note updates.
                </p>
              </div>
              <Switch />
            </div>

            {/* Row 4 — Small variant */}
            <div className="flex items-center justify-between py-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[var(--color-fg)]">
                  Small variant
                </p>
                <p className="text-xs text-[var(--color-fg-muted)]">
                  Compact toggle using size=&quot;sm&quot;.
                </p>
              </div>
              <Switch size="sm" defaultChecked />
            </div>

            {/* Row 5 — Disabled */}
            <div className="flex items-center justify-between py-4 last:pb-0">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[var(--color-fg)]">
                  Disabled
                </p>
                <p className="text-xs text-[var(--color-fg-muted)]">
                  This toggle cannot be changed.
                </p>
              </div>
              <Switch disabled defaultChecked />
            </div>
          </div>
        </Card>
      </Section>

      {/* ────────────────────────────────────────────
       *  5. CARDS
       * ──────────────────────────────────────────── */}
      <Section
        title="Cards"
        description="Flexible surface containers with header, content, and footer slots. Surface variant with 3 padding sizes."
      >
        {/* 3-column example cards */}
        <Subsection label="Example Cards">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1 — Getting Started */}
            <Card>
              <CardHeader>
                <CardTitle>Getting Started</CardTitle>
                <CardDescription>
                  Create your first note and explore the editor.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--color-fg-muted)]">
                  Harnex gives you a distraction-free writing space
                  with powerful AI features. Start by creating a new
                  note and discover markdown shortcuts, smart tags,
                  and real-time collaboration.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="primary" size="sm">
                  <Plus size={14} />
                  Create Note
                </Button>
                <Button variant="ghost" size="sm">
                  Learn More
                </Button>
              </CardFooter>
            </Card>

            {/* Card 2 — AI Assistant */}
            <Card>
              <CardHeader>
                <CardTitle>AI Assistant</CardTitle>
                <CardDescription>
                  Your intelligent writing companion.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--color-fg-muted)]">
                  Ask questions, generate summaries, rewrite
                  paragraphs, or brainstorm ideas — all without
                  leaving your note. The AI adapts to your writing
                  style over time.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" size="sm">
                  <Sparkles size={14} />
                  Try AI
                </Button>
              </CardFooter>
            </Card>

            {/* Card 3 — Statistics */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CardTitle>Statistics</CardTitle>
                  <Badge variant="accent">Beta</Badge>
                </div>
                <CardDescription>
                  Your writing activity at a glance.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-[var(--color-fg)]">
                      142
                    </p>
                    <p className="text-xs text-[var(--color-fg-muted)]">
                      Total Notes
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--color-fg)]">
                      28k
                    </p>
                    <p className="text-xs text-[var(--color-fg-muted)]">
                      Words
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--color-accent-11)]">
                      7
                    </p>
                    <p className="text-xs text-[var(--color-fg-muted)]">
                      Day Streak
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--color-fg)]">
                      12
                    </p>
                    <p className="text-xs text-[var(--color-fg-muted)]">
                      AI Chats
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Subsection>

        {/* Padding variants */}
        <Subsection label="Padding Variants">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card padding="sm">
              <p className="text-xs font-mono text-[var(--color-fg-muted)]">
                padding=&quot;sm&quot;
              </p>
              <p className="mt-1 text-sm text-[var(--color-fg)]">
                Compact card with minimal inner spacing. Good for
                dense list items or sidebar widgets.
              </p>
            </Card>
            <Card padding="md">
              <p className="text-xs font-mono text-[var(--color-fg-muted)]">
                padding=&quot;md&quot;
              </p>
              <p className="mt-1 text-sm text-[var(--color-fg)]">
                Default card padding. Works well for most content
                blocks, forms, and general-purpose containers.
              </p>
            </Card>
            <Card padding="lg">
              <p className="text-xs font-mono text-[var(--color-fg-muted)]">
                padding=&quot;lg&quot;
              </p>
              <p className="mt-1 text-sm text-[var(--color-fg)]">
                Spacious card with generous inner padding. Ideal
                for hero sections, featured content, and
                call-to-action blocks.
              </p>
            </Card>
          </div>
        </Subsection>
      </Section>
    </div>
  );
}
