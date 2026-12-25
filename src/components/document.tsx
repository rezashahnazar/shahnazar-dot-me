import "@/app/globals.css";
import { bricolage } from "@/fonts/latin";
import type { PageContent } from "@/content/types";
import type { ReactNode } from "react";
import { ThemeProvider } from "./theme";

interface Props {
  content: PageContent;
  /** Class of a language's own font, so only its page downloads it. */
  fontClass?: string;
  children: ReactNode;
}

/** The html and body shared by the root layout of each language. */
export function Document({ content, fontClass = "", children }: Props) {
  return (
    <html
      lang={content.htmlLang}
      dir={content.dir}
      className={`${bricolage.variable} ${fontClass}`.trim()}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
