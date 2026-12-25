import { CopyButton } from "@/components/CopyButton";

export default function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <div className="overflow-hidden border border-border bg-muted/30">
      <div className="flex select-none items-center justify-between border-b border-border bg-muted/50 px-4 py-2 text-xs text-muted-foreground">
        <span className="uppercase">{language}</span>
        <CopyButton
          text={code}
          className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-foreground"
        >
          Copy
        </CopyButton>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed selection:bg-primary/20">
        <code>{code}</code>
      </pre>
    </div>
  );
}
