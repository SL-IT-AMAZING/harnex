import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../components/ui/card";
import {
  FileText,
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Hash,
  Image,
  Code,
  Bot,
  User,
  SendHorizonal,
  Sparkles,
  Plus,
  Download,
  Trash2,
  Settings,
  Share2,
  Copy,
  Check,
  Star,
  Zap,
  ArrowRight,
  Search,
  Moon,
  Sun,
  Palette,
  Layers,
  Puzzle,
  Monitor,
  Shield,
  Bell,
  Eye,
  BarChart3,
  Type,
  Square,
  Boxes,
  PanelLeft,
} from "lucide-react";
import type { ReactNode, ComponentType } from "react";
import type { LucideProps } from "lucide-react";

/* ═══════════════════════════════════════════════════
 *  FOUNDATIONS PAGE — Design system reference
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

/* ── Color swatch ── */

function Swatch({
  token,
  label,
  size = "md",
}: {
  token: string;
  label: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-10 w-10" : "h-12 w-12";
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`${dim} rounded-lg border border-[var(--color-border)]`}
        style={{ backgroundColor: `var(${token})` }}
      />
      <span className="text-[10px] font-medium text-[var(--color-fg-subtle)] text-center leading-tight">
        {label}
      </span>
    </div>
  );
}

/* ── Color palette card ── */

