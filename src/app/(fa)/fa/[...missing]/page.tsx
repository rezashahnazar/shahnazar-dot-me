import { notFound } from "next/navigation";

/** With one root layout per language, unmatched addresses need a route to land on. */
export default function Page() {
  notFound();
}
