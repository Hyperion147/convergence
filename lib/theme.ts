"use client";

import { useSyncExternalStore } from "react";
import {
  ConvergenceEngine,
  DEFAULT_THEME_DEFINITION,
  THEME_KEYS,
  THEME_PRESETS,
  formatOklch,
  type ThemeBundle,
  type ThemeDefinition,
  type ThemeMode,
  type ThemePreset,
} from "convergence-ui";

export const MODE_STORAGE_KEY = "theme";

/** Matches the variables in globals.css. */
const SITE_THEME: ThemeDefinition = {
  ...DEFAULT_THEME_DEFINITION,
  layout: { ...DEFAULT_THEME_DEFINITION.layout, radius: "0rem" },
};

/** Shared with the floating editor, so the page and the editor stay in step. */
export const themeEngine = new ConvergenceEngine(SITE_THEME, { autoApply: false });

let snapshot = themeEngine.getDefinition();
themeEngine.subscribe((definition) => {
  snapshot = definition;
});

const subscribeToEngine = (listener: () => void) => themeEngine.subscribe(listener);
const getSnapshot = () => snapshot;
const getServerSnapshot = () => SITE_THEME;

export const useThemeDefinition = (): ThemeDefinition =>
  useSyncExternalStore(subscribeToEngine, getSnapshot, getServerSnapshot);

const fingerprint = ({ light, dark }: ThemeBundle) =>
  [light, dark].flatMap((theme) => THEME_KEYS.map((key) => formatOklch(theme[key], 3))).join();

const PRESET_FINGERPRINTS = THEME_PRESETS.map((preset) => fingerprint(preset.themes));

/** The preset whose colors match, or undefined for a customised theme. */
export const findPreset = (definition: ThemeDefinition): ThemePreset | undefined =>
  THEME_PRESETS[PRESET_FINGERPRINTS.indexOf(fingerprint(definition.themes))];

export const applyPreset = ({ themes, shadows }: ThemePreset) =>
  themeEngine.setDefinition({ ...themeEngine.getDefinition(), themes, shadows });

const subscribeToMode = (listener: () => void) => {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
};

const readMode = (): ThemeMode =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export const useThemeMode = () =>
  useSyncExternalStore<ThemeMode>(subscribeToMode, readMode, () => "light");

export const setThemeMode = (mode: ThemeMode) => {
  document.documentElement.classList.toggle("dark", mode === "dark");
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {
    // Storage can be blocked. The choice then lasts until reload.
  }
};
