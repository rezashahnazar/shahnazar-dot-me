import type { Locale } from "./types";

/**
 * A visit for your work: the page behind the one link he answers messages with. His audience
 * knows how a visit to a doctor goes, so this one goes the same way: a reason, a history, an
 * appointment, a prescription, a follow-up. The patient is their work with AI. The page ends
 * in one complete message to him. He agrees on the time, the price and the payment there
 * himself, so the site names none of them and takes no payments.
 */
export type Situation = "start" | "stuck" | "decide" | "review" | "team" | "along" | "learn";

export interface ConsultContent {
  path: "/consult" | "/fa/consult";
  meta: { title: string; description: string };
  /** The name of the service for search engines and as the subject of the email. */
  name: string;
  heading: string;
  lead: string;
  begin: string;
  which: string;
  whichNote: string;
  change: string;
  /** What a person says, in their own words, the visit that fits it, and what they leave with. */
  situations: { id: Situation; say: string; fit: string; how: string; leave: string }[];
  prescription: string;
  slip: {
    where: string;
    name: string;
    goal: string;
    tried: string;
    when: string;
    care: string;
    missing: string;
    telegram: string;
    email: string;
    copy: string;
    copied: string;
    manual: string;
    /** Under the buttons, before and after one of them is used. */
    free: string;
    sent: string;
  };
  /** The message he receives. */
  message: { hello: string; visit: string; reason: string; goal: string; tried: string; when: string; name: string };
  ways: { heading: string; choose: string; items: { id: Situation; title: string; body: string }[] };
  steps: { heading: string; items: [title: string, body: string][] };
  course: { text: string; link: string };
  about: { heading: string; body: string; link: string };
}

