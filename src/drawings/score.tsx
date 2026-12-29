"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SCORE_MS, heartSounds, notes, wrongNote, type Note } from "@/content/score";
import { Dot, Quiet, ink } from "@/pulse/ink";
import { round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * His score as it is written: every bar is a note at its real pitch, start and length. The gold
 * line is the solo violin. Silent, it runs like the other drawings; with sound, the pen is the
 * playhead of the film's own recording.
 */
interface Size {
  width: number;
  height: number;
  bar: number;
}
const WIDE: Size = { width: 1184, height: 290, bar: 4 };
const TALL: Size = { width: 350, height: 210, bar: 3 };
const [LOW, HIGH] = [26, 87];
/** A pause after the last chord before a silent run begins again. */
const REST_MS = 1600;

function plan({ width, height }: Size) {
  const floor = height - 26;
  const x = (at: number) => round(((at * 10) / SCORE_MS) * width);
  const y = (pitch: number) => round(8 + ((HIGH - pitch) / (HIGH - LOW)) * (floor - 16));
  const bars = (list: readonly Note[]) =>
    list.map(([start, length, pitch]) => `M${x(start)} ${y(pitch)}H${round(x(start + length) - 3)}`).join("");
  const [held, home, last] = wrongNote;
  return {
    /** Soft, middle and strong notes, so 100 bars are three paths. */
    layers: [
      { opacity: 0.4, d: bars(notes.filter((note) => note[3] < 45)) },
      { opacity: 0.65, d: bars(notes.filter((note) => note[3] >= 45 && note[3] < 65)) },
      { opacity: 1, d: bars(notes.filter((note) => note[3] >= 65)) },
    ],
    gold: `M0 ${y(held[2])}H${x(held[1])}L${x(home[0]) + 4} ${y(home[2])}H${x(home[0] + home[1])}M${x(last[0])} ${y(last[2])}H${x(last[0] + last[1])}`,
    heart: heartSounds.map(([at, second]) => `M${x(at)} ${height - 2}v${second ? -7 : -13}`).join(""),
    high: (ms: number) => y(ms / 10 < held[1] ? held[2] : home[2]),
  };
}
const PLANS = { wide: plan(WIDE), tall: plan(TALL) };

function Roll({ wide, at }: { wide: boolean; at: (ms: number) => number }) {
  const size = wide ? WIDE : TALL;
  const { layers, gold, heart, high } = wide ? PLANS.wide : PLANS.tall;
  const clip = `played-${wide ? "wide" : "tall"}`;

  const draw = useCallback(
    (ms: number, svg: SVGSVGElement) => {
      const now = at(ms);
      const x = (now / SCORE_MS) * size.width;
      svg.querySelector("[data-played]")!.setAttribute("width", String(Math.max(0, x)));
      svg.querySelector("[data-playhead]")!.setAttribute("transform", `translate(${x.toFixed(1)} 0)`);
      svg.querySelector("[data-pen]")!.setAttribute("transform", `translate(${x.toFixed(1)} ${high(now)})`);
    },
    [at, high, size.width],
  );
  const ref = usePulse<SVGSVGElement>(draw, -1);

  const written = (
    <>
      {layers.map(({ opacity, d }) => (
        <Quiet key={opacity} d={d} stroke={ink.music} strokeOpacity={opacity} strokeWidth={size.bar} strokeLinecap="butt" />
      ))}
      <Quiet d={gold} stroke={ink.films} strokeOpacity="0.16" strokeWidth="12" />
      <Quiet d={gold} stroke={ink.films} strokeOpacity="1" strokeWidth="3" />
      <Quiet d={heart} stroke={ink.paper} strokeOpacity="0.8" strokeWidth="2" />
    </>
  );

  return (
    // Music is written from the left in every language.
    <svg
      ref={ref}
      viewBox={`0 0 ${size.width} ${size.height}`}
      className={`w-full overflow-visible ${wide ? "hidden lg:block" : "lg:hidden"}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clip}>
          <rect data-played="" y="-20" width={size.width} height={size.height + 40} />
        </clipPath>
      </defs>
      <g opacity="0.24">{written}</g>
      <g clipPath={`url(#${clip})`}>{written}</g>
      <g data-playhead="" transform={`translate(${size.width} 0)`}>
        <Quiet d={`M0 0V${size.height}`} strokeOpacity="0.35" />
      </g>
      <g data-pen="" transform={`translate(${size.width} ${high(SCORE_MS)})`}>
        <Dot size={22} stroke="var(--pen)" strokeOpacity="0.14" />
        <Dot size={8} stroke="var(--pen)" />
      </g>
    </svg>
  );
}

interface Props {
  play: string;
  stop: string;
}

export function Score({ play, stop }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const at = useCallback((ms: number) => {
    const sound = audio.current;
    if (sound && !sound.paused) return Math.min(SCORE_MS, sound.currentTime * 1000);
    return ms < 0 ? SCORE_MS : Math.min(SCORE_MS, ms % (SCORE_MS + REST_MS));
  }, []);

  const toggle = () => {
    const sound = audio.current;
    if (!sound) return;
    if (playing) return sound.pause();
    sound.currentTime = 0;
    sound.play().catch(() => setPlaying(false));
  };

  // A sound that is no longer on the screen has nothing to explain.
  useEffect(() => {
    const sound = audio.current;
    const box = sound?.parentElement;
    if (!sound || !box) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting || sound.pause());
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <audio
        ref={audio}
        src="/sound/score.m4a"
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <Roll wide at={at} />
      <Roll wide={false} at={at} />
      <button type="button" onClick={toggle} className="button button-gold mt-8 gap-3">
        <svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden="true">
          {playing ? <path d="M3 3h3.5v10H3zM9.5 3H13v10H9.5z" /> : <path d="M4 2.2v11.6a.6.6 0 0 0 .9.5l9.2-5.8a.6.6 0 0 0 0-1L4.9 1.7a.6.6 0 0 0-.9.5z" />}
        </svg>
        {playing ? stop : play}
      </button>
    </div>
  );
}
