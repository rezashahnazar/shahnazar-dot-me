import { HomePage } from "@/components/home-page";
import { fa } from "@/content/fa";

// Rebuilt hourly, so the course section leaves on its own once the course starts.
export const revalidate = 3600;

export default function Page() {
  return <HomePage content={fa} />;
}
