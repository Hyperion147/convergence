import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

const LINKS = [
  { label: "Documentation", href: "/docs" },
  { label: "npm package", href: SITE.npm },
  { label: "GitHub", href: SITE.github },
  { label: "Prompt as text", href: "/prompt" },
  { label: "Portfolio", href: "https://suryansu.in" },
  { label: "X (Twitter)", href: "https://x.com/suryansu87" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/5">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center border border-border bg-secondary">
                <Image src="/convergence.svg" alt="" width={22} height={22} className="dark:hue-rotate-180 dark:invert" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Convergence</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A theme editor and engine for React and Next.js, built on OKLCH for even,
              readable color.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
              {LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target={href === "/docs" ? undefined : "_blank"}
                    prefetch={href === "/docs" ? undefined : false}
                    className="transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground md:flex-row">
          <p>© 2026 Convergence UI</p>
          <p>MIT licensed</p>
        </div>
      </div>
    </footer>
  );
}
