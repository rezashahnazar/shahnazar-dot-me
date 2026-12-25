import { HomePage } from "@/components/home-page";
import { fa } from "@/content/fa";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata(fa);

// Rebuilt hourly, so a closed course leaves the page itself. Until then course-closer.tsx hides it.
export const revalidate = 3600;

export default function Page() {
  return <HomePage content={fa} />;
}
