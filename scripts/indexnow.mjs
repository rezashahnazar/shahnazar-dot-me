// Tells Bing and the other IndexNow engines that the pages have changed.
// Run it once a change is live: pnpm indexnow
const host = "www.shahnazar.me";
// Public by design: the file of the same name in /public proves the site is ours.
const key = "261e085e304b3559e359c65ebe39889f";

const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map((match) => match[1]);

const answer = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(answer.status, answer.statusText, urlList);
if (!answer.ok) process.exit(1);
