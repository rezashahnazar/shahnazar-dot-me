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

for (const path of ["/", "/fa"]) {
  test(`${path} pairs covers with books and keeps English citations left-to-right`, async () => {
    const html = await (await get(path)).text();
    const graph = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
      .flatMap(([, json]) => JSON.parse(json)["@graph"]);
    const books = graph.filter((item) => item["@type"] === "Book");
    const papers = graph.filter((item) => item["@type"] === "ScholarlyArticle");
    assert.equal(books.length, 5);
    assert.equal(new Set(books.map((book) => book.image)).size, books.length);
    for (const book of books) {
      assert.ok(html.includes(`href="${book.sameAs}"`));
      assert.ok(html.includes(encodeURIComponent(new URL(book.image).pathname)));
    }
    assert.equal(papers.length, 4);
    const citations = html.match(/<section id="papers".*?<\/section>/s)?.[0] ?? "";
    const english = [...citations.matchAll(/<div lang="en" dir="ltr"[^>]*>(.*?)<\/div>/gs)];
    for (const paper of papers) {
      assert.ok(paper.genre);
      assert.ok(english.some(([, entry]) => entry.includes(paper.headline) && entry.includes(paper.isPartOf.name)));
    }
    if (path === "/fa") {
      assert.doesNotMatch(html, /برای سؤال دربارهٔ سلامت خودتان/);
      assert.doesNotMatch(await (await get("/fa.md")).text(), /برای سؤال دربارهٔ سلامت خودتان/);
    }
  });
}

for (const path of ["/", "/fa"]) {
  test(`${path} exposes the SyncopeAI case study separately from clinic access`, async () => {
    const html = await (await get(path)).text();
    const graph = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
      .flatMap(([, json]) => JSON.parse(json)["@graph"]);
    const app = graph.find((item) => item["@type"] === "WebApplication" && item.name === "SyncopeAI");
    const anchor = new URL(`${path}#syncopeai`, "https://www.shahnazar.me").href;
    assert.equal(app.subjectOf.url, anchor);
    assert.equal(app.url, "https://syncopeai.shahnazar.me/");
    assert.match(html, /href="#syncopeai"/);
    const project = html.match(/<section id="syncopeai".*?<\/section>/s)?.[0] ?? "";
    assert.ok(project.includes(`href="${app.url}"`));
    assert.equal(app.featureList.length, 5);
    assert.equal([...project.matchAll(/<summary>/g)].length, app.featureList.length);
    const markdown = await (await get(path, { accept: "text/markdown" })).text();
    assert.ok(markdown.includes(anchor) && markdown.includes(app.url));
    for (const title of app.featureList) assert.ok(project.includes(title) && markdown.includes(title));
  });
}
