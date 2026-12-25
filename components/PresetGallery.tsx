"use client";

import { Check } from "lucide-react";
import { THEME_PRESETS, formatOklch, type ThemeConfig } from "convergence-ui";
import { playClickSound } from "@/components/ClickSound";
import { applyPreset, findPreset, useThemeDefinition } from "@/lib/theme";

const SWATCHES = ["primary", "accent", "chart-2", "chart-3"] as const;

function Preview({ theme }: { theme: ThemeConfig }) {
  return (
    <div className="flex-1 p-3" style={{ backgroundColor: formatOklch(theme.background) }}>
      <div className="mb-2 h-1.5 w-3/4" style={{ backgroundColor: formatOklch(theme.foreground) }} />
      <div className="mb-3 h-1 w-full" style={{ backgroundColor: formatOklch(theme["muted-foreground"]) }} />
      <div className="grid grid-cols-2 gap-1">
        {SWATCHES.map((key) => (
          <div key={key} className="h-4" style={{ backgroundColor: formatOklch(theme[key]) }} />
        ))}
      </div>
    </div>
  );
}

export default function PresetGallery() {
  const active = findPreset(useThemeDefinition());

  return (
    <div className="grid grid-cols-2 border-l border-t border-dashed border-primary/20 sm:grid-cols-3 lg:grid-cols-5">
      {THEME_PRESETS.map((preset) => {
        const isActive = preset.id === active?.id;
        return (
          <button
            key={preset.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => {
              playClickSound();
              applyPreset(preset);
            }}
            className={`group cursor-pointer border-b border-r border-dashed border-primary/20 p-4 text-left transition-colors hover:bg-primary/5 ${isActive ? "bg-primary/5" : ""}`}
          >
            <div className="flex overflow-hidden border border-border transition-transform duration-300 group-hover:-translate-y-0.5">
              <Preview theme={preset.themes.light} />
              <Preview theme={preset.themes.dark} />
            </div>
            <span className="mt-3 flex items-center justify-between text-sm font-medium">
              {preset.name}
              {isActive && <Check className="size-4 text-primary" />}
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">{preset.description}</span>
          </button>
        );
      })}
    </div>
  );
}
