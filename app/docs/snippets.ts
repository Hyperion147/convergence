export const editor = `"use client";

import { Convergence } from "convergence-ui";

export function ThemeEditor() {
  if (process.env.NODE_ENV !== "development") return null;
  return <Convergence />;
}`;

export const engine = `import {
  ConvergenceEngine,
  DEFAULT_THEME_DEFINITION,
} from "convergence-ui/core";

const engine = new ConvergenceEngine(DEFAULT_THEME_DEFINITION, {
  autoApply: false,
});

engine.setOklch("primary", { l: 0.64, c: 0.18, h: 262 }, { mode: "light" });
engine.setTypography({ fontSans: "Inter, sans-serif" });

const css = engine.export("tailwind-v4");`;

export const ssr = `import {
  ConvergenceThemeStyle,
  DEFAULT_THEME_DEFINITION,
} from "convergence-ui/core";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <ConvergenceThemeStyle definition={DEFAULT_THEME_DEFINITION} />
      </head>
      <body>{children}</body>
    </html>
  );
}`;

export const sharedEngine = `"use client";

import {
  Convergence,
  ConvergenceEngine,
  DEFAULT_THEME_DEFINITION,
} from "convergence-ui";

const engine = new ConvergenceEngine(DEFAULT_THEME_DEFINITION, {
  autoApply: false,
});

export function ThemeControls() {
  return (
    <>
      <Convergence engine={engine} />
      <button onClick={() => engine.setLayout({ radius: "0" })}>
        Square corners
      </button>
    </>
  );
}`;

export const presets = `import {
  DEFAULT_THEME_DEFINITION,
  THEME_PRESETS,
} from "convergence-ui/core";

const { themes, shadows } = THEME_PRESETS.find(({ id }) => id === "tidepool")!;
const definition = { ...DEFAULT_THEME_DEFINITION, themes, shadows };`;

export const generate = `import { convertHexToOklch, generateTheme } from "convergence-ui/core";

const { light, dark } = generateTheme(convertHexToOklch("#3b82f6"), {
  harmony: "triadic", // or "monochromatic", "analogous", "complementary"
});`;

export const themeShape = `import type { ThemeDefinition } from "convergence-ui/core";

const theme: ThemeDefinition = {
  themes: {
    light: { /* semantic OKLCH tokens */ },
    dark: { /* semantic OKLCH tokens */ },
  },
  typography: {
    fontSans: "Inter, sans-serif",
    fontSerif: "Georgia, serif",
    fontMono: '"JetBrains Mono", monospace',
    letterSpacing: "0px",
  },
  layout: {
    radius: "0.75rem",
    borderWidth: "1px",
    borderStyle: "solid",
  },
  shadows: {
    "shadow-color": { l: 0, c: 0, h: 0, a: 1 },
    "shadow-sm": "0 1px 3px 0px oklch(0 0 0 / 0.10)",
    // shadow-2xs, shadow-xs, shadow, shadow-md, shadow-lg, shadow-xl, shadow-2xl
  },
};`;

export const importExport = `engine.export("tailwind-v4", { includeComments: true });
engine.export("css", { minify: true });

engine.import(\`
  :root {
    --background: oklch(0.98 0 0);
    --foreground: oklch(0.14 0.01 260);
  }

  .dark {
    --background: oklch(0.10 0 0);
    --foreground: oklch(0.96 0 0);
  }
\`);

engine.import(jsonSource, "json"); // or "auto" to detect the format`;

export const component = `<button data-convergence-component="button">Save</button>

engine.setOklch(
  "primary",
  { l: 0.6, c: 0.2, h: 30 },
  { mode: "light", component: "button" },
);`;

export const validation = `import {
  DEFAULT_THEME_DEFINITION,
  fixThemeContrast,
  scoreThemeAccessibility,
  validateThemeDefinition,
} from "convergence-ui/core";

const { valid, issues } = validateThemeDefinition(DEFAULT_THEME_DEFINITION);
const report = scoreThemeAccessibility(DEFAULT_THEME_DEFINITION.themes.light);
const readable = fixThemeContrast(DEFAULT_THEME_DEFINITION.themes.light);`;
