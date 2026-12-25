import { Fragment } from "react";

/** Keeps a hyphenated word such as "Multi-Agent" on one line. */
function Words({ children }: { children: string }) {
  return children
    .split(/(\S+-\S+)/)
    .map((part, index) =>
      index % 2 ? (
        <span key={index} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    );
}

/** Sets a sentence as the covers do: `**heavy**` words and one `[gold]` phrase. */
export function Rich({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|\[.+?\])/).map((part, index) => {
    if (part.startsWith("**")) return (
        <b key={index}>
          <Words>{part.slice(2, -2)}</Words>
        </b>
      );
    if (part.startsWith("["))
      return (
        <b key={index} className="text-gold">
          <Words>{part.slice(1, -1)}</Words>
        </b>
      );
    return <Words key={index}>{part}</Words>;
  });
}
