import type { Locale } from "./types";

interface Feature {
  title: string;
  flow: [string, string, string];
  body: string;
}

interface Project {
  name: string;
  clinic: string;
  heading: string;
  introduction: string;
  explore: string;
  signIn: string;
  access: string;
  features: Feature[];
  engineering: string;
}

/** Portfolio copy only. The clinic app owns all patient-facing guidance. */
export const syncope: Record<Locale, Project> = {
  en: {
    name: "SyncopeAI",
    clinic: "Tehran Heart Center",
    heading: "Between [clinic visits]",
    introduction: "I designed and built SyncopeAI for adults with vasovagal syncope. In Persian, patients can ask about fainting, revisit a lesson and turn an account of an episode into a record they can share with their care team.",
    explore: "Explore SyncopeAI",
    signIn: "Clinic sign-in",
    access: "The clinic provides accounts.",
    features: [
      {
        title: "How does a conversation become a clinical record?",
        flow: ["Patient’s words", "Editable draft", "Timeline"],
        body: "The assistant picks out details from a conversation and proposes an entry. The patient can correct it, confirm it or discard it. I made confirmation a separate step so the model cannot write directly to the clinical timeline.",
      },
      {
        title: "Where did an answer come from?",
        flow: ["Persian search", "Cited reply", "Verification"],
        body: "I combined keyword and semantic search across approved teaching materials. Patients can follow a citation to the relevant passage or video segment. A streamed reply stays provisional while a separate verifier checks it and can trigger a replacement.",
      },
      {
        title: "When should the model step aside?",
        flow: ["Message", "Rule match", "Symptom questions"],
        body: "Before generating a reply, the app checks the message against published clinical rules. A match redirects the patient to structured questions and prewritten guidance. The assistant does not diagnose or prescribe.",
      },
      {
        title: "What happens after a lesson?",
        flow: ["Lesson", "Recall check", "Targeted review"],
        body: "I built short follow-up questions that revisit material over time. After a missed question, the patient can return to the exact part of the lesson that explains it. The same source supplies the explanation in chat and in the learning library.",
      },
      {
        title: "What does the care team see?",
        flow: ["Patient activity", "Nurse worklist", "Quality review"],
        body: "Nurses have a daily list for follow-up. Physicians can review aggregate quality measures and approve changes to clinical content. Version history links a response to the materials and rules in use when it was written.",
      },
    ],
    engineering: "I built the Persian interface in Next.js and TypeScript, the search layer in PostgreSQL with pgvector, and the AI workflow with the Vercel AI SDK and Workflow. If a connection drops, the app can replay the response without asking the model to start over.",
  },
  fa: {
    name: "سنکوپ‌یار",
    clinic: "مرکز قلب تهران",
    heading: "بین دو [ویزیت]",
    introduction: "سنکوپ‌یار را برای بزرگسالان مبتلا به سنکوپ وازوواگال طراحی کردم و ساختم. بیمار می‌تواند به فارسی دربارهٔ سنکوپ سؤال کند، درس‌های کلینیک را مرور کند و آنچه را که هنگام یک حمله تجربه کرده، برای تیم درمان ثبت کند.",
    explore: "آشنایی با سنکوپ‌یار",
    signIn: "ورود به سنکوپ‌یار",
    access: "حساب کاربری را کلینیک در اختیار شما می‌گذارد.",
    features: [
      {
        title: "چطور یک گفت‌وگو به بخشی از پرونده تبدیل می‌شود؟",
        flow: ["روایت بیمار", "پیش‌نویس", "خط زمانی"],
        body: "دستیار جزئیات رویداد را از لابه‌لای گفت‌وگو بیرون می‌کشد و پیش‌نویسی به بیمار نشان می‌دهد. بیمار می‌تواند آن را اصلاح، تأیید یا رد کند. مرحلهٔ تأیید را جدا طراحی کردم تا مدل نتواند مستقیماً در پروندهٔ بیمار چیزی بنویسد.",
      },
      {
        title: "پاسخ دستیار از کجا می‌آید؟",
        flow: ["جست‌وجوی فارسی", "پاسخ مستند", "بازبینی"],
        body: "برای جست‌وجو در محتوای تأییدشدهٔ کلینیک، جست‌وجوی واژه‌ها را با جست‌وجوی معنایی ترکیب کردم. بیمار می‌تواند از روی ارجاع، همان بخش از درس یا ویدیو را ببیند. پاسخ حین نمایش موقت است تا یک مدل جداگانه آن را بررسی کند و در صورت لزوم فرایند جایگزینی پاسخ آغاز شود.",
      },
      {
        title: "کجا هوش مصنوعی باید کنار برود؟",
        flow: ["پیام بیمار", "بررسی قواعد", "پرسش‌های علائم"],
        body: "پیش از تولید پاسخ، سامانه پیام را با قواعد بالینی منتشرشده می‌سنجد. اگر پیام با یکی از قواعد مطابقت داشته باشد، بیمار به مسیر پرسش‌های مشخص و راهنمایی‌های از پیش نوشته‌شده هدایت می‌شود. دستیار تشخیص نمی‌دهد و دارو تجویز نمی‌کند.",
      },
      {
        title: "بعد از هر درس چه اتفاقی می‌افتد؟",
        flow: ["آموزش", "سنجش یادگیری", "مرور هدفمند"],
        body: "پرسش‌های کوتاهی طراحی کردم که با فاصلهٔ زمانی برمی‌گردند. اگر بیمار به سؤالی اشتباه پاسخ دهد، می‌تواند همان بخش از درس را که موضوع را توضیح می‌دهد مرور کند. گفت‌وگو و بخش آموزش هر دو به یک منبع ارجاع می‌دهند.",
      },
      {
        title: "تیم درمان چه می‌بیند؟",
        flow: ["فعالیت بیمار", "پیگیری پرستار", "بازبینی کیفیت"],
        body: "پرستار فهرست روزانهٔ پیگیری‌ها را می‌بیند. پزشک می‌تواند شاخص‌های کلی کیفیت را بررسی و تغییر محتوای بالینی را تأیید کند. برای هر پاسخ می‌توان دید هنگام تولید آن کدام نسخه از محتوا و قواعد در دسترس بوده است.",
      },
    ],
    engineering: "رابط فارسی را با Next.js و TypeScript ساختم و برای جست‌وجو از PostgreSQL و pgvector استفاده کردم. با Vercel AI SDK و Workflow فرایند پاسخ‌گویی را طوری طراحی کردم که اگر اتصال قطع شد، سامانه بتواند پاسخ را بدون اجرای دوبارهٔ مدل بازپخش کند.",
  },
};
