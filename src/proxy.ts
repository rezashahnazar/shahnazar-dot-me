import { NextResponse, type NextRequest } from "next/server";

/**
 * The home page is English. A visitor whose browser asks for Persian first goes
 * to /fa, unless they have already picked a language with the link in the header.
 */
export function proxy(request: NextRequest) {
  const chosen = request.cookies.get("lang")?.value;
  const preferred = request.headers.get("accept-language")?.trim().toLowerCase() ?? "";

  const wantsPersian = chosen ? chosen === "fa" : /^fa\b/.test(preferred);
  if (!wantsPersian) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/fa";
  return NextResponse.redirect(url);
}

export const config = { matcher: "/" };
