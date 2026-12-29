import { useEffect, useRef } from "react";
import type { ConsultContent, Situation, Told } from "@/content/consult";

/** WebMCP, the proposed way for a page to hand a tool to the assistant in the browser. */
interface ModelContext {
  registerTool(
    tool: {
      name: string;
      description: string;
      inputSchema: object;
      execute(input: Partial<Told> & { reason?: Situation }): Promise<string>;
    },
    options: { signal: AbortSignal },
  ): void | Promise<unknown>;
}

/**
 * Lets the visitor's assistant fill in the slip. It only writes: the visitor reads the slip
 * and sends it. Browsers without WebMCP never notice.
 */
export function useSlipTool({ situations }: ConsultContent, fill: (reason: Situation | undefined, told: Told) => void) {
  const latest = useRef(fill);
  useEffect(() => {
    latest.current = fill;
  });

  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!context?.registerTool) return;
    const leaving = new AbortController();
    const text = (description: string) => ({ type: "string", description });
    async function register() {
      await context?.registerTool(
        {
          name: "fill_visit_slip",
          description:
            "Fill in the request for an AI consulting visit with Reza Shahnazar, MD. This does not send anything: the visitor checks the slip on the screen and sends it by Telegram or email.",
          inputSchema: {
            type: "object",
            properties: {
              reason: {
                type: "string",
                enum: situations.map((one) => one.id),
                description: situations.map((one) => `${one.id}: ${one.say} (${one.fit})`).join("; "),
              },
              goal: text("What the visitor wants to do or solve, in their own words and language."),
              tried: text("What they have tried so far."),
              when: text("When it suits them, with their time zone."),
              name: text("The visitor's name."),
            },
            required: ["reason", "goal"],
          },
          execute: async ({ reason, name = "", goal = "", tried = "", when = "" }) => {
            if ([name, goal, tried, when].some((field) => typeof field !== "string")) return "Use text for each field.";
            if (name.length > 80 || goal.length > 700 || tried.length > 500 || when.length > 160) {
              return "Shorten the answers to fit the slip.";
            }
            if (!goal.trim()) return "Not filled in: ask the visitor what they want to do or solve.";
            const known = situations.find((one) => one.id === reason);
            if (!known) return "Choose a reason from the list.";
            latest.current(known.id, { name, goal, tried, when });
            return "The slip is filled in and on the screen, not sent. Ask the visitor to read it and send it by Telegram or email.";
          },
        },
        { signal: leaving.signal },
      );
    }
    // Experimental implementations may return void, reject or throw synchronously.
    void register().catch(() => {});
    return () => leaving.abort();
  }, [situations]);
}
