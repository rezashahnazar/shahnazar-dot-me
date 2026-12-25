import { course } from "@/content/course";

/**
 * Closes registration on the minute. The page is rebuilt hourly, and only when somebody
 * comes, so a visitor could still be handed a copy from before the end, or keep one open in a
 * tab. This runs before the first paint and hides everything marked `while-open`.
 */
const close = `(function c(t){var d=t-Date.now();if(d>0)setTimeout(c,Math.min(d,2e9),t);else document.documentElement.dataset.course="closed"})(${Date.parse(course.registrationEndsAt)})`;

export const CourseCloser = () => <script dangerouslySetInnerHTML={{ __html: close }} />;
