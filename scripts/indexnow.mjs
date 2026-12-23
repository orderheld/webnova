// Reports all sitemap URLs (or the URLs given as arguments) to IndexNow (Bing, Yandex, Seznam, Naver).
// Usage after a release: node scripts/indexnow.mjs   or   node scripts/indexnow.mjs https://webnova.ch/de https://webnova.ch/fr
// The key file lives in /public/<key>.txt, so IndexNow can verify that the URLs belong to webnova.ch.
const KEY = "b08a0d24cbf8d5dc34ce6c4cd93b738e";
const HOST = "webnova.ch";

let urls = process.argv.slice(2);
if (!urls.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
