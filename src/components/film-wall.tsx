"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Film } from "@/content/films";
import { Pair } from "./brand";
import { Clip, play } from "./clip";

interface Props {
  films: Film[];
  watch: string;
}

/** One film's turn on a wide screen, a little longer than its clip. */
const TURN_MS = 4800;

/**
 * Four covers in a row, as posters on a wall.
 * On a wide screen they cut to their films one after another, and wait under a pointer.
 * The films are in English in every language, so the captions stay English.
 */
export function FilmWall({ films, watch }: Props) {
  const wall = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const running = visible && !hovered;
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const element = wall.current;
    if (!element) return;
    const wide = window.matchMedia("(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let inView = false;
    const sync = () => setVisible(inView && wide.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.6;
      sync();
    }, { threshold: 0.6 });
    observer.observe(element);
    wide.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const next = setTimeout(() => setTurn((turn + 1) % films.length), TURN_MS);
    return () => clearTimeout(next);
  }, [films.length, running, turn]);

  return (
    <ul
      ref={wall}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(false)}
      lang="en"
      dir="ltr"
      className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4"
    >
      {films.map((film, i) => (
        <li key={film.href}>
          <FilmCover film={film} watch={watch} turn={running && i === turn} />
        </li>
      ))}
    </ul>
  );
}

/** A cover that cuts to its film: under the pointer, or in the middle of a phone's screen. */
function FilmCover({ film, watch, turn }: { film: Film; watch: string; turn: boolean }) {
  const card = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false);

  const [selected, setSelected] = useState(false);
  const roll = () => play(video.current);
  const stop = useCallback(() => {
    const clip = video.current;
    if (!clip) return;
    clip.pause();
    clip.currentTime = 0;
    setRolling(false);
  }, []);

  useEffect(() => {
    if (!turn && !selected) return;
    roll();
    return stop;
  }, [stop, turn, selected]);

  useEffect(() => {
    const clip = video.current;
    const element = card.current;
    if (!clip || !element) return;

    // The cut happens on the first real frame, never on an empty one.
    const cut = () => setRolling(true);
    clip.addEventListener("playing", cut);

    let observer: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? roll() : stop()), {
        rootMargin: "-42% 0px -42% 0px",
      });
      observer.observe(element);
    }
    return () => {
      clip.removeEventListener("playing", cut);
      observer?.disconnect();
    };
  }, [stop]);

  return (
    <a
      ref={card}
      href={film.href}
      className="cover group block"
      data-rolling={rolling}
      onPointerEnter={(event) => event.pointerType === "mouse" && setSelected(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setSelected(false)}
      onFocus={() => setSelected(true)}
      onBlur={() => setSelected(false)}
    >
      <span className="relative block overflow-hidden rounded-lg">
        <Image
          src={film.cover}
          alt={film.title}
          sizes="(min-width: 1024px) 215px, 50vw"
          className="aspect-[3/4] w-full object-cover"
        />
        <Clip
          name={film.clip}
          videoRef={video}
          className={`absolute inset-0 size-full object-cover ${rolling ? "" : "invisible"}`}
        />
        <span className="cover-pen" />
      </span>
      <span className="relative block pt-3">
        <span className="sr-only">{watch} </span>
        <Pair name={film.pair[0]} value={film.pair[1]} />
        <span className="type-small mt-1 block transition-colors group-hover:text-ink">{film.line}</span>
      </span>
    </a>
  );
}
