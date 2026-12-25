"use client";

import { copyText } from "@/lib/copy";

const TOKENS = [
  ["Background", "background"],
  ["Foreground", "foreground"],
  ["Primary", "primary"],
  ["Secondary", "secondary"],
  ["Accent", "accent"],
  ["Destructive", "destructive"],
  ["Muted", "muted"],
  ["Border", "border"],
  ["Input", "input"],
  ["Card", "card"],
  ["Chart 1", "chart-1"],
  ["Chart 2", "chart-2"],
  ["Chart 3", "chart-3"],
  ["Chart 4", "chart-4"],
  ["Chart 5", "chart-5"],
  ["Ring", "ring"],
  ["Sidebar", "sidebar"],
  ["Popover", "popover"],
];

export default function TokenGrid() {
  return (
    <div className="grid grid-cols-2 border-l border-t border-dashed border-primary/20 bg-background/50 sm:grid-cols-3 lg:grid-cols-6">
      {TOKENS.map(([name, token]) => (
        <button
          key={token}
          type="button"
          aria-label={`Copy var(--${token})`}
          onClick={() => copyText(`var(--${token})`, `Copied var(--${token})`)}
          className="group flex cursor-pointer items-start gap-3 border-b border-r border-dashed border-primary/20 p-4 text-left transition-colors hover:bg-primary/5"
        >
          <span
            className="size-11 shrink-0 border border-border shadow-sm transition-transform duration-300 group-hover:scale-105"
            style={{ backgroundColor: `var(--${token})` }}
          />
          <span className="min-w-0 space-y-1">
            <span className="block text-sm font-medium">{name}</span>
            <code className="block truncate font-mono text-[11px] text-muted-foreground">--{token}</code>
          </span>
        </button>
      ))}
    </div>
  );
}
