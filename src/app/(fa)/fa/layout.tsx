import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { fa } from "@/content/fa";
import { iranYekan } from "@/fonts/persian";

export { viewport } from "@/content/metadata";

export default function PersianLayout({ children }: { children: ReactNode }) {
  return (
    <Document content={fa} fontClass={iranYekan.variable}>
      {children}
    </Document>
  );
}
