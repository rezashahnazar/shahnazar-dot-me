import assert from "node:assert/strict";
import test from "node:test";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const get = (path, headers = {}) => fetch(new URL(path, base), { headers, redirect: "manual" });

for (const path of ["/", "/consult"]) {
  const fa = path === "/" ? "/fa" : "/fa/consult";
  test(`${path} respects explicit choices, browser preferences and query parameters`, async () => {
    const preferred = { "accept-language": "fa-IR, en;q=0.8" };
    const redirect = await get(`${path}?from=test`, preferred);
    assert.equal(redirect.status, 307);
    assert.equal(new URL(redirect.headers.get("location"), base).href, new URL(`${fa}?from=test`, base).href);

    for (const [url, lang, previous] of [[path, "en", "fa"], [fa, "fa", "en"]]) {
      const choice = await get(`${url}?lang=${lang}`, { ...preferred, cookie: `lang=${previous}` });
      assert.equal(choice.status, 200);
      assert.ok(choice.headers.getSetCookie().some((value) => value.startsWith(`lang=${lang};`)));
      assert.match(await choice.text(), new RegExp(`<html [^>]*lang="${lang}(-IR)?"`));
    }
    assert.equal((await get(path, { ...preferred, cookie: "lang=en" })).status, 200);
    assert.equal((await get(path, { cookie: "lang=fa" })).status, 307);
  });

  for (const [url, locale, dir, other] of [[path, "en", "ltr", fa], [fa, "fa-IR", "rtl", path]]) {
    test(`${url} returns localized HTML, metadata and Markdown`, async () => {
      const page = await get(url, { accept: "text/html" });
      assert.equal(page.status, 200);
      const html = await page.text();
      assert.match(html, new RegExp(`<html [^>]*lang="${locale}"[^>]*dir="${dir}"`));
      assert.ok(html.includes(`href="${other}?lang=${dir === "ltr" ? "fa" : "en"}"`));
      const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
      assert.equal(new URL(canonical).href, new URL(url, "https://www.shahnazar.me").href);
      assert.match(html, /property="og:image" content="https:\/\/www\.shahnazar\.me\//);
      const graphs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
      assert.ok(graphs.length > 0);
      for (const [, json] of graphs) JSON.parse(json);

      const markdown = await get(url, { accept: "text/markdown", cookie: "lang=fa" });
      assert.equal(markdown.status, 200);
      assert.match(markdown.headers.get("content-type"), /^text\/markdown/);
      assert.match(await markdown.text(), /^# /);
      assert.equal((await get(url, { accept: "application/json" })).status, 406);
    });
  }
}

test("Crawler files and localized missing pages", async () => {
  for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt"]) {
    const response = await get(path);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /https:\/\/www\.shahnazar\.me/);
  }
  for (const path of ["/missing-page-check", "/fa/missing-page-check"]) {
    assert.equal((await get(path)).status, 404);
  }
});
