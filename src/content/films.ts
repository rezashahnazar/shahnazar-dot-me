import type { StaticImageData } from "next/image";
import callArt from "@/assets/films/would-you-send-her-home-art.webp";
import oneBeatCover from "@/assets/films/in-one-beat.webp";
import pciCover from "@/assets/films/pci-or-thrombolytic.webp";
import clotCover from "@/assets/films/wrong-clot.webp";
import eightyCover from "@/assets/films/where-is-the-80.webp";

/** A bold name and a quiet value, as the covers write "Bed 12 76/43". */
export type Pair = [name: string, value: string];

export interface Film {
  /** The words on the cover, read out by screen readers. */
  title: string;
  pair: Pair;
  /** One line under the cover. Never name the diagnosis: the film asks for it. */
  line: string;
  href: string;
  cover: StaticImageData;
  /** A silent loop from the film, in public/clips. It never shows the answer. */
  clip: string;
}

const reel = (id: string) => `https://www.instagram.com/reel/${id}/`;

/** The newest case. The visitor makes the call here; the film holds the answer. */
export const openCall = {
  title: "Would you send her [home?]",
  line: "She buried him a week ago. Now she can’t catch her breath.",
  vitals: [
    ["Pulse", "118"],
    ["Oxygen", "96%"],
    ["Pressure", "112/70"],
  ] as Pair[],
  options: ["Send her home", "Keep her"],
  href: reel("DhR_V8TTb9U"),
  /** Wide artwork without words on it. */
  art: callArt,
};

/** The breakdown of the score of "ST elevation. PCI or thrombolytic?". */
export const scoreReel = reel("Dfd7KXjOnFW");

/** The newest after the open call. The row holds four. */
export const films: Film[] = [
  {
    title: "Aspirin stops the wrong clot.",
    pair: ["AF", "red clot"],
    line: "Why atrial fibrillation needs an anticoagulant.",
    href: reel("DgyL8vhBYaD"),
    cover: clotCover,
    clip: "clot",
  },
  {
    title: "120/80. Where is the 80 in your heartbeat?",
    pair: ["Pressure", "120/80"],
    line: "Finding the 80 inside one beat.",
    href: reel("DfiyPrRIW5e"),
    cover: eightyCover,
    clip: "eighty",
  },
  {
    title: "ST elevation. PCI or thrombolytic?",
    pair: ["Cath lab", "3 hours away"],
    line: "His ECG says STEMI. What do you give him?",
    href: reel("DfaTsK1Tkos"),
    cover: pciCover,
    clip: "ten",
  },
  {
    title: "72 to 186. In one beat.",
    pair: ["ER 3", "186"],
    line: "It was 72 a moment ago. What changed in one beat?",
    href: reel("DfHmsywuEHu"),
    cover: oneBeatCover,
    clip: "beat",
  },
];
