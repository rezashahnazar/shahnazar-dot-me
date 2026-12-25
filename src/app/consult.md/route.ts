import { consult } from "@/content/consult";
import { site } from "@/content/profile";
import { consultMarkdown, markdownResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export function GET() {
  return markdownResponse(consultMarkdown("en"), `${site.url}${consult.en.path}`);
}
