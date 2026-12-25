import { site } from "@/content/profile";

export const dynamic = "force-static";

// Every search engine and assistant may read the site. Content-Signal is a proposed
// line that says so in words; crawlers that do not know it skip it.
const robots = `User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

export function GET() {
  return new Response(robots, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
