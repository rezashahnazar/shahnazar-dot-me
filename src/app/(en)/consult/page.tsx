import { ConsultPage } from "@/components/consult/consult-page";
import { en } from "@/content/en";
import { consultMetadata } from "@/content/metadata";

export const metadata = consultMetadata("en");

// Rebuilt hourly, for the line about the open course. See course-closer.tsx.
export const revalidate = 3600;

export default function Page() {
  return <ConsultPage content={en} />;
}
