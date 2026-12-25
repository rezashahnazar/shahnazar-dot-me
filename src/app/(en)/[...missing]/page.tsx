import { notFound } from "next/navigation";
import { en } from "@/content/en";

export const metadata = { title: en.missing.heading };

/** With one root layout per language, unmatched addresses need a route to land on. */
export default function Page() {
  notFound();
}
