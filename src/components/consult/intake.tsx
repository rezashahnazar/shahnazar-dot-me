"use client";

import { useEffect, useRef, useState } from "react";
import { compose, type ConsultContent, type Situation, type Told } from "@/content/consult";
import { links, site } from "@/content/profile";
import { Dots } from "../brand";
import { useSlipTool } from "./slip-tool";

interface Props {
  content: ConsultContent;
  /** The letterhead of the slip. */
  doctor: { name: string; byline: string };
}

/**
 * Getting an appointment, as in a clinic: say what brings you in, fill in one slip of paper,
 * hand it over. Telegram, the mail app or the clipboard takes the slip to him. Nothing is
 * stored here.
 */
export function Intake({ content, doctor }: Props) {
  const { situations, slip } = content;
  const [chosen, setChosen] = useState<Situation>(situations[0].id);
  /** On a phone the list folds to the chosen sentence, so the slip follows on the same screen. */
  const [folded, setFolded] = useState(false);
  const [told, setTold] = useState<Told>({ name: "", goal: "", tried: "", when: "" });
  const [state, setState] = useState<"free" | "missing" | "sent" | "copied" | "manual">("free");
  const goal = useRef<HTMLTextAreaElement>(null);
  const top = useRef<HTMLDivElement>(null);

  // shahnazar.me/consult#stuck opens on that sentence, so he can answer with an exact link.
  useEffect(() => {
    const follow = () => {
      const named = situations.find((one) => `#${one.id}` === window.location.hash);
      if (!named) {
        if (window.location.hash === "#intake") setFolded(false);
        return;
      }
      setState("free");
      setChosen(named.id);
      setFolded(true);
      top.current?.scrollIntoView();
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [situations]);

  // The list has just folded above the finger, so the chosen sentence goes to the top.
  useEffect(() => {
    if (folded && window.matchMedia("(max-width: 1023px)").matches) top.current?.scrollIntoView();
  }, [folded, chosen]);

  useSlipTool(content, (reason, words) => {
    if (reason) setChosen(reason);
    setTold(words);
    setState("free");
    setFolded(true);
  });

  const changeReason = () => {
    history.replaceState(history.state, "", "#intake");
    setFolded(false);
  };

  const visit = situations.find((one) => one.id === chosen)!;
  const message = compose(content, chosen, told, site.url);
  const telegram = `${links.telegram}?text=${encodeURIComponent(message)}`;
  const email = `mailto:${site.email}?subject=${encodeURIComponent(content.name)}&body=${encodeURIComponent(message)}`;

  /** Stops an empty slip and shows where to write. */
  const ready = () => {
    if (told.goal.trim()) return true;
    setState("missing");
    goal.current?.focus();
    return false;
  };
  const send = (event: React.MouseEvent) => {
    if (ready()) setState("sent");
    else event.preventDefault();
  };
  const copy = async () => {
    if (!ready()) return;
    try {
      await navigator.clipboard.writeText(message);
      setState("copied");
    } catch {
      setState("manual");
    }
  };
  const write = (key: keyof Told) => ({
    name: key,
    dir: "auto",
    value: told[key],
    onChange: (event: { target: { value: string } }) => {
      setTold({ ...told, [key]: event.target.value });
      setState("free");
    },
  });

  return (
    <div ref={top} className="consult-start mt-8 lg:mt-12 lg:grid lg:grid-cols-[1fr_31rem] lg:items-start lg:gap-x-20">
      <fieldset>
        <legend className="sr-only">{content.which.replaceAll("*", "")}</legend>
        {/* A link to any reason lands at the top, even when its row is folded. */}
        {situations.map(({ id }) => (
          <span key={id} id={id} aria-hidden="true" className="block" />
        ))}
        {situations.map((one) => {
          const on = one.id === chosen;
          return (
            <div key={one.id} data-folded={folded} className={`consult-row ${folded && !on ? "max-lg:hidden" : ""}`}>
              <label className="consult-say">
                <input
                  type="radio"
                  name="situation"
                  value={one.id}
                  checked={on}
                  onChange={() => setChosen(one.id)}
                  onClick={() => {
                    setState("free");
                    setChosen(one.id);
                    history.replaceState(history.state, "", `#${one.id}`);
                    setFolded(true);
                  }}
                  className="sr-only"
                />
                <span>{one.say}</span>
                <i aria-hidden="true" />
              </label>
              {on && (
                <div className="consult-how pb-6">
                  <p>{one.how}</p>
                  <p className="mt-3">
                    <b>{content.prescription}:</b> {one.leave}
                  </p>
                </div>
              )}
            </div>
          );
        })}
        {folded && (
          <button type="button" onClick={changeReason} className="link mt-1 min-h-11 lg:hidden">
            {content.change}
          </button>
        )}
      </fieldset>

      <div data-ground="paper" className={`slip max-lg:mt-6 ${folded ? "" : "max-lg:hidden"}`}>
        <div className="flex items-start justify-between gap-4">
          <p>
            <b className="block text-lg leading-tight">{doctor.name}</b>
            <span className="text-sm">{doctor.byline}</span>
          </p>
          <Dots state="open" className="h-5" />
        </div>
        {/* The rule of the letterhead is one heartbeat. */}
        <svg viewBox="0 0 440 40" className="slip-beat" aria-hidden="true">
          <path d="M0 26H176c5 0 6-6 11-6s6 6 11 6h7l4 4 7-28 8 36 5-12h11c8 0 9-10 17-10s9 10 17 10H440" />
        </svg>
        <p className="flex items-baseline justify-between gap-4" aria-live="polite">
          <b className="text-2xl leading-tight">{visit.fit}</b>
          <span className="text-sm">{slip.where}</span>
        </p>

        <div className="mt-5 space-y-4">
          <label className="field">
            <span>{slip.name}</span>
            <input type="text" autoComplete="name" maxLength={80} {...write("name")} />
          </label>
          <label className="field">
            <span>{slip.goal}</span>
            <textarea ref={goal} rows={2} maxLength={700} required aria-describedby={state === "missing" ? "goal-error" : undefined} aria-invalid={state === "missing"} {...write("goal")} />
            {state === "missing" && <b id="goal-error" role="alert" className="slip-missing">{slip.missing}</b>}
          </label>
          <label className="field">
            <span>{slip.tried}</span>
            <textarea rows={1} maxLength={500} {...write("tried")} />
          </label>
          <label className="field">
            <span>{slip.when}</span>
            <input type="text" maxLength={160} {...write("when")} />
          </label>
        </div>
        <p className="mt-4 text-sm">{slip.care}</p>
        <a href={telegram} target="_blank" rel="noopener" onClick={send} className="button button-gold mt-5 min-h-14 w-full text-lg">
          {slip.telegram}
        </a>
        <div className="mt-2 flex items-center justify-between gap-4">
          <a href={email} onClick={send} className="slip-link">
            {slip.email}
          </a>
          <button type="button" onClick={copy} className="slip-link">
            {state === "copied" ? slip.copied : slip.copy}
          </button>
        </div>
        <p className="mt-2 text-sm" role="status">
          {state === "missing" ? slip.free : slip[state]}
        </p>
        {state === "manual" && (
          <textarea
            className="mt-2 w-full resize-y bg-transparent text-base"
            aria-label={slip.copy}
            rows={6}
            dir="auto"
            readOnly
            value={message}
            onFocus={(event) => event.target.select()}
          />
        )}
      </div>
    </div>
  );
}
