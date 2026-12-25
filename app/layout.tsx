import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import ClickSpark from "@/components/ClickSpark";
import SiteHeader from "@/components/SiteHeader";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ThemeEditor from "@/components/ThemeEditor";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({ subsets: ["latin"] });

/** Runs before paint, so a saved dark mode does not flash light. */
const RESTORE_MODE = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://convergence.suryansu.in"),
  title: {
    default: "Convergence UI",
    template: "%s | Convergence UI",
  },
  description:
    "A live theme editor for React and Next.js. Edit colors, type, and layout on your real UI, then export Tailwind v4 or shadcn/ui code.",
  keywords: [
    "UI kit",
    "theme editor",
    "Next.js",
    "Tailwind CSS",
    "design system",
    "React components",
    "live theme",
    "CSS variables",
  ],
  authors: [{ name: "Suryansu", url: "https://suryansu.in" }],
  openGraph: {
    title: "Convergence UI — Live Theme Editor for Next.js",
    description:
      "Tweak colors, typography, borders and radius in real time. No code changes needed.",
    url: "https://convergence.suryansu.in",
    siteName: "Convergence UI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Convergence UI — Live Theme Editor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convergence UI — Live Theme Editor for Next.js",
    description:
      "Tweak colors, typography, borders and radius in real time. No code changes needed.",
    images: ["/og-image.png"],
    creator: "@suryansu.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RESTORE_MODE }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        <TooltipProvider>
          <SmoothScrollProvider />
          <ThemeEditor />
          <Toaster
            toastOptions={{
              style: {
                background: "var(--card)",
                color: "var(--card-foreground)",
                border: "1px solid var(--border)",
              },
              success: {
                iconTheme: { primary: "var(--primary)", secondary: "var(--primary-foreground)" },
              },
            }}
          />

          <ClickSpark
            sparkColor="var(--primary)"
            sparkSize={12}
            sparkRadius={26}
            sparkCount={8}
            duration={500}
            easing="ease-out"
            extraScale={1}
          >
            <SiteHeader />
            {children}
          </ClickSpark>
        </TooltipProvider>
      </body>
    </html>
  );
}
