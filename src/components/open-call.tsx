"use client";

import Image from "next/image";
import { motionEvent } from "@/pulse/preference";
import { useEffect, useRef, useState } from "react";
import waiting from "@/assets/clips/waiting.webp";
import { openCall } from "@/content/films";
import { Dots, Pair } from "./brand";
import { Clip, allowed, useAmbient } from "./clip";
import { Rich } from "./rich";

type Scene = "waiting" | "answer" | "held";

/**
 * The series' own gesture, on the page: the evidence, then "Your call." She waits until the
 * visitor makes it, breathing 29 times a minute as on her monitor. Then the light goes round
 * her, as in the film. The page never says which call is right. That is the film's job.
 */
export function OpenCall() {
  const [choice, setChoice] = useState<string>();
  const [scene, setScene] = useState<Scene>("waiting");
  const wait = useRef<HTMLVideoElement>(null);
  const answer = useRef<HTMLVideoElement>(null);
  const attempt = useRef(0);
  useAmbient(wait, 0.2, !choice);

  useEffect(() => {
    if (!choice) return;
    const finish = () => {
      if (allowed()) return;
      attempt.current++;
      answer.current?.pause();
      setScene("held");
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduce.addEventListener("change", finish);
    window.addEventListener(motionEvent, finish);
    return () => {
      reduce.removeEventListener("change", finish);
      window.removeEventListener(motionEvent, finish);
    };
  }, [choice]);

  const call = (option: string) => {
    setChoice(option);
    const clip = answer.current;
    // Without footage (reduced motion, saved data) the last picture is the whole answer.
    if (!clip || !allowed()) return setScene("held");
    const current = ++attempt.current;
    clip.currentTime = 0;
    clip.play().then(
      () => { if (attempt.current === current) setScene("answer"); },
      () => { if (attempt.current === current) setScene("held"); },
    );
  };
  const reopen = () => {
    attempt.current++;
    answer.current?.pause();
    setChoice(undefined);
    setScene("waiting");
  };

  const layer = "absolute inset-0 size-full object-cover object-[50%_20%]";

  return (
    <article lang="en" dir="ltr" data-ground="night" className="panel">
      <div className="art-into-night relative aspect-[1.1] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%]">
        <Image src={waiting} alt="" sizes="(min-width: 1024px) 560px, 100vw" className={layer} />
        <Clip name="waiting" videoRef={wait} className={`${layer} ${scene === "waiting" ? "" : "invisible"}`} />
        <Clip
          name="answer"
          loop={false}
          videoRef={answer}
          onEnded={() => choice && setScene("held")}
          className={`${layer} ${scene === "waiting" ? "invisible" : ""}`}
        />
        {/* The cut the sweep has been building to. Loaded with the choice, so it is ready in time. */}
        {choice && (
          <Image
            src={openCall.art}
            alt=""
            loading="eager"
            sizes="(min-width: 1024px) 560px, 100vw"
            className={`absolute inset-0 size-full object-cover object-top ${scene === "held" ? "" : "invisible"}`}
          />
        )}
      </div>

      <div className="relative -mt-8 px-6 pb-8 lg:mt-0 lg:flex lg:min-h-[35rem] lg:flex-col lg:justify-center lg:px-10 lg:py-10">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 max-sm:text-[0.9375rem] sm:gap-x-7">
          {openCall.vitals.map(([name, value]) => (
            <li key={name}>
              <Pair name={name} value={value} />
            </li>
          ))}
        </ul>
        <h4 className="type-call mt-5 max-w-[8.5em] lg:max-w-[6em]">
          <Rich>{openCall.title}</Rich>
        </h4>
        <p className="type-lead mt-5 max-w-[24rem]">{openCall.line}</p>

        <div className="mt-8 min-h-[9.5rem] max-w-[23rem]" aria-live="polite">
          <p className="flex items-center gap-3 text-xl text-ink">
            <Dots state="open" className="h-5" />
            <b>Your call.</b>
          </p>
          {choice ? (
            <>
              <p className="mt-4">
                You said: <b>{choice.toLowerCase()}.</b> Now let her heart answer.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
                <a href={openCall.href} className="button button-gold">
                  Watch the film
                </a>
                <button type="button" onClick={reopen} className="link min-h-11">
                  Change your call
                </button>
              </div>
            </>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {openCall.options.map((option, index) => (
                <button key={option} type="button" onClick={() => call(option)} className="option">
                  <span className="text-quiet">{index + 1}</span>
                  <b>{option}</b>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