function PaletteCard({
  title,
  description,
  prefix,
}: {
  title: string;
  description: string;
  prefix: "accent" | "gray" | "red";
}) {
  const steps = Array.from({ length: 12 }, (_, i) => i + 1);
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {steps.slice(0, 6).map((n) => (
            <Swatch
              key={n}
              token={`--color-${prefix}-${n}`}
              label={`${prefix}-${n}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          {steps.slice(6).map((n) => (
            <Swatch
              key={n}
              token={`--color-${prefix}-${n}`}
              label={`${prefix}-${n}`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/* ── Typography row ── */

function TypographyRow({
  label,
  spec,
  className,
  children,
  style,
}: {
  label: string;
  spec: string;
  className: string;
  children: ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className="py-4 border-b border-[var(--color-border)] last:border-b-0">
      <div className="flex items-baseline gap-3 mb-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-11)]">
          {label}
        </span>
        <span className="text-[11px] text-[var(--color-fg-subtle)] font-mono">
          {spec}
        </span>
      </div>
      <div className={`text-[var(--color-fg)] ${className}`} style={style}>
        {children}
      </div>
    </div>
  );
}

/* ── Icon cell ── */

function IconCell({
  icon: Icon,
  name,
}: {
  icon: ComponentType<LucideProps>;
  name: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-[var(--color-bg-muted)] transition-colors">
      <Icon size={20} className="text-[var(--color-fg)]" />
      <span className="text-[10px] text-[var(--color-fg-subtle)] font-medium text-center leading-tight">
        {name}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
 *  MAIN COMPONENT
 * ═══════════════════════════════════════════════════ */

export function FoundationsPage() {
  /* ── Semantic tokens data ── */
  const semanticTokens = [
    { token: "--color-bg", label: "bg" },
    { token: "--color-bg-subtle", label: "bg-subtle" },
    { token: "--color-bg-muted", label: "bg-muted" },
    { token: "--color-surface", label: "surface" },
    { token: "--color-fg", label: "fg" },
    { token: "--color-fg-muted", label: "fg-muted" },
    { token: "--color-fg-subtle", label: "fg-subtle" },
    { token: "--color-border", label: "border" },
  ];

  /* ── Spacing scale ── */
  const spacingValues = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64];

  /* ── Radius scale ── */
  const radii = [
    { token: "--radius-sm", label: "sm" },
    { token: "--radius-md", label: "md" },
    { token: "--radius-lg", label: "lg" },
    { token: "--radius-xl", label: "xl" },
    { token: "--radius-full", label: "full" },
  ];

  /* ── Icons manifest ── */
  const icons: { icon: ComponentType<LucideProps>; name: string }[] = [
    { icon: FileText, name: "FileText" },
    { icon: Folder, name: "Folder" },
    { icon: FolderOpen, name: "FolderOpen" },
    { icon: ChevronRight, name: "ChevronRight" },
    { icon: ChevronDown, name: "ChevronDown" },
    { icon: Hash, name: "Hash" },
    { icon: Image, name: "Image" },
    { icon: Code, name: "Code" },
    { icon: Bot, name: "Bot" },
    { icon: User, name: "User" },
    { icon: SendHorizonal, name: "SendHorizonal" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: Plus, name: "Plus" },
    { icon: Download, name: "Download" },
    { icon: Trash2, name: "Trash2" },
    { icon: Settings, name: "Settings" },
    { icon: Share2, name: "Share2" },
    { icon: Copy, name: "Copy" },
    { icon: Check, name: "Check" },
    { icon: Star, name: "Star" },
    { icon: Zap, name: "Zap" },
    { icon: ArrowRight, name: "ArrowRight" },
    { icon: Search, name: "Search" },
    { icon: Moon, name: "Moon" },
    { icon: Sun, name: "Sun" },
    { icon: Palette, name: "Palette" },
    { icon: Layers, name: "Layers" },
    { icon: Puzzle, name: "Puzzle" },
    { icon: Monitor, name: "Monitor" },
    { icon: Shield, name: "Shield" },
    { icon: Bell, name: "Bell" },
    { icon: Eye, name: "Eye" },
    { icon: BarChart3, name: "BarChart3" },
    { icon: Type, name: "Type" },
    { icon: Square, name: "Square" },
    { icon: Boxes, name: "Boxes" },
    { icon: PanelLeft, name: "PanelLeft" },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page header */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-[var(--color-fg)] tracking-tight">
          Foundations
        </h1>
        <p className="mt-1.5 text-sm text-[var(--color-fg-muted)] max-w-xl leading-relaxed">
          The visual building blocks of Harnex — color, typography, spacing,
          radii, and iconography. Every token maps to a CSS custom property for
          consistent theming across light and dark modes.
        </p>
      </div>

      {/* ─────────────────────────────────────────────
       *  1. COLOR PALETTE
       * ───────────────────────────────────────────── */}
      <Section
        title="Color Palette"
        description="Radix-based scales for accent (Bronze), gray (Sand), and destructive (Red). Each scale has 12 steps from background to high-contrast text."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <PaletteCard
            title="Accent · Bronze"
            description="Primary brand color"
            prefix="accent"
          />
          <PaletteCard
            title="Gray · Sand"
            description="Neutral background & text"
            prefix="gray"
          />
          <PaletteCard
            title="Red · Destructive"
            description="Errors & destructive actions"
            prefix="red"
          />
        </div>

        {/* Semantic tokens */}
        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Semantic Tokens</CardTitle>
              <CardDescription>
                Purpose-driven aliases that adapt to light and dark themes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {semanticTokens.map((t) => (
                  <Swatch key={t.token} token={t.token} label={t.label} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* ─────────────────────────────────────────────
       *  2. TYPOGRAPHY SCALE
       * ───────────────────────────────────────────── */}
      <Section
        title="Typography Scale"
        description="IBM Plex Sans for interface text, IBM Plex Mono for code. Sizes in rem, optimised for 14px base."
      >
        <Card>
          <CardContent className="!mt-0">
            <TypographyRow
              label="h1"
              spec="2.25rem / Bold / tracking-tight"
              className="text-4xl font-bold tracking-tight"
            >
              The quick brown fox
            </TypographyRow>

            <TypographyRow
              label="h2"
              spec="1.875rem / Semibold / tracking-tight"
              className="text-3xl font-semibold tracking-tight"
            >
              Jumps over the lazy dog
            </TypographyRow>

            <TypographyRow
              label="h3"
              spec="1.5rem / Semibold"
              className="text-2xl font-semibold"
            >
              Pack my box with five dozen
            </TypographyRow>

            <TypographyRow
              label="h4"
              spec="1.25rem / Medium"
              className="text-xl font-medium"
            >
              Liquor jugs amazed the crowds
            </TypographyRow>

            <TypographyRow
              label="body"
              spec="0.875rem / Regular"
              className="text-sm font-normal leading-relaxed"
            >
              Harnex is a design-system-first application that pairs Radix
              Themes with custom CSS tokens. Every surface, colour, and radius
              adapts automatically when switching between light and dark
              appearances — no manual overrides needed.
            </TypographyRow>

            <TypographyRow
              label="small"
              spec="0.8125rem / Regular"
              className="font-normal"
              style={{ fontSize: "0.8125rem" }}
            >
              Secondary information lives at this size — timestamps, helper
              text, and metadata that supports without competing.
            </TypographyRow>

            <TypographyRow
              label="label"
              spec="0.75rem / Semibold / Uppercase / tracking-wider"
              className="text-xs font-semibold uppercase tracking-wider"
            >
              SECTION LABEL
            </TypographyRow>

            <TypographyRow
              label="mono"
              spec="IBM Plex Mono / 0.8125rem"
              className="font-mono"
              style={{ fontSize: "0.8125rem" }}
            >
              {`const harnex = createApp({ theme: "bronze" })`}
            </TypographyRow>
          </CardContent>
        </Card>
      </Section>

      {/* ─────────────────────────────────────────────
       *  3. SPACING SCALE
       * ───────────────────────────────────────────── */}
      <Section
        title="Spacing Scale"
        description="A harmonised 4px-based spacing system. Bars are scaled 4× for visibility."
      >
        <Card>
          <CardContent className="!mt-0">
            <div className="flex flex-col gap-3">
              {spacingValues.map((px, i) => (
                <div key={px} className="flex items-center gap-4">
                  <span className="w-10 text-right text-xs font-mono text-[var(--color-fg-subtle)]">
                    {px}px
                  </span>
                  <div
                    className="h-5 rounded"
                    style={{
                      width: `${px * 4}px`,
                      backgroundColor: `var(--color-accent-9)`,
                      opacity: 0.4 + (i / (spacingValues.length - 1)) * 0.6,
                    }}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* ─────────────────────────────────────────────
       *  4. RADIUS SCALE
       * ───────────────────────────────────────────── */}
      <Section
        title="Radius Scale"
        description="Border-radius tokens from subtle rounding to full pills."
      >
        <Card>
          <CardContent className="!mt-0">
            <div className="flex flex-wrap gap-6">
              {radii.map((r) => (
                <div key={r.label} className="flex flex-col items-center gap-2">
                  <div
                    className="h-16 w-16 border-2 border-[var(--color-accent-9)] bg-[var(--color-accent-3)]"
                    style={{ borderRadius: `var(${r.token})` }}
                  />
                  <span className="text-xs font-semibold text-[var(--color-fg-muted)]">
                    {r.label}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--color-fg-subtle)]">
                    {r.token}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* ─────────────────────────────────────────────
       *  5. ICON GALLERY
       * ───────────────────────────────────────────── */}
      <Section
        title="Icon Gallery"
        description="Lucide icons used throughout Harnex, rendered at 20px."
      >
        <Card>
          <CardContent className="!mt-0">
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-1">
              {icons.map((entry) => (
                <IconCell
                  key={entry.name}
                  icon={entry.icon}
                  name={entry.name}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