export const consult: Record<Locale, ConsultContent> = {
  en: {
    path: "/consult",
    meta: {
      title: "AI consulting with Reza Shahnazar, MD: a visit for your work",
      description:
        "Personal AI consulting that works like a visit to a doctor: say what is wrong, examine it together, leave with a written plan. Online, in Persian or English.",
    },
    name: "AI consulting",
    heading: "A visit for **your work.**",
    lead: "AI consulting that goes like any good visit: you say what is wrong, we examine it together, and you leave with a prescription. Only here, the patient is your work.",
    begin: "Get an appointment",
    which: "What **brings you in?**",
    whichNote: "You don’t need to know the name of the problem. Finding it is my part.",
    change: "Change",
    situations: [
      {
        id: "start",
        say: "I want to use AI in my work and don’t know where to begin.",
        fit: "One visit",
        how: "We go through a normal week of your work and find where AI helps, where it doesn’t, and what to try first.",
        leave: "Which tools, which first steps, and what to leave alone.",
      },
      {
        id: "stuck",
        say: "I built something with AI and it isn’t reliable.",
        fit: "One visit, hands on",
        how: "You share your screen and we examine the real thing: the agent, the instructions, the data or the code.",
        leave: "The cause, and the fix or the next thing to try.",
      },
      {
        id: "decide",
        say: "I have an idea or a decision to make, and want to know if it holds.",
        fit: "One visit",
        how: "We test it: what the model can really do, what it costs to run, what can go wrong, and what has to be true for it to work.",
        leave: "A yes, a no or a not yet, with the reasons.",
      },
      {
        id: "review",
        say: "Someone built it for us. I want a second opinion.",
        fit: "Second opinion",
        how: "You send the file: the design, the answers it gives and how it was tested. I examine it, with or without a meeting.",
        leave: "A written opinion you can show to your team.",
      },
      {
        id: "team",
        say: "My team or company needs help with AI.",
        fit: "Team visit",
        how: "It begins with one visit about the work itself. If something has to be built, you then get a written proposal.",
        leave: "The scope, the risks and what to build first.",
      },
      {
        id: "along",
        say: "I am building or leading something with AI and want regular sessions.",
        fit: "Ongoing sessions",
        how: "We meet regularly for as long as the work needs it. Each session begins where the last one ended.",
        leave: "After every session, the next steps until we meet again.",
      },
      {
        id: "learn",
        say: "I want to learn this properly, one to one.",
        fit: "One-to-one teaching",
        how: "Your own lessons, on your own work and at your own pace, with exercises between sessions.",
        leave: "A learning path made for you.",
      },
    ],
    prescription: "Your prescription",
    slip: {
      where: "Online",
      name: "Name",
      goal: "What is the problem?",
      tried: "What have you tried so far?",
      when: "Which days and hours suit you?",
      care: "Leave out patient data, passwords and anything confidential.",
      missing: "Write one sentence here first.",
      telegram: "Request on Telegram",
      email: "By email",
      copy: "Copy",
      copied: "Copied",
      manual: "Automatic copy failed. Select and copy your message below.",
      free: "We arrange the time, the price and the payment there, in messages.",
      sent: "Your request is ready there. Press send, and it reaches me.",
    },
    message: {
      hello: "Hello Reza, I would like an appointment for my work with AI.",
      visit: "Visit",
      reason: "Reason for the visit",
      goal: "The problem",
      tried: "What I have tried",
      when: "Days and hours that suit me",
      name: "Name",
    },
    ways: {
      heading: "Three ways **to come**",
      choose: "Get an appointment",
      items: [
        { id: "start", title: "One visit", body: "For one question or one decision. It is complete in itself." },
        {
          id: "along",
          title: "Ongoing sessions",
          body: "For work that takes weeks or months. Each session begins where the last one ended.",
        },
        {
          id: "learn",
          title: "One-to-one teaching",
          body: "For learning on your own work and at your own pace, with exercises in between.",
        },
      ],
    },
    steps: {
      heading: "How a visit **goes**",
      items: [
        ["History", "You say what is wrong. Two or three sentences on the slip are enough."],
        ["Appointment", "I answer your message, and we agree on a time and the price."],
        ["Visit", "Online, in Persian or English. I ask, we examine the real thing, and find the cause."],
        ["Prescription", "What to do and in which order, in writing. Come back for a follow-up whenever you need one."],
      ],
    },
    course: {
      text: "If you want to build AI agents together with others, there is also a live course.",
      link: "See the course",
    },
    about: {
      heading: "Who you **will see**",
      body: "I am a cardiologist who builds software. I lead the technology team of the marketing department at Digikala, build SyncopeAI at Tehran Heart Center, and teach live courses on AI agents.",
      link: "More about me",
    },
  },
  // new, all of it
  fa: {
    path: "/fa/consult",
    meta: {
      title: "مشاورهٔ هوش مصنوعی با رضا شاه‌نظر: ویزیت کار شما",
      description:
        "مشاورهٔ هوش مصنوعی مثل یک ویزیت: می‌گویید مشکل چیست، با هم بررسی می‌کنیم و با نسخهٔ مکتوب بیرون می‌روید. یک ویزیت، جلسه‌های پیوسته یا آموزش فردی، آنلاین.",
    },
    name: "مشاورهٔ هوش مصنوعی",
    heading: "یک ویزیت **برای کار شما.**",
    lead: "مشاورهٔ هوش مصنوعی، مثل هر ویزیت خوبی: می‌گویید مشکل چیست، با هم معاینه‌اش می‌کنیم و با نسخه بیرون می‌روید. فقط اینجا بیمار، کار شماست.",
    begin: "نوبت بگیرید",
    which: "مشکلتان **چیست؟**",
    whichNote: "لازم نیست اسم مشکل را بدانید. پیدا کردنش با من.",
    change: "تغییر",
    situations: [
      {
        id: "start",
        say: "می‌خواهم از هوش مصنوعی در کارم استفاده کنم و نمی‌دانم از کجا شروع کنم.",
        fit: "یک ویزیت",
        how: "یک هفتهٔ معمولی کارتان را مرور می‌کنیم و پیدا می‌کنیم هوش مصنوعی کجا کمک می‌کند، کجا نه، و اول چه چیزی را امتحان کنید.",
        leave: "چه ابزاری، چه قدم‌های اولی، و سراغ چه چیزی نروید.",
      },
      {
        id: "stuck",
        say: "با هوش مصنوعی چیزی ساخته‌ام و درست کار نمی‌کند.",
        fit: "یک ویزیت، روی خود کار",
        how: "صفحه‌تان را به اشتراک می‌گذارید و خود کار را معاینه می‌کنیم: agent، دستورها، داده یا کد.",
        leave: "علت مشکل، و راه‌حل یا قدم بعدی.",
      },
      {
        id: "decide",
        say: "یک ایده یا تصمیم دارم و می‌خواهم بدانم جواب می‌دهد یا نه.",
        fit: "یک ویزیت",
        how: "آن را محک می‌زنیم: مدل واقعاً چه کاری می‌تواند بکند، هزینه‌اش چقدر است و چه چیزی ممکن است خراب شود.",
        leave: "بله، نه یا هنوز نه، با دلیلش.",
      },
      {
        id: "review",
        say: "کسی برایمان ساخته است و نظر دوم می‌خواهم.",
        fit: "نظر دوم",
        how: "پرونده را می‌فرستید: طراحی، جواب‌ها و روش ارزیابی‌اش. با جلسه یا بدون جلسه بررسی‌اش می‌کنم.",
        leave: "یک نظر مکتوب که می‌توانید به تیمتان نشان دهید.",
      },
      {
        id: "team",
        say: "تیم یا شرکتم در هوش مصنوعی کمک لازم دارد.",
        fit: "ویزیت تیم",
        how: "با یک ویزیت دربارهٔ خود کار شروع می‌شود. اگر لازم باشد چیزی ساخته شود، بعد از آن یک پیشنهاد مکتوب می‌گیرید.",
        leave: "محدودهٔ کار، ریسک‌ها و اولین چیزی که باید ساخته شود.",
      },
      {
        id: "along",
        say: "کاری را با هوش مصنوعی پیش می‌برم و جلسه‌های منظم می‌خواهم.",
        fit: "جلسه‌های پیوسته",
        how: "تا وقتی کار لازم دارد، منظم جلسه داریم. هر جلسه از جایی شروع می‌شود که جلسهٔ قبل تمام شده است.",
        leave: "بعد از هر جلسه، قدم‌های بعدی تا جلسهٔ بعد.",
      },
      {
        id: "learn",
        say: "می‌خواهم این را درست و به‌صورت فردی یاد بگیرم.",
        fit: "آموزش فردی",
        how: "درس‌های خودتان، روی کار خودتان و با سرعت خودتان، با تمرین بین جلسه‌ها.",
        leave: "یک مسیر یادگیری برای خود شما.",
      },
    ],
    prescription: "نسخهٔ شما",
    slip: {
      where: "آنلاین",
      name: "نام",
      goal: "مشکل را شرح دهید",
      tried: "تا حالا چه کرده‌اید؟",
      when: "چه روزها و ساعت‌هایی برایتان مناسب است؟",
      care: "اطلاعات بیماران، رمزها و هر چیز محرمانه را ننویسید.",
      missing: "اول یک جمله اینجا بنویسید.",
      telegram: "گرفتن نوبت در تلگرام",
      email: "با ایمیل",
      copy: "کپی",
      copied: "کپی شد",
      manual: "کپی خودکار انجام نشد. متن زیر را انتخاب و کپی کنید.",
      free: "زمان، هزینه و پرداخت را همان‌جا در پیام هماهنگ می‌کنیم.",
      sent: "درخواستتان آنجا آماده است. دکمهٔ ارسال را بزنید تا به من برسد.",
    },
    message: {
      hello: "سلام، برای کارم با هوش مصنوعی نوبت می‌خواهم.",
      visit: "نوع مراجعه",
      reason: "علت مراجعه",
      goal: "شرح مشکل",
      tried: "کارهایی که تا حالا کرده‌ام",
      when: "زمان‌های مناسب برای من",
      name: "نام",
    },
    ways: {
      heading: "سه جور **مراجعه**",
      choose: "نوبت بگیرید",
      items: [
        { id: "start", title: "یک ویزیت", body: "برای یک سؤال یا یک تصمیم. خودش کامل است." },
        {
          id: "along",
          title: "جلسه‌های پیوسته",
          body: "برای کاری که چند هفته یا چند ماه طول می‌کشد. هر جلسه ادامهٔ جلسهٔ قبل است.",
        },
        {
          id: "learn",
          title: "آموزش فردی",
          body: "برای یادگیری روی کار خودتان و با سرعت خودتان، با تمرین بین جلسه‌ها.",
        },
      ],
    },
    steps: {
      heading: "یک ویزیت **چطور پیش می‌رود**",
      items: [
        ["شرح حال", "می‌گویید مشکل چیست. دو سه جمله روی همین برگه کافی است."],
        ["نوبت", "به پیامتان جواب می‌دهم و زمان و هزینه را هماهنگ می‌کنیم."],
        ["ویزیت", "آنلاین، به فارسی یا انگلیسی. می‌پرسم، خود کار را بررسی می‌کنیم و علت را پیدا می‌کنیم."],
        ["نسخه", "چه کاری و به چه ترتیبی، مکتوب. هر وقت لازم شد، برای پیگیری برگردید."],
      ],
    },
    course: {
      text: "اگر می‌خواهید همراه دیگران AI agent بسازید، دورهٔ زنده هم هست.",
      link: "دیدن دوره",
    },
    about: {
      heading: "چه کسی **شما را می‌بیند**",
      body: "متخصص قلب و عروق و مهندس نرم‌افزار هستم. مدیر تیم فنی و محصول دپارتمان مارکتینگ دیجی‌کالا هستم، SyncopeAI را در مرکز قلب تهران می‌سازم و دوره‌های زندهٔ AI agent برگزار می‌کنم.",
      link: "بیشتر دربارهٔ من",
    },
  },
};

export interface Told {
  name: string;
  goal: string;
  tried: string;
  when: string;
}

/** The slip as a message, so one message saves both sides the first ten. */
export function compose(content: ConsultContent, id: Situation, told: Told, site: string): string {
  const { message, situations } = content;
  const { say, fit } = situations.find((one) => one.id === id)!;
  const long = (label: string, text: string) => text.trim() && `${label}:\n${text.trim()}`;
  return [
    message.hello,
    `${message.visit}: ${fit}\n${message.reason}: ${say}`,
    long(message.goal, told.goal),
    long(message.tried, told.tried),
    long(message.when, told.when),
    told.name.trim() && `${message.name}: ${told.name.trim()}`,
    `${site.replace("https://www.", "")}${content.path}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
