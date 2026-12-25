import { fa } from "@/content/fa";
import { site } from "@/content/profile";
import { markdownResponse, pageMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return markdownResponse(pageMarkdown(fa), `${site.url}/fa`);
}
