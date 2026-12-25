import { papers } from "./papers";
import type { PageContent } from "./types";

/**
 * Persian page. Most lines are Reza's own published words: the previous site,
 * the course page on Skyroom and the Radio Karnakon episode notes. Lines marked
 * "new" were written for this version.
 */
export const fa: PageContent = {
  locale: "fa",
  dir: "rtl",
  htmlLang: "fa-IR",
  path: "/fa",
  meta: {
    title: "رضا شاه‌نظر | متخصص قلب و عروق، مهندس نرم‌افزار",
    description:
      "وب‌سایت شخصی رضا شاه‌نظر، متخصص قلب و عروق و مهندس نرم‌افزار، دانش‌آموخته دانشگاه علوم پزشکی تهران، مرکز قلب تهران.",
  },
  skipLink: "رفتن به محتوای اصلی",
  nav: {
    films: "فیلم‌ها", // new
    course: "دورهٔ جدید",
    work: "سوابق حرفه‌ای",
    publications: "تالیفات",
    contact: "تماس",
  },
  otherLanguage: { label: "English", href: "/", locale: "en" },
  themeLabel: "تغییر تم",
  hero: {
    name: "رضا شاه‌نظر",
    lead: "متخصص قلب و عروق و مهندس نرم‌افزار. دانش‌آموخته دانشگاه علوم پزشکی تهران، مرکز قلب تهران.",
    follow: "اینستاگرام",
    write: "تماس",
    courseLink: "دورهٔ جدید: Multi-Agent Researcher",
  },
  films: {
    casesHeading: "فیلم‌های کوتاه پزشکی", // new
    casesLead: "به زبان انگلیسی، دربارهٔ قلب و ECG.", // new
    explainersHeading: "هر فیلم، یک مکانیسم", // new
    explainersLead: "به زبان انگلیسی.", // new
    all: "همهٔ فیلم‌ها در اینستاگرام", // new
    disclaimer: "این فیلم‌ها برای آموزش ساخته شده‌اند و جای نظر پزشک را نمی‌گیرند.", // new
    watch: "تماشا در اینستاگرام:", // new
  },
  course: {
    heading: "دورهٔ جدید، زنده و آنلاین",
    body: "در این دوره تیمی از AI agentها می‌سازید که یک پرسش واقعی را بین خودشان تقسیم می‌کنند، جست‌وجو می‌کنند، منابع همدیگر را بررسی می‌کنند و گزارشی می‌نویسند که هر ادعایش به منبع می‌رسد. بعد یادشان می‌دهید اشتباه‌های هر اجرا را ثبت کنند و در اجرای بعدی به کار بگیرند.",
    facts: [
      { label: "زمان", value: "چهارشنبه ۱۶ دی و پنجشنبه ۲۴ دی، ساعت ۱۵ تا ۱۸" },
      {
        label: "ویژگی‌ها",
        value: "۶ ساعت کلاس زنده با پرسش و پاسخ، ویدیوی هر جلسه حداکثر تا ۴۸ ساعت بعد",
      },
      {
        label: "چه چیزی لازم دارید؟",
        value: "لپ‌تاپ مک یا ویندوز و حساب Claude یا ChatGPT. برای اجرای کامل تمرین‌ها اشتراک پولی لازم است و هزینهٔ آن جزو شهریه نیست. برنامه‌نویسی لازم نیست.",
      },
      { label: "شهریه", value: "۳٬۷۹۰٬۰۰۰ تومان" },
    ],
    register: "ثبت‌نام",
  },
  work: {
    heading: "سوابق حرفه‌ای",
    entries: [
      {
        period: "۱۴۰۵ تا اکنون",
        title: "مدیر تیم فنی و محصول دپارتمان مارکتینگ",
        at: "دیجی‌کالا",
        earlier: [
          { period: "نیمهٔ دوم ۱۴۰۴", title: "مهندس نرم‌افزار، بخش فناوری" },
          { period: "۱۴۰۳ تا ۱۴۰۴", title: "مدیر Product Marketing" },
          { period: "۱۴۰۲ تا ۱۴۰۳", title: "سرپرست Product Marketing" },
          { period: "۱۴۰۱ تا ۱۴۰۲", title: "سرپرست علم داده" },
          { period: "۱۴۰۱", title: "متخصص ارشد علم داده" },
        ],
      },
      {
        period: "۱۴۰۰ تا ۱۴۰۱",
        title: "هم‌بنیانگذار و مدیر فناوری",
        at: "زی‌دکتر",
        note: "توسعه پلتفرم پزشکی آنلاین و مدیریت فنی استارتاپ",
      },
      {
        period: "۱۳۹۷ تا ۱۴۰۰",
        title: "بنیانگذار و مدیر",
        at: "sClass College",
        note: "پلتفرم آموزش آنلاین المپیاد زیست‌شناسی",
      },
    ],
  },
  medicine: {
    heading: "تحصیلات",
    entries: [
      {
        period: "۱۳۹۷ تا ۱۴۰۱",
        title: "دکترای تخصصی قلب و عروق",
        at: "دانشگاه علوم پزشکی تهران، مرکز قلب تهران",
      },
      {
        period: "۱۳۸۸ تا ۱۳۹۵",
        title: "دکترای پزشکی عمومی",
        at: "دانشگاه علوم پزشکی تهران",
      },
      {
        period: "۱۳۸۷",
        title: "مدال طلای المپیاد زیست‌شناسی ایران",
        at: "باشگاه دانش‌پژوهان جوان",
      },
    ],
  },
  teaching: {
    heading: "سوابق تدریس",
    entries: [
      {
        period: "۱۴۰۴ تا اکنون",
        title: "ECG Nightclub",
        note: "جلسه‌های آنلاین ECG و قلب، همراه همکاران مرکز قلب تهران", // new
      },
      {
        period: "۱۴۰۵",
        title: "دوره‌های زندهٔ ساخت AI agent", // new
      },
      {
        period: "۱۳۸۸ تا ۱۳۹۹",
        title: "دبیر آمار زیستی و ژنتیک",
        at: "سمپاد (سازمان ملی پرورش استعدادهای درخشان)",
      },
      {
        period: "۱۳۹۴ تا ۱۳۹۹",
        title: "هماهنگ‌کننده و دبیر المپیاد زیست‌شناسی",
        at: "باشگاه طلایی‌ها",
      },
      {
        period: "۱۳۹۲ تا ۱۳۹۷",
        title: "دبیر آمار زیستی و ژنتیک",
        at: "مجتمع آموزشی علامه طباطبایی",
      },
      {
        period: "۱۳۹۲ تا ۱۳۹۶",
        title: "مدیر علمی المپیاد زیست‌شناسی",
        at: "دبیرستان فرزانگان ۲ تهران",
      },
      {
        period: "۱۳۹۳ تا ۱۳۹۶",
        title: "دبیر آمار زیستی و ژنتیک",
        at: "دبیرستان فرزانگان ۱ تهران",
      },
      {
        period: "۱۳۹۲ تا ۱۳۹۴",
        title: "مدیر علمی المپیاد زیست‌شناسی",
        at: "دبیرستان علامه حلی",
      },
      {
        period: "۱۳۸۹ تا ۱۳۹۱",
        title: "مدیر دوره تابستان المپیاد ملی زیست‌شناسی",
        at: "باشگاه دانش‌پژوهان جوان",
      },
      {
        period: "۱۳۸۸ تا ۱۳۹۱",
        title: "عضو کمیته ملی المپیاد زیست‌شناسی و دبیر بیوشیمی",
        at: "باشگاه دانش‌پژوهان جوان",
      },
      {
        period: "۱۳۸۸ تا ۱۳۹۰",
        title: "مدیر علمی دوره کشوری آماده‌سازی المپیاد جهانی زیست‌شناسی",
        at: "باشگاه دانش‌پژوهان جوان",
      },
      {
        period: "۱۳۸۸ تا ۱۳۹۰",
        title: "هماهنگ‌کننده آزمون المپیاد ملی زیست‌شناسی",
        at: "باشگاه دانش‌پژوهان جوان",
      },
    ],
  },
  books: {
    heading: "تالیفات",
    entries: [
      {
        period: "۱۳۹۲ تا ۱۳۹۹",
        title: "ژنتیک کلاسیک",
        at: "انتشارات فاطمی",
        note: "۵ چاپ، بیش از ۵۰۰۰ نسخه فروش",
        href: "https://www.digikala.com/product/dkp-1902503/",
      },
      {
        period: "۱۳۸۹ تا ۱۴۰۱",
        title: "مبانی آمار زیستی",
        at: "انتشارات دانش‌پژوهان جوان",
        href: "https://www.digikala.com/product/dkp-13792425/",
      },
      {
        period: "۱۴۰۲",
        title: "المپیادهای زیست‌شناسی ایران (مرحله اول)",
        at: "انتشارات دانش‌پژوهان جوان",
        href: "https://www.digikala.com/product/dkp-10066431/",
      },
      {
        period: "۱۴۰۲",
        title: "المپیادهای زیست‌شناسی ایران (مرحله دوم)",
        at: "انتشارات دانش‌پژوهان جوان",
        href: "https://www.digikala.com/product/dkp-10066813/",
      },
      {
        period: "۱۴۰۲",
        title: "المپیادهای جهانی زیست‌شناسی",
        at: "انتشارات دانش‌پژوهان جوان",
        note: "تدوین و انتشار زیر نظر رضا شاه‌نظر",
        href: "https://www.digikala.com/product/dkp-10106563/",
      },
    ],
  },
  papers: { heading: "انتشارات علمی", entries: papers },
  talks: {
    heading: "گفتگوها", // new
    entries: [
      {
        period: "مهر ۱۴۰۵",
        title: "از تخصص قلب تا هوش مصنوعی در دیجی‌کالا",
        at: "رادیو کارنکن، با امین آرامش",
        href: "https://podcasts.apple.com/us/podcast/id1439014988?i=1000795882809",
      },
      {
        period: "اسفند ۱۴۰۱",
        title: "Data Science at Digikala",
        at: "پادکست طبقه ۱۶، قسمت ۸۵",
        href: "https://shows.acast.com/tabaghe16/episodes/ep-85-data-science-at-digikala",
      },
    ],
  },
  contact: { heading: "تماس", lead: "ایمیل:" },
  missing: {
    heading: "صفحه مورد نظر پیدا نشد",
    body: "متاسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد.",
    back: "بازگشت به صفحه اصلی",
  },
};
