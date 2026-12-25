import { en } from "@/content/en";
import { fa } from "@/content/fa";
import { markdownResponse, siteIndex } from "@/lib/markdown";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return markdownResponse(siteIndex(en, fa));
}
