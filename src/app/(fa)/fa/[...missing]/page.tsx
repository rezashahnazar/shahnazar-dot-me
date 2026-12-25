import { notFound } from "next/navigation";
import { fa } from "@/content/fa";

export const metadata = { title: fa.missing.heading };

/** With one root layout per language, unmatched addresses need a route to land on. */
export default function Page() {
  notFound();
}
