"use client";

import { useEffect, useRef, useState } from "react";
import { compose, type ConsultContent, type Situation } from "@/content/consult";
import { links, site } from "@/content/profile";

/**
 * From "I need help with AI" to one complete message. A person picks the sentence that sounds
 * like them, reads what fits it, and writes two answers. Telegram, the mail app or the
 * clipboard takes the rest. Nothing is stored here.
 */
export function Intake({ content }: { content: ConsultContent }) {
  const { situations, form } = content;
  const [chosen, setChosen] = useState<Situation>(situations[0].id);
  /** On a phone the list folds to the chosen sentence, so the answer is on the same screen. */
  const [folded, setFolded] = useState(false);
  const [told, setTold] = useState({ goal: "", tried: "", name: "" });
  const [state, setState] = useState<"free" | "missing" | "sent" | "copied">("free");
  const goal = useRef<HTMLTextAreaElement>(null);
  const top = useRef<HTMLDivElement>(null);

  // shahnazar.me/consult#stuck opens on that sentence, so he can answer with an exact link.
  useEffect(() => {
    const follow = () => {
      const named = situations.find((one) => `#${one.id}` === window.location.hash);
      if (!named) return;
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

  const fit = situations.find((one) => one.id === chosen)!;
  const message = compose(content, chosen, told, site.url);
  const telegram = `${links.telegram}?text=${encodeURIComponent(message)}`;
  const email = `mailto:${site.email}?subject=${encodeURIComponent(content.message.subject)}&body=${encodeURIComponent(message)}`;

  /** Stops an empty message and shows where to write. */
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
      // No clipboard here. Telegram and email still carry the message.
    }
  };
  const write = (key: keyof typeof told) => ({
    value: told[key],
    onChange: (event: { target: { value: string } }) => {
      setTold({ ...told, [key]: event.target.value });
      setState("free");
    },
  });

  return (
    <div ref={top} className="consult-start mt-8 lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-x-16">
      <fieldset>
        <legend className="sr-only">{content.which.replaceAll("*", "")}</legend>
        {situations.map((one) => (
          <label
            key={one.id}
            className={`consult-say ${folded && one.id !== chosen ? "max-lg:hidden" : ""} ${folded ? "" : "max-lg:!text-quiet"}`}
          >
            <input
              type="radio"
              name="situation"
              value={one.id}
              checked={one.id === chosen}
              onChange={() => setChosen(one.id)}
              onClick={() => {
                setChosen(one.id);
                setFolded(true);
              }}
              className="peer sr-only"
            />
            <span>{one.say}</span>
            <i aria-hidden="true" className={folded ? "" : "max-lg:!scale-0"} />
          </label>
        ))}
        {folded && (
          <button type="button" onClick={() => setFolded(false)} className="link mt-2 min-h-11 lg:hidden">
            {content.change}
          </button>
        )}
      </fieldset>

      <div className={`max-lg:mt-6 ${folded ? "" : "max-lg:hidden"}`}>
        <div className="lg:min-h-[12.5rem]" aria-live="polite">
          <h3 className="type-heading">
            <b>{fit.fit}</b>
          </h3>
          <p className="mt-3">{fit.how}</p>
          <p className="mt-4">
            <b className="block">{content.leaveWith}</b>
            {fit.leave}
          </p>
        </div>

        <div className="mt-8 space-y-5 border-t border-hair pt-6 lg:mt-0">
          <label className="field">
            <b>{form.goal}</b>
            <textarea ref={goal} rows={3} maxLength={700} required aria-invalid={state === "missing"} {...write("goal")} />
            {state === "missing" && <span className="text-gold">{form.missing}</span>}
          </label>
          <label className="field">
            <b>{form.tried}</b>
            <textarea rows={2} maxLength={500} {...write("tried")} />
          </label>
          <label className="field">
            <b>{form.name}</b>
            <input type="text" autoComplete="name" maxLength={80} {...write("name")} />
          </label>
        </div>
        <p className="type-small mt-4 text-quiet">{form.care}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href={telegram} target="_blank" rel="noopener" onClick={send} className="button button-gold h-14 px-8 text-lg">
            {form.telegram}
          </a>
          <a href={email} onClick={send} className="link inline-flex min-h-11 items-center">
            {form.email}
          </a>
          <button type="button" onClick={copy} className="link min-h-11">
            {state === "copied" ? form.copied : form.copy}
          </button>
        </div>
        <p className="mt-5 max-w-[32rem]" role="status">
          {state === "sent" ? form.sent : form.free}
        </p>
      </div>
    </div>
  );
}
