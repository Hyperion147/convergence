import Link from "next/link";
import {
  Contrast,
  FileInput,
  Layers,
  Layout,
  MoonStar,
  PackageOpen,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { DemoArea } from "@/components/DemoArea";
import Footer from "@/components/Footer";
import PresetGallery from "@/components/PresetGallery";
import SectionHeading from "@/components/SectionHeading";
import { CopyPromptButton, SetupPromptPanel } from "@/components/SetupPrompt";
import SquigglyArrow from "@/components/SquigglyArrow";
import TokenGrid from "@/components/TokenGrid";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { SITE } from "@/lib/site";

const FEATURES = [
  {
    icon: WandSparkles,
    title: "One color in, full theme out",
    text: "Generate matching light and dark themes from a single brand color.",
  },
  {
    icon: Contrast,
    title: "Contrast you can trust",
    text: "Check every text pair against WCAG and fix the ones that fail in one click.",
  },
  {
    icon: MoonStar,
    title: "Light and dark, together",
    text: "Edit both modes in place. The editor follows your app's own theme switch.",
  },
  {
    icon: FileInput,
    title: "Bring your own CSS",
    text: "Paste existing variables. References, layers, and transparency all carry over.",
  },
  {
    icon: PackageOpen,
    title: "Leave with clean code",
    text: "Export Tailwind v4, plain CSS, a shadcn registry item, design tokens, or JSON.",
  },
  {
    icon: Layers,
    title: "Works without the editor",
    text: "Run the same engine in server components, build scripts, and tests.",
  },
];

export default function Home() {
  return (
    <div className="overflow-x-clip bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
      <section className="flex flex-col items-center px-4 pb-16 pt-12 sm:pb-20">
        <Link
          href="/docs#presets"
          className="mb-4 inline-flex animate-fade-in-up items-center gap-2 border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium shadow-sm transition-colors hover:bg-primary/20"
        >
          <span className="bg-primary px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-primary-foreground">
            v{SITE.version}
          </span>
          Ten presets, each light and dark
          <Sparkles className="size-3 text-primary" />
        </Link>

        <div className="w-full max-w-5xl">
          <h1 className="sr-only">Convergence UI</h1>
          <TextHoverEffect text="CONVERGENCE" />
        </div>
        <p className="max-w-2xl text-center text-lg leading-relaxed text-muted-foreground sm:text-xl">
          A live theme editor for React apps. Change OKLCH colors, type, and layout on your
          real UI, then export the code.
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
          <CopyPromptButton className="flex min-w-44 cursor-pointer items-center justify-center gap-2 bg-primary px-6 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-opacity hover:opacity-90 active:scale-95" />
          <CopyButton
            text={SITE.installCommand}
            message="Install command copied"
            copiedLabel={<span className="font-mono text-sm">{SITE.installCommand}</span>}
            className="flex cursor-pointer items-center justify-center gap-2 border border-primary/20 px-6 py-3 shadow-[2px_2px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-secondary active:scale-95"
          >
            <span className="font-mono text-sm">{SITE.installCommand}</span>
          </CopyButton>
          <Link
            href="/docs"
            className="flex items-center justify-center gap-2 border border-primary/20 px-6 py-3 transition-colors hover:bg-secondary active:scale-95"
          >
            <Layout className="size-4" />
            Read the docs
          </Link>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Paste the prompt into Claude Code, Cursor, or any coding agent and it sets everything up.
        </p>
      </section>

      <section id="prompt" className="border-y border-border bg-muted/30 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Pick a look, copy the prompt">
            Choose a preset and this whole page changes with it. The prompt picks up the same
            theme, including anything you tweak in the editor.
          </SectionHeading>
          <PresetGallery />
          <SetupPromptPanel />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading title="From first color to shipped theme">
          Everything runs on your real components, not a mockup.
        </SectionHeading>
        <div className="grid border-l border-t border-dashed border-primary/20 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="space-y-2 border-b border-r border-dashed border-primary/20 p-6 transition-colors hover:bg-primary/5"
            >
              <Icon className="size-5 text-primary" />
              <h3 className="pt-1 font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 px-4 py-20">
        <DemoArea />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading title="System Tokens">
          The semantic colors behind this page. Click one to copy its CSS variable.
        </SectionHeading>
        <TokenGrid />
      </section>

      <Footer />
      <SquigglyArrow />
    </div>
  );
}
