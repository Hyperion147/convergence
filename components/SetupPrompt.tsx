"use client";

import { useMemo } from "react";
import { CopyButton } from "@/components/CopyButton";
import { createSetupPrompt } from "@/lib/setup-prompt";
import { findPreset, useThemeDefinition } from "@/lib/theme";

const COPIED_MESSAGE = "Prompt copied. Paste it into your coding agent.";

/** Builds the prompt from the theme on the page. The default theme means "keep yours". */
const useSetupPrompt = () => {
  const definition = useThemeDefinition();
  return useMemo(() => {
    const preset = findPreset(definition);
    if (preset?.id === "default") {
      return { prompt: createSetupPrompt(), themeName: null };
    }
    const name = preset?.name ?? "Custom";
    return { prompt: createSetupPrompt({ name, definition }), themeName: name };
  }, [definition]);
};

export function CopyPromptButton({ className }: { className?: string }) {
  const { prompt } = useSetupPrompt();
  return (
    <CopyButton text={prompt} message={COPIED_MESSAGE} copiedLabel="Prompt copied" className={className}>
      Copy prompt
    </CopyButton>
  );
}

export function SetupPromptPanel() {
  const { prompt, themeName } = useSetupPrompt();

  return (
    <div className="mt-8 border border-border bg-card text-card-foreground shadow-sm">
      <div className="flex flex-col gap-4 border-b border-border bg-primary/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="font-semibold">Setup prompt</h3>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {themeName ? (
              <>
                Installs Convergence with the <strong className="text-foreground">{themeName}</strong> theme.
              </>
            ) : (
              "Installs Convergence and keeps your project's colors. Pick a preset to include it."
            )}
          </p>
        </div>
        <CopyPromptButton className="flex shrink-0 cursor-pointer items-center justify-center gap-2 bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 active:scale-95" />
      </div>
      <pre
        data-lenis-prevent
        tabIndex={0}
        aria-label="Setup prompt text"
        className="max-h-80 overflow-auto whitespace-pre-wrap p-5 font-mono text-xs leading-relaxed text-muted-foreground"
      >
        {prompt}
      </pre>
    </div>
  );
}
