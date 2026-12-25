import { HomePage } from "@/components/home-page";
import { en } from "@/content/en";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata(en);

// Rebuilt hourly, so the course section leaves on its own once the course starts.
export const revalidate = 3600;

export default function Page() {
  return <HomePage content={en} />;
}
