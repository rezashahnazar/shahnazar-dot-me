"use client";

import Image from "next/image";
import { useState } from "react";
import { openCall } from "@/content/films";
import { Dots, Pair } from "./brand";
import { Rich } from "./rich";

/**
 * The series' own gesture, on the page: the evidence, then "Your call." The page
 * never says which call is right. That is the film's job.
 */
export function OpenCall() {
  const [choice, setChoice] = useState<string>();

  return (
    <div lang="en" dir="ltr" className="relative overflow-hidden">
      <div className="art-into-night relative aspect-square w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%]">
        <Image
          src={openCall.art}
          alt=""
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-top"
        />
      </div>

      <div className="page relative -mt-8 pb-14 lg:mt-0 lg:flex lg:min-h-[46rem] lg:flex-col lg:justify-center lg:py-24">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 max-sm:text-[0.9375rem] sm:gap-x-7">
          {openCall.vitals.map(([name, value]) => (
            <li key={name}>
              <Pair name={name} value={value} />
            </li>
          ))}
        </ul>
        <h3 className="type-call mt-5 max-w-[8.5em] lg:max-w-[6em]">
          <Rich>{openCall.title}</Rich>
        </h3>
        <p className="type-lead mt-5 max-w-[24rem]">{openCall.line}</p>

        <div className="mt-10 min-h-[9.5rem] max-w-[30rem]" aria-live="polite">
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
                <a href={openCall.href} className="button button-ink">
                  Watch the film
                </a>
                <button type="button" onClick={() => setChoice(undefined)} className="link">
                  Change your call
                </button>
              </div>
            </>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {openCall.options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setChoice(option)}
                  className="flex h-16 items-center gap-4 rounded-2xl border border-hair bg-night/60 px-5 text-start text-lg backdrop-blur-sm transition-colors hover:border-gold"
                >
                  <span className="text-quiet">{index + 1}</span>
                  <b>{option}</b>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
