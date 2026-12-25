import { createSetupPrompt } from "@/lib/setup-prompt";

export const dynamic = "force-static";

/** The setup prompt as plain text, for agents that can open a URL. */
export function GET() {
  return new Response(createSetupPrompt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
