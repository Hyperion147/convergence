import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Learn how to use Convergence UI, a headless OKLCH theme engine with a React editor for semantic design tokens.",
  keywords: [
    "documentation",
    "guide",
    "tutorial",
    "API reference",
    "Convergence UI",
    "OKLCH theme engine",
    "design tokens",
    "Tailwind v4",
  ],
  openGraph: {
    title: "Convergence UI Documentation",
    description:
      "Headless OKLCH theme engine docs with React editor, SSR helpers, import/export flows, and API examples.",
    url: "https://convergence.suryansu.in/docs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convergence UI Documentation",
    description:
      "Headless OKLCH theme engine docs with React editor, SSR helpers, import/export flows, and API examples.",
  },
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
