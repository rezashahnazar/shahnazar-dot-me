import { en } from "@/content/en";
import { fa } from "@/content/fa";
import { markdownResponse, siteIndex } from "@/lib/markdown";

// Written for each request, so an agent never reads that a closed course is open.
export const dynamic = "force-dynamic";

export function GET() {
  return markdownResponse(siteIndex(en, fa));
}
