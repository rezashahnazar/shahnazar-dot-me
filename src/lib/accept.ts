export type Representation = "html" | "markdown" | "none";

/**
 * Which form of a page the client asks for, by the q-values of its Accept header
 * (RFC 9110, section 12.5.1). A tie goes to HTML, so browsers never see Markdown.
 */
export function representation(accept: string | null): Representation {
  if (!accept?.trim()) return "html";

  const ranges = accept
    .toLowerCase()
    .split(",")
    .map((part) => {
      const [type, ...params] = part.trim().split(";");
      const q = params.map((param) => /^\s*q\s*=\s*([\d.]+)\s*$/.exec(param)?.[1]).find(Boolean);
      return { type: type.trim(), q: q === undefined ? 1 : Number(q) };
    });
  // The most specific matching range decides.
  const quality = (...types: string[]) => {
    for (const type of types) {
      const range = ranges.find((candidate) => candidate.type === type);
      if (range) return range.q;
    }
    return 0;
  };

  const html = Math.max(quality("text/html", "text/*", "*/*"), quality("application/xhtml+xml"));
  const markdown = quality("text/markdown", "text/*", "*/*");
  if (html === 0 && markdown === 0) return "none";
  return markdown > html ? "markdown" : "html";
}
