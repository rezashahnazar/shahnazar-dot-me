import type { StaticImageData } from "next/image";
import homeCover from "@/assets/films/would-you-send-her-home.webp";
import collapseCover from "@/assets/films/why-did-she-collapse.webp";
import whyHerCover from "@/assets/films/ondansetron-why-her.webp";
import oneBeatCover from "@/assets/films/in-one-beat.webp";
import pciCover from "@/assets/films/pci-or-thrombolytic.webp";
import oneRuleCover from "@/assets/films/12-leads-one-rule.webp";
import stCover from "@/assets/films/st-elevation.webp";
import clotCover from "@/assets/films/wrong-clot.webp";
import eightyCover from "@/assets/films/where-is-the-80.webp";
import deltaCover from "@/assets/films/read-the-delta.webp";

export interface Film {
  /** The words on the cover, read out by screen readers. */
  title: string;
  /** One line under the cover. Never name the diagnosis: the film asks for it. */
  line: string;
  href: string;
  cover: StaticImageData;
}

const reel = (id: string) => `https://www.instagram.com/reel/${id}/`;

/** Newest first. */
export const caseFilms: Film[] = [
  {
    title: "Would you send her home?",
    line: "She buried him a week ago. Now she can’t catch her breath.",
    href: reel("DhR_V8TTb9U"),
    cover: homeCover,
  },
  {
    title: "ST elevation. PCI or thrombolytic?",
    line: "His ECG says STEMI. The cath lab is three hours away.",
    href: reel("DfaTsK1Tkos"),
    cover: pciCover,
  },
  {
    title: "72 to 186. In one beat.",
    line: "What changed his heart rate in a single beat?",
    href: reel("DfHmsywuEHu"),
    cover: oneBeatCover,
  },
  {
    title: "The treatment worked. So why did she collapse?",
    line: "Two liters out, lungs clear. Then she sat up.",
    href: reel("DeyB_MTOHqM"),
    cover: collapseCover,
  },
  {
    title: "Ondansetron. For vomiting. Why her?",
    line: "Safe for most people. Not for her.",
    href: reel("DeftPQGoJOT"),
    cover: whyHerCover,
  },
];

export const explainers: Film[] = [
  {
    title: "12 leads. One rule.",
    line: "Why every lead of the ECG looks the way it does.",
    href: reel("DePjCa2TFhm"),
    cover: oneRuleCover,
  },
  {
    title: "ST elevation: is the ST up, or the baseline down?",
    line: "What the ST segment is measured against.",
    href: reel("DeUakglM6t3"),
    cover: stCover,
  },
  {
    title: "Aspirin stops the wrong clot.",
    line: "Why atrial fibrillation needs an anticoagulant.",
    href: reel("DgyL8vhBYaD"),
    cover: clotCover,
  },
  {
    title: "120/80. Where is the 80 in your heartbeat?",
    line: "Finding diastolic pressure inside one beat.",
    href: reel("DfiyPrRIW5e"),
    cover: eightyCover,
  },
  {
    title: "Read the delta. Find the pathway.",
    line: "What a delta wave says about where it starts.",
    href: reel("DfhRuZ2TRRw"),
    cover: deltaCover,
  },
];
