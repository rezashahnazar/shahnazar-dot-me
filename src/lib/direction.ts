/** Only override the page direction for standalone English text, never mixed Persian copy. */
export function textDirection(text: string) {
  return /[a-z]/i.test(text) && !/\p{Script=Arabic}/u.test(text) ? { lang: "en", dir: "ltr" as const } : {};
}
