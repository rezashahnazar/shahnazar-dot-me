import type { Locale } from "./types";

/**
 * Private sessions on AI: the page behind the one link he answers messages with. It names no
 * price, length or time. Those are his to set, and until he does they come in his answer.
 */
export type Situation = "start" | "stuck" | "decide" | "review" | "team" | "learn";

export interface ConsultContent {
  path: "/consult" | "/fa/consult";
  meta: { title: string; description: string };
  heading: string;
  lead: string;
  begin: string;
  which: string;
  change: string;
  /** What a person says, in their own words, and what fits it. */
  situations: { id: Situation; say: string; fit: string; how: string; leave: string }[];
  leaveWith: string;
  form: {
    goal: string;
    tried: string;
    name: string;
    care: string;
    missing: string;
    telegram: string;
    email: string;
    copy: string;
    copied: string;
    /** Under the buttons, before and after one of them is used. */
    free: string;
    sent: string;
  };
  /** The message he receives. */
  message: { hello: string; situation: string; goal: string; tried: string; subject: string };
  steps: { heading: string; items: [title: string, body: string][] };
  know: { heading: string; items: [title: string, body: string][] };
  course: { text: string; link: string };
  about: { heading: string; body: string; link: string };
}

export const consult: Record<Locale, ConsultContent> = {
  en: {
    path: "/consult",
    meta: {
      title: "Private sessions on AI with Reza Shahnazar, MD",
      description:
        "Bring your own problem with AI: where to begin, why something isn’t reliable, or whether an idea holds. A private session, hands-on work, a written review or a build, online, in Persian or English.",
    },
    heading: "Bring me **your problem.**",
    lead: "Private sessions on AI, for the part no course can answer: your work, your data, your team.",
    begin: "Begin",
    which: "Which one is **you?**",
    change: "Change",
    situations: [
      {
        id: "start",
        say: "I want to use AI in my work and don’t know where to begin.",
        fit: "A private session",
        how: "We go through a normal week of your work and find where AI helps, where it doesn’t, and what to try first.",
        leave: "A short plan: which tools, which first steps, and what to leave alone.",
      },
      {
        id: "stuck",
        say: "I built something with AI and it isn’t reliable.",
        fit: "Working on it together",
        how: "You share your screen and we work on the real thing: the agent, the instructions, the data or the code.",
        leave: "The cause of the problem, and the fix or the next thing to try.",
      },
      {
        id: "decide",
        say: "I have an idea or a decision to make, and want to know if it holds.",
        fit: "A private session",
        how: "We test it: what the model can really do, what it costs to run, what can go wrong, and what has to be true for it to work.",
        leave: "A yes, a no or a not yet, with the reasons.",
      },
      {
        id: "review",
        say: "Someone built it for us. I want a second opinion.",
        fit: "A written review",
        how: "I look at the design, the answers it gives and how it was tested, and write down what I find. It can happen without a meeting.",
        leave: "A written opinion you can show to your team.",
      },
      {
        id: "team",
        say: "My team or company needs this built.",
        fit: "Building it with you",
        how: "It begins with one session about the work itself. Then you get a written proposal, and you decide.",
        leave: "The scope, the risks and what to build first, even if someone else builds it.",
      },
      {
        id: "learn",
        say: "I want to learn this properly, for what I do.",
        fit: "A private session",
        how: "We look at what you know and what you need, and put it in order. If a course is enough for you, I will say so.",
        leave: "Your own learning path, with sources and exercises.",
      },
    ],
    leaveWith: "You leave with",
    form: {
      goal: "What are you trying to do?",
      tried: "What have you tried so far?",
      name: "Your name",
      care: "Leave out patient data, passwords and anything confidential.",
      missing: "Write one sentence here first.",
      telegram: "Send on Telegram",
      email: "Send by email",
      copy: "Copy the message",
      copied: "Copied",
      free: "Nothing is booked or paid here. I answer with a time and the price, and you decide.",
      sent: "Your message is ready there. Press send, and it reaches me.",
    },
    message: {
      hello: "Hello Reza, I would like your help with AI.",
      situation: "My situation",
      goal: "What I am trying to do",
      tried: "What I have tried",
      subject: "Private session on AI",
    },
    steps: {
      heading: "How it **goes**",
      items: [
        ["You tell me", "Two or three sentences are enough to begin."],
        ["I answer", "Whether I can help, a time and the price. If I am not the right person, I say so before you pay."],
        ["We work on it", "Online, in Persian or English."],
        ["You keep it", "What we found and decided, in writing."],
      ],
    },
    know: {
      heading: "Good to **know**",
      items: [
        ["One session is complete.", "If more work makes sense, you get a separate offer and are free to say no."],
        ["No technical words needed.", "Say what happens in your work. Finding the name for it is my part."],
        ["Not a medical visit.", "These sessions are about AI. I give no advice about a patient or your own health here."],
        ["No promised results.", "I tell you what I would do and why, and where I am not sure."],
      ],
    },
    course: {
      text: "If you want to build AI agents and have no special problem yet, the live course may be enough.",
      link: "See the course",
    },
    about: {
      heading: "Who you **talk to**",
      body: "I am a cardiologist who builds software. I lead the technology team of the marketing department at Digikala, build SyncopeAI at Tehran Heart Center, and teach live courses on AI agents.",
      link: "More about me",
    },
  },
  // new, all of it
  fa: {
    path: "/fa/consult",
    meta: {
      title: "جلسهٔ اختصاصی هوش مصنوعی با رضا شاه‌نظر",
      description:
        "برای مسئلهٔ خودتان با هوش مصنوعی: از کجا شروع کنید، چرا چیزی که ساخته‌اید درست کار نمی‌کند، یا یک ایده جواب می‌دهد یا نه. آنلاین، به فارسی یا انگلیسی.",
    },
    heading: "مسئلهٔ خودتان **را بیاورید.**",
    lead: "جلسهٔ اختصاصی هوش مصنوعی، برای سؤالی که هیچ دوره‌ای جوابش را نمی‌دهد: کار شما، دادهٔ شما، تیم شما.",
    begin: "شروع",
    which: "کدام یکی **شمایید؟**",
    change: "تغییر",
    situations: [
      {
        id: "start",
        say: "می‌خواهم از هوش مصنوعی در کارم استفاده کنم و نمی‌دانم از کجا شروع کنم.",
        fit: "جلسهٔ اختصاصی",
        how: "یک هفتهٔ معمولی کارتان را مرور می‌کنیم و پیدا می‌کنیم هوش مصنوعی کجا کمک می‌کند، کجا نه، و اول چه چیزی را امتحان کنید.",
        leave: "یک برنامهٔ کوتاه: چه ابزاری، چه قدم‌های اولی، و سراغ چه چیزی نروید.",
      },
      {
        id: "stuck",
        say: "با هوش مصنوعی چیزی ساخته‌ام و قابل اعتماد نیست.",
        fit: "کار مشترک روی مسئله",
        how: "صفحه‌تان را به اشتراک می‌گذارید و روی خود کار جلو می‌رویم: agent، دستورها، داده یا کد.",
        leave: "علت مشکل، و راه‌حل یا قدم بعدی برای امتحان.",
      },
      {
        id: "decide",
        say: "یک ایده یا تصمیم دارم و می‌خواهم بدانم جواب می‌دهد یا نه.",
        fit: "جلسهٔ اختصاصی",
        how: "آن را محک می‌زنیم: مدل واقعاً چه کاری می‌تواند بکند، هزینه‌اش چقدر است، چه چیزی ممکن است خراب شود، و چه شرط‌هایی لازم دارد.",
        leave: "بله، نه یا هنوز نه، با دلیلش.",
      },
      {
        id: "review",
        say: "کسی برایمان ساخته است و نظر دوم می‌خواهم.",
        fit: "بررسی مکتوب",
        how: "طراحی، جواب‌ها و روش ارزیابی‌اش را بررسی می‌کنم و نتیجه را می‌نویسم. بدون جلسه هم ممکن است.",
        leave: "یک نظر مکتوب که می‌توانید به تیمتان نشان دهید.",
      },
      {
        id: "team",
        say: "تیم یا شرکتم لازم دارد این ساخته شود.",
        fit: "ساختن کنار شما",
        how: "با یک جلسه دربارهٔ خود کار شروع می‌شود. بعد یک پیشنهاد مکتوب می‌گیرید و تصمیم با شماست.",
        leave: "محدودهٔ کار، ریسک‌ها و اولین چیزی که باید ساخته شود، حتی اگر کس دیگری آن را بسازد.",
      },
      {
        id: "learn",
        say: "می‌خواهم این را درست و متناسب با کارم یاد بگیرم.",
        fit: "جلسهٔ اختصاصی",
        how: "می‌بینیم چه می‌دانید و چه لازم دارید، و آن را به ترتیب می‌چینیم. اگر یک دوره برایتان کافی باشد، همین را می‌گویم.",
        leave: "مسیر یادگیری خودتان، با منبع و تمرین.",
      },
    ],
    leaveWith: "نتیجه برای شما",
    form: {
      goal: "می‌خواهید چه کاری انجام دهید؟",
      tried: "تا حالا چه چیزهایی را امتحان کرده‌اید؟",
      name: "نام شما",
      care: "اطلاعات بیماران، رمزها و هر چیز محرمانه را ننویسید.",
      missing: "اول یک جمله اینجا بنویسید.",
      telegram: "ارسال در تلگرام",
      email: "ارسال با ایمیل",
      copy: "کپی پیام",
      copied: "کپی شد",
      free: "اینجا چیزی رزرو یا پرداخت نمی‌شود. زمان و هزینه را در جواب می‌گویم و تصمیم با شماست.",
      sent: "پیامتان آنجا آماده است. دکمهٔ ارسال را بزنید تا به من برسد.",
    },
    message: {
      hello: "سلام، برای یک مسئله در هوش مصنوعی کمک می‌خواهم.",
      situation: "وضعیت من",
      goal: "کاری که می‌خواهم انجام دهم",
      tried: "چیزهایی که امتحان کرده‌ام",
      subject: "جلسهٔ اختصاصی هوش مصنوعی",
    },
    steps: {
      heading: "مسیر **کار**",
      items: [
        ["شما می‌گویید", "برای شروع دو سه جمله کافی است."],
        ["من جواب می‌دهم", "کمکی از من برمی‌آید یا نه، زمان و هزینه. اگر آدم مناسبش نباشم، پیش از پرداخت می‌گویم."],
        ["با هم کار می‌کنیم", "آنلاین، به فارسی یا انگلیسی."],
        ["نتیجه می‌ماند", "آنچه پیدا کردیم و تصمیم گرفتیم، مکتوب."],
      ],
    },
    know: {
      heading: "خوب است **بدانید**",
      items: [
        ["یک جلسه کامل است.", "اگر کار بیشتری لازم باشد، پیشنهاد جداگانه‌ای می‌گیرید و می‌توانید نپذیرید."],
        ["اصطلاح فنی لازم نیست.", "بگویید در کارتان چه می‌گذرد. پیدا کردن اسمش با من."],
        ["ویزیت پزشکی نیست.", "این جلسه‌ها دربارهٔ هوش مصنوعی است. اینجا دربارهٔ بیمار یا سلامت خودتان نظر نمی‌دهم."],
        ["قول نتیجه نمی‌دهم.", "می‌گویم اگر جای شما بودم چه می‌کردم و چرا، و کجا مطمئن نیستم."],
      ],
    },
    course: {
      text: "اگر می‌خواهید AI agent بسازید و هنوز مسئلهٔ خاصی ندارید، شاید دورهٔ زنده کافی باشد.",
      link: "دیدن دوره",
    },
    about: {
      heading: "با چه کسی **صحبت می‌کنید**",
      body: "متخصص قلب و عروق و مهندس نرم‌افزار هستم. مدیر تیم فنی و محصول دپارتمان مارکتینگ دیجی‌کالا هستم، SyncopeAI را در مرکز قلب تهران می‌سازم و دوره‌های زندهٔ AI agent برگزار می‌کنم.",
      link: "بیشتر دربارهٔ من",
    },
  },
};

export interface Told {
  goal: string;
  tried: string;
  name: string;
}

/** The one message that saves both sides the first ten. */
export function compose(content: ConsultContent, id: Situation, told: Told, site: string): string {
  const { message, situations } = content;
  const say = situations.find((one) => one.id === id)!.say;
  return [
    message.hello,
    `${message.situation}: ${say}`,
    told.goal.trim() && `${message.goal}:\n${told.goal.trim()}`,
    told.tried.trim() && `${message.tried}:\n${told.tried.trim()}`,
    told.name.trim(),
    `${site.replace("https://www.", "")}${content.path}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
