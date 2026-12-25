import { createThemeCss, type ThemeDefinition } from "convergence-ui/core";

export interface PromptTheme {
  name: string;
  definition: ThemeDefinition;
}

/** Fonts and layout belong to the target project, so only colors and shadows are sent. */
const PROJECT_OWNED = /^\s*--(font-|letter-spacing|radius|border-width|border-style)/;

const createColorCss = (definition: ThemeDefinition) =>
  createThemeCss({ ...definition, components: {} })
    .split("\n")
    .filter((line) => !PROJECT_OWNED.test(line))
    .join("\n");

const KEEP_THEME_STEP = `Keep the project's current colors. The editor reads the CSS variables already on the page.

If the project has no theme variables such as \`--background\` and \`--primary\`, tell me. Do not invent a palette.`;

const applyThemeStep = ({ name, definition }: PromptTheme) => `Apply the "${name}" theme below to the global stylesheet:

- Replace the values of variables that already exist. Add the ones that are missing. Leave every other variable alone, including fonts and radius.
- Before replacing a variable, check how the project uses it. If the same name has a different job, such as \`--accent\` as a text color, update those usages so the text stays readable.
- If dark mode uses a selector other than \`.dark\`, use the project's selector for the second block.
- These are complete color values. If the project wraps variables, as in \`hsl(var(--primary))\`, change those wrappers to \`var(--primary)\`.
- On Tailwind v4, make sure an \`@theme inline\` block maps each color, as in \`--color-primary: var(--primary);\`.
- If the page mostly uses fixed colors, such as \`bg-white\`, or its own variables, it will not change much. Leave it as it is and tell me.

\`\`\`css
${createColorCss(definition)}
\`\`\``;

/** Instructions a coding agent can follow to add Convergence UI to any React project. */
export const createSetupPrompt = (theme?: PromptTheme) => `Add Convergence UI to this project and get it working. It is a live theme editor for React apps, published on npm as \`convergence-ui\`.

Follow the project's own conventions for file locations, import aliases, and TypeScript or JavaScript. Change only what these steps need, and do not commit.

## 1. Check the project

Find the package manager (from the lockfile), the framework, the global stylesheet, the Tailwind version if there is one, and how dark mode is switched. Convergence UI needs React 18 or later. If the project does not have it, stop and tell me.

## 2. Install the package

Install \`convergence-ui@^3.0.0\` with the project's package manager.

## 3. Add the editor, in development only

Create a client component:

\`\`\`tsx
"use client";

import { Convergence } from "convergence-ui";

export function ThemeEditor() {
  if (process.env.NODE_ENV !== "development") return null;
  return <Convergence />;
}
\`\`\`

- Render \`<ThemeEditor />\` once, at the root of the app: inside \`<body>\` in the Next.js App Router layout, in \`pages/_app\`, or next to \`<App />\` with Vite.
- With Vite, check \`import.meta.env.DEV\` instead of \`process.env.NODE_ENV\`.
- If dark mode uses a selector other than \`.dark\`, pass it: \`<Convergence selectors={{ dark: '[data-theme="dark"]' }} />\`.
- If dark mode only follows the system, through \`@media (prefers-color-scheme: dark)\`, the editor cannot switch it. Move those variables, and any other dark rules or \`color-scheme\` setting, to \`.dark\`. Then add a small inline script in \`<head>\` that sets the \`dark\` class on \`<html>\` from the system setting and updates it when that changes. In Next.js, also add \`suppressHydrationWarning\` to \`<html>\`. On Tailwind v4, add \`@custom-variant dark (&:is(.dark, .dark *));\` so \`dark:\` classes follow the class too.
- If \`--font-sans\` is not set on \`:root\`, or exists only inside \`@theme inline\`, pass \`bridgeStyles={false}\` so the editor does not change the project's fonts.

## 4. Set the theme

${theme ? applyThemeStep(theme) : KEEP_THEME_STEP}

## 5. Check your work

Run the project's type check, lint, and build, and fix anything you broke. Then start the dev server and confirm that a round button appears in the bottom right corner and opens "Theme Studio", and that its Light and Dark buttons show the project's own colors.

Finish by telling me which files you changed and how to open the editor. Docs: https://convergence.suryansu.in/docs
`;
