import { HomePage } from "@/components/home-page";
import { en } from "@/content/en";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata(en);

// Rebuilt hourly, so a closed course leaves the page itself. Until then course-closer.tsx hides it.
export const revalidate = 3600;

export default function Page() {
  return <HomePage content={en} />;
}
