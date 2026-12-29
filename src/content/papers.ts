import type { Entry, Locale } from "./types";

type Text = Record<Locale, string>;

export interface Paper extends Entry {
  subject: "nerve" | "artery" | "joined" | "skipped";
  figure: Text;
  caption: Text;
  kind: Text;
  question: Text;
}

const article = { en: "Journal article", fa: "مقالهٔ پژوهشی" };

export const papers: Paper[] = [
  {
    period: "2023",
    subject: "nerve",
    kind: article,
    figure: { en: "33 of 119", fa: "۳۳ از ۱۱۹" },
    caption: { en: "patients had cranial nerve involvement", fa: "بیمار دچار درگیری اعصاب جمجمه‌ای بودند" },
    question: {
      en: "How often does malignant otitis externa affect the cranial nerves?",
      fa: "در اوتیت خارجی بدخیم، درگیری اعصاب جمجمه‌ای چقدر شایع است؟",
    },
    title:
      "Cranial nerve palsy prevalence and associated factors in patients with malignant otitis externa",
    at: "Laryngoscope Investigative Otolaryngology",
    href: "https://onlinelibrary.wiley.com/doi/full/10.1002/lio2.1035",
  },
  {
    period: "2023",
    subject: "artery",
    kind: article,
    figure: { en: "7,152", fa: "۷٬۱۵۲" },
    caption: { en: "participants in the Pars Cohort analysis", fa: "شرکت‌کننده از مطالعهٔ کوهورت پارس" },
    question: {
      en: "Which factors were linked to a higher estimated 10-year cardiovascular risk?",
      fa: "چه عواملی با افزایش خطر برآوردشدهٔ ده‌سالهٔ بیماری قلبی‌عروقی ارتباط داشتند؟",
    },
    title:
      "Association between Nontraditional Risk Factors and Calculated 10-Year Risk of Atherosclerotic Cardiovascular Disease in a Large General Population: Based on the Pars Cohort Study",
    at: "Journal of Tehran University Heart Center",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10225028/",
  },
  {
    period: "2022",
    subject: "joined",
    kind: { en: "Conference abstract", fa: "چکیدهٔ همایش" },
    figure: { en: "LDLR", fa: "LDLR" },
    caption: { en: "the gene for the LDL receptor", fa: "ژن گیرندهٔ لیپوپروتئین کم‌چگال" },
    question: {
      en: "Can MaxSpliZer predict how LDLR variants affect RNA splicing?",
      fa: "آیا می‌توان اثر واریانت‌های ژن LDLR را بر پیرایش RNA پیش‌بینی کرد؟",
    },
    title:
      "MaxSpliZer: A Tool To Predict Effects Of LDLR Splice Variants Based On The Maximum Entropy Model",
    at: "Arteriosclerosis, Thrombosis, and Vascular Biology",
    href: "https://www.ahajournals.org/doi/abs/10.1161/atvb.42.suppl_1.431",
  },
  {
    period: "2022",
    subject: "skipped",
    kind: { en: "Preprint", fa: "پیش‌چاپ" },
    figure: { en: "MaxSpliZer", fa: "MaxSpliZer" },
    caption: { en: "a tool for evaluating splice variants", fa: "ابزاری برای ارزیابی واریانت‌های مؤثر بر پیرایش" },
    question: {
      en: "How closely do the tool’s predictions agree with ClinVar classifications?",
      fa: "پیش‌بینی‌های این ابزار چقدر با طبقه‌بندی‌های ClinVar همخوانی دارند؟",
    },
    title:
      "MaxSpliZer: a Tool to Predict Effects of Splice Variants Based on the Maximum Entropy Model",
    at: "Authorea",
    href: "https://www.authorea.com/users/519960/articles/586392",
  },
];
