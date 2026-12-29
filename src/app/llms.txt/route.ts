import { buildLlmsTxt } from "@/lib/llms";

export const dynamic = "force-static";

/** Plain-text site directory for AI assistants. Content lives in src/lib/llms.ts. */
export function GET() {
  return new Response(buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
