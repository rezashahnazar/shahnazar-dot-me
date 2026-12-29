import { courses } from "@/content/course";

// An hourly rebuild may arrive late. Hide each expired listing before paint and in open tabs.
const deadlines = courses.map(({ id, startsAt }) => [id, Date.parse(startsAt)]);
const close = `for(const [id,time] of ${JSON.stringify(deadlines)}) {
  (function check() {
    const delay = time - Date.now();
    if (delay > 0) setTimeout(check, Math.min(delay, 2e9));
    else document.documentElement.dataset[id] = "closed";
  })();
}`;

export const CourseCloser = () => <script dangerouslySetInnerHTML={{ __html: close }} />;
