import { NextResponse, type NextRequest } from "next/server";
import { representation } from "@/lib/accept";

const MARKDOWN = {
  "/": "/index.md",
  "/fa": "/fa.md",
  "/consult": "/consult.md",
  "/fa/consult": "/fa/consult.md",
} as const;
/** English addresses and their Persian counterparts. */
const PERSIAN: Record<string, string> = { "/": "/fa", "/consult": "/fa/consult" };

/**
 * Each page has one address and two forms: HTML for browsers and Markdown for
 * agents that ask for it. The home page is English; a visitor whose browser asks
 * for Persian first goes to /fa, unless they have picked a language in the header.
 */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname as keyof typeof MARKDOWN;
  const destination = request.nextUrl.clone();
  const wanted = representation(request.headers.get("accept"));

  if (wanted === "none") {
    return new NextResponse("Available as text/html and text/markdown.\n", {
      status: 406,
      headers: { "content-type": "text/plain; charset=utf-8", vary: "Accept" },
    });
  }

  // An explicit switch must work on the first request, even without cookies or scripts.
  const language = PERSIAN[path] ? "en" : "fa";
  const switching = destination.searchParams.get("lang") === language;
  let response: NextResponse;
  if (wanted === "markdown") {
    destination.pathname = MARKDOWN[path];
    response = NextResponse.rewrite(destination);
  } else if (!switching && PERSIAN[path] && prefersPersian(request)) {
    destination.pathname = PERSIAN[path];
    response = NextResponse.redirect(destination);
  } else {
    response = NextResponse.next();
    if (switching) {
      response.cookies.set("lang", language, { path: "/", maxAge: 31536000, sameSite: "lax" });
      response.headers.set("cache-control", "private, no-store");
    }
    response.headers.set(
      "link",
      `<${MARKDOWN[path]}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/markdown"`,
    );
  }
  response.headers.append("vary", PERSIAN[path] ? "Accept, Accept-Language, Cookie" : "Accept");
  return response;
}

function prefersPersian(request: NextRequest) {
  const chosen = request.cookies.get("lang")?.value;
  const preferred = request.headers.get("accept-language")?.trim().toLowerCase() ?? "";
  if (chosen === "fa" || chosen === "en") return chosen === "fa";
  const first = preferred.split(",")[0];
  return /^fa(?:-|;|$)/.test(first) && !/;\s*q=0(?:\.0*)?\s*$/.test(first);
}

export const config = { matcher: ["/", "/fa", "/consult", "/fa/consult"] };
