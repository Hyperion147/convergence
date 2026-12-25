"use client";

import Image from "next/image";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { playClickSound } from "@/components/ClickSound";
import { SITE } from "@/lib/site";
import { setThemeMode, useThemeMode } from "@/lib/theme";

const LINKS = [
  { label: "Docs", href: "/docs" },
  { label: "GitHub", href: SITE.github },
  { label: "npm", href: SITE.npm },
];

export default function SiteHeader() {
  const mode = useThemeMode();
  const nextMode = mode === "dark" ? "light" : "dark";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <Image src="/convergence.svg" alt="" width={22} height={22} className="dark:hue-rotate-180 dark:invert" />
          Convergence
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground sm:gap-6">
          {LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              target={href.startsWith("/") ? undefined : "_blank"}
              className="transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
          <button
            type="button"
            aria-label={`Switch to ${nextMode} mode`}
            onClick={() => {
              playClickSound();
              setThemeMode(nextMode);
            }}
            className="flex size-9 cursor-pointer items-center justify-center border border-primary/20 transition-colors hover:bg-secondary hover:text-foreground"
          >
            {mode === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
