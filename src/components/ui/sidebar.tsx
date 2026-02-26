import { useState } from "react";
import {
  FileText,
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Trash2,
} from "lucide-react";

interface TreeNode {
  name: string;
  type: "folder" | "note";
  icon?: "trash";
  count?: number;
  children?: TreeNode[];
}

interface SidebarSection {
  label?: string;
  items: TreeNode[];
}

const sidebarData: SidebarSection[] = [
  {
    items: [
      { name: "All Notes", type: "note", count: 42 },
      { name: "Quick Notes", type: "note", count: 12 },
    ],
  },
  {
    label: "iCloud",
    items: [
      { name: "All iCloud", type: "note", count: 339 },
      { name: "Notes", type: "note", count: 289 },
      { name: "Daily TODO", type: "note", count: 8 },
      {
        name: "Projects",
        type: "folder",
        children: [
          { name: "Design System", type: "note", count: 3 },
          { name: "Meeting Notes", type: "note", count: 5 },
          { name: "Research", type: "note", count: 2 },
        ],
      },
      {
        name: "Personal",
        type: "folder",
        children: [
          { name: "Journal", type: "note", count: 4 },
          { name: "Reading List", type: "note", count: 2 },
        ],
      },
      { name: "Shared", type: "note", count: 1 },
    ],
  },
  {
    label: "Recently Deleted",
    items: [
      { name: "Recently Deleted", type: "note", icon: "trash", count: 2 },
    ],
  },
];

function TreeItem({
  node,
  depth = 0,
  activeItem,
  onSelect,
}: {
  node: TreeNode;
  depth?: number;
  activeItem: string;
  onSelect: (name: string) => void;
}) {
  const [open, setOpen] = useState(depth === 0);
  const isFolder = node.type === "folder";
  const isActive = activeItem === node.name;

  return (
    <div>
      <button
        onClick={() => {
          if (isFolder) setOpen(!open);
          onSelect(node.name);
        }}
        className={[
          "w-full flex items-center gap-1.5",
          "h-[30px] text-[13px]",
          "rounded-md",
          "cursor-pointer select-none",
          "transition-colors duration-100",
          isActive
            ? "bg-[var(--color-accent-3)] text-[var(--color-accent-11)]"
            : "text-[var(--color-fg-muted)] hover:bg-[var(--color-gray-3)] hover:text-[var(--color-fg)]",
          "outline-none",
          "focus-visible:ring-2 focus-visible:ring-[var(--color-accent-8)]",
        ].join(" ")}
        style={{
          paddingLeft: `${depth * 20 + 12}px`,
          paddingRight: "10px",
        }}
      >
        {/* chevron or spacer */}
        {isFolder ? (
          open ? (
            <ChevronDown size={12} className="shrink-0 opacity-40" />
          ) : (
            <ChevronRight size={12} className="shrink-0 opacity-40" />
          )
        ) : (
          <span className="w-3 shrink-0" />
        )}

        {/* icon */}
        {isFolder ? (
          open ? (
            <FolderOpen
              size={15}
              className="shrink-0 text-[var(--color-accent-9)]"
            />
          ) : (
            <Folder
              size={15}
              className="shrink-0 text-[var(--color-accent-9)]"
            />
          )
        ) : node.icon === "trash" ? (
          <Trash2
            size={15}
            className="shrink-0 text-[var(--color-fg-subtle)]"
          />
        ) : (
          <FileText size={15} className="shrink-0 opacity-50" />
        )}

        {/* label */}
        <span className="truncate">{node.name}</span>

        {/* count */}
        {node.count != null && (
          <span className="text-[var(--color-fg-subtle)] text-[12px] tabular-nums ml-auto">
            {node.count}
          </span>
        )}
      </button>

      {/* children */}
      {isFolder && open && node.children && (
        <div>
          {node.children.map((child) => (
            <TreeItem
              key={child.name}
              node={child}
              depth={depth + 1}
              activeItem={activeItem}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("Notes");

  return (
    <div
      className="flex flex-col h-full bg-[var(--color-bg-subtle)] relative z-10 rounded-l-xl"
      style={{ boxShadow: "var(--sidebar-shadow)" }}
    >
      {/* tree */}
      <div className="flex-1 overflow-y-auto px-1.5 pb-2 pt-3">
        {sidebarData.map((section, sIdx) => (
          <div key={section.label ?? `section-${sIdx}`}>
            {/* section label */}
            {section.label && (
              <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-fg-subtle)] px-3 pt-4 pb-1">
                {section.label}
              </div>
            )}

            {/* items */}
            {section.items.map((node) => (
              <TreeItem
                key={node.name}
                node={node}
                activeItem={activeItem}
                onSelect={setActiveItem}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
