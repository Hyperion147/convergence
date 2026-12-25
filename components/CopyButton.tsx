"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "@/lib/copy";

export function CopyButton({
  text,
  message = "Copied to clipboard",
  children,
  copiedLabel = "Copied",
  ...props
}: {
  text: string;
  message?: string;
  children: ReactNode;
  copiedLabel?: ReactNode;
} & Omit<ComponentProps<"button">, "onClick" | "children">) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      {...props}
      onClick={async () => setCopied(await copyText(text, message))}
    >
      {copied ? <Check className="size-4 shrink-0" /> : <Copy className="size-4 shrink-0" />}
      {copied ? copiedLabel : children}
    </button>
  );
}
