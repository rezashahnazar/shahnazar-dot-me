import { en } from "@/content/en";
import { site } from "@/content/profile";
import { markdownResponse, pageMarkdown } from "@/lib/markdown";

// Written for each request, so an agent never reads that a closed course is open.
export const dynamic = "force-dynamic";

export function GET() {
  return markdownResponse(pageMarkdown(en), `${site.url}/`);
}
