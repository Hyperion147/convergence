import CodeBlock from "@/components/CodeBlock";
import Footer from "@/components/Footer";
import { CopyPromptButton } from "@/components/SetupPrompt";
import { TableOfContents } from "@/components/TableOfContents";
import { THEME_PRESETS } from "convergence-ui/core";
import { SITE } from "@/lib/site";
import * as snippets from "./snippets";

const EDITOR_PROPS = [
  ["initialDefinition", "built-in theme", "Starting theme. Read once, on mount."],
  ["initialConfig", "none", "Starting light theme only."],
  ["engine", "none", "Share an engine with your app. Replaces the starting props and selectors."],
  ["syncStart", "true", "Adopt the theme variables already on the page."],
  ["onChange", "none", "Called with the full definition after every edit, undo, and redo."],
  ["selectors", ":root, .dark", "Where the light and dark variables are written."],
  ["defaultOpen", "false", "Start with the editor open."],
  ["side", '"right"', "Side of the screen for the button and panel."],
  ["bridgeStyles", "true", "Make host fonts, borders, and radii follow the tokens."],
  ["loadFonts", "true", "Load the selected fonts from Google Fonts."],
  ["className", "none", "Class for the button and the panel overlay."],
];

const EXPORT_FORMATS = [
  ["tailwind-v4", "CSS variables plus an @theme inline block"],
  ["css, shadcn", "CSS variables"],
  ["shadcn-registry", "An item for npx shadcn add ./theme.json"],
  ["design-tokens", "Design Tokens Community Group JSON"],
  ["json", "The full theme, which can be imported again"],
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-6xl gap-12 px-4 py-12 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <TableOfContents />
        </aside>

        <main className="min-w-0 space-y-16">
          <section className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
              Convergence UI {SITE.version}
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Theme your React app while it runs
            </h1>
            <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
              Add a floating editor to edit your theme on real screens, or use the engine on its
              own in scripts and on the server. Both work with Tailwind v4, shadcn/ui, and plain
              CSS variables.
            </p>
          </section>

          <Section title="Installation" id="installation">
            <CodeBlock code={SITE.installCommand} language="bash" />
            <Subsection title="Set up with AI" id="ai-setup">
              <p>
                Copy the setup prompt and paste it into your coding agent. It installs the package,
                adds the editor in development, and checks the build. If you picked a theme on this
                site, the prompt includes it.
              </p>
              <CopyPromptButton className="inline-flex cursor-pointer items-center gap-2 bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 active:scale-95" />
            </Subsection>
          </Section>

          <Section title="Quick Start" id="quick-start">
            <Subsection title="Add the editor" id="add-the-editor">
              <p>
                Render the editor once, near the root of your app. It starts from the light and dark
                variables already on the page.
              </p>
              <CodeBlock code={snippets.editor} language="tsx" />
              <p>
                While it is open, <Code>Esc</Code> closes it, <Code>Ctrl/Cmd+Z</Code> undoes, and{" "}
                <Code>Ctrl/Cmd+Shift+Z</Code> redoes.
              </p>
            </Subsection>
            <Subsection title="Editor props" id="editor-props">
              <Table head={["Prop", "Default", "Purpose"]} rows={EDITOR_PROPS} />
            </Subsection>
            <Subsection title="Use the engine" id="use-the-engine-directly">
              <p>Read, change, check, and export themes without mounting the editor.</p>
              <CodeBlock code={snippets.engine} language="ts" />
            </Subsection>
            <Subsection title="Server rendering" id="render-theme-css-during-ssr">
              <p>
                Import from <Code>convergence-ui/core</Code> in server components. The main entry is
                a client module, so its values cannot be read on the server.
              </p>
              <CodeBlock code={snippets.ssr} language="tsx" />
            </Subsection>
            <Subsection title="Share an engine" id="share-an-engine">
              <p>
                Pass your own engine to change the theme from your UI. The preset cards on the home
                page work this way, and every change can be undone in the editor.
              </p>
              <CodeBlock code={snippets.sharedEngine} language="tsx" />
            </Subsection>
          </Section>

          <Section title="Presets" id="presets">
            <p>
              Ten presets come with matching light and dark themes, and all of them meet AA
              contrast.
            </p>
            <Table
              head={["Preset", "Id", "Look"]}
              rows={THEME_PRESETS.map(({ name, id, description }) => [name, id, description])}
            />
            <CodeBlock code={snippets.presets} language="ts" />
          </Section>

          <Section title="Generate a theme" id="generate-a-theme">
            <p>
              Start from one brand color. The result includes light and dark themes with AA
              contrast.
            </p>
            <CodeBlock code={snippets.generate} language="ts" />
          </Section>

          <Section title="Theme Shape" id="theme-shape">
            <p>
              A <Code>ThemeDefinition</Code> holds both color themes with shared type, layout, and
              shadows. Colors are <Code>{"{ l, c, h, a? }"}</Code>. Leave out <Code>a</Code> for
              opaque colors.
            </p>
            <CodeBlock code={snippets.themeShape} language="ts" />
          </Section>

          <Section title="Import and Export" id="import-and-export">
            <Table head={["Format", "Output"]} rows={EXPORT_FORMATS} />
            <p>
              Imports read <Code>:root</Code>, <Code>.dark</Code>, <Code>@theme</Code>, and{" "}
              <Code>var()</Code> references. Anything the source leaves out keeps its current value.
            </p>
            <CodeBlock code={snippets.importExport} language="ts" />
          </Section>

          <Section title="Component Overrides" id="component-overrides">
            <p>
              Mark an element with <Code>data-convergence-component</Code>, then pick it under Scope
              in the editor or set its colors in code.
            </p>
            <CodeBlock code={snippets.component} language="tsx" />
          </Section>

          <Section title="Validation and QA" id="validation-and-qa">
            <p>
              Validation checks the structure of a theme. Scoring reports the contrast of each main
              text and background pair, and <Code>fixThemeContrast</Code> changes only the text
              colors that fail.
            </p>
            <CodeBlock code={snippets.validation} language="ts" />
          </Section>
        </main>
      </div>
      <Footer />
    </div>
  );
}

function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="space-y-5 text-muted-foreground">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function Subsection({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="space-y-4 pt-3">
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">{children}</code>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50 text-foreground">
          <tr>
            {head.map((label) => (
              <th key={label} className="px-4 py-2.5 font-medium">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="border-t border-border align-top">
              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-foreground">{first}</td>
              {rest.map((cell, index) => (
                <td key={index} className="px-4 py-2.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
