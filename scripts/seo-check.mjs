#!/usr/bin/env node
/**
 * Crawls a site's sitemap and fails on the SEO mistakes found on the Hack TUES sites.
 * No dependencies. Run it against a preview URL in CI, or against production.
 *
 *   node scripts/seo-check.mjs https://hack-tues.com
 *   node scripts/seo-check.mjs http://localhost:3000 --expect-host hack-tues.com
 *
 * --expect-host is for preview and local runs, where canonicals correctly point at
 * the production domain rather than at the host being crawled.
 */
const args = process.argv.slice(2);
const base = (args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--expect-host") ?? "").replace(/\/$/, "");
if (!base) {
  console.error("Usage: seo-check.mjs <base-url> [--expect-host host]");
  process.exit(2);
}
const flag = args.indexOf("--expect-host");
const expectHost = flag >= 0 ? args[flag + 1] : new URL(base).host;

const problems = [];
const warnings = [];
const fail = (url, message) => problems.push(`${url}\n    ${message}`);
const warn = (url, message) => warnings.push(`${url}\n    ${message}`);

const get = (url) => fetch(url, { redirect: "manual", headers: { "user-agent": "seo-check" } });
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

function metaContent(html, key, value) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    if (attr(tag, key)?.toLowerCase() === value) return attr(tag, "content");
  }
  return undefined;
}

function linkHref(html, rel) {
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    if (attr(tag, "rel")?.toLowerCase() === rel) return attr(tag, "href");
  }
  return undefined;
}

// robots.txt
const robotsResponse = await get(`${base}/robots.txt`);
const robots = robotsResponse.ok ? await robotsResponse.text() : "";
if (!robotsResponse.ok) fail(`${base}/robots.txt`, `status ${robotsResponse.status}`);
const sitemapLine = robots.match(/^sitemap:\s*(\S+)/im)?.[1];
if (robotsResponse.ok && !sitemapLine) fail(`${base}/robots.txt`, "no Sitemap line");
if (sitemapLine && new URL(sitemapLine).host !== expectHost) {
  fail(`${base}/robots.txt`, `Sitemap points at ${new URL(sitemapLine).host}, expected ${expectHost}`);
}

// sitemap.xml: fetched from the crawled host, so previews test their own build.
const sitemapResponse = await get(`${base}/sitemap.xml`);
const sitemap = sitemapResponse.ok ? await sitemapResponse.text() : "";
if (!sitemapResponse.ok) fail(`${base}/sitemap.xml`, `status ${sitemapResponse.status}`);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (sitemapResponse.ok && urls.length === 0) fail(`${base}/sitemap.xml`, "no URLs");

const titles = new Map();
const descriptions = new Map();

for (const listed of urls) {
  const listedUrl = new URL(listed);
  if (listedUrl.host !== expectHost) {
    fail(listed, `sitemap URL is on ${listedUrl.host}, expected ${expectHost}`);
    continue;
  }
  const local = `${base}${listedUrl.pathname}`;
  const response = await get(local);
  if (response.status !== 200) {
    fail(listed, `listed in the sitemap but returns ${response.status}`);
    continue;
  }

  const html = await response.text();
  const body = html.split(/<body/i)[1] ?? "";
  const visible = body.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi, "");

  const robotsMeta = metaContent(html, "name", "robots") ?? "";
  const header = response.headers.get("x-robots-tag") ?? "";
  if (/noindex/i.test(robotsMeta + header)) fail(listed, "in the sitemap but marked noindex");

  if (!/<html\b[^>]*\blang="[^"]+"/i.test(html)) fail(listed, "<html> has no lang");

  const title = text(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  if (!title) fail(listed, "no <title>");
  else titles.set(title, [...(titles.get(title) ?? []), listed]);

  const description = metaContent(html, "name", "description");
  if (!description) fail(listed, "no meta description");
  else descriptions.set(description, [...(descriptions.get(description) ?? []), listed]);

  const canonical = linkHref(html, "canonical");
  const normalized = (u) => u.replace(/\/$/, "");
  if (!canonical) fail(listed, "no canonical");
  else if (normalized(canonical) !== normalized(listed)) {
    fail(listed, `canonical points at ${canonical}`);
  }

  if (!metaContent(html, "property", "og:image")) fail(listed, "no og:image");
  if (!metaContent(html, "property", "og:title")) fail(listed, "no og:title");

  const h1s = [...visible.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => text(m[1]));
  if (h1s.length !== 1) fail(listed, `${h1s.length} <h1> elements: ${JSON.stringify(h1s)}`);

  const images = [...visible.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = images.filter((tag) => attr(tag, "alt") === undefined).length;
  if (noAlt > 0) fail(listed, `${noAlt} images have no alt attribute`);

  const kb = Math.round(Buffer.byteLength(html) / 1024);
  if (kb > 1024) warn(listed, `${kb} KB of HTML. Google's crawlers may stop reading at 2 MB.`);
}

for (const [title, pages] of titles) {
  if (pages.length > 1) fail(pages.join(", "), `share the title "${title}"`);
}
for (const [description, pages] of descriptions) {
  if (pages.length > 1) fail(pages.join(", "), `share the description "${description.slice(0, 70)}"`);
}

console.log(`Checked ${urls.length} URLs from ${base}/sitemap.xml\n`);
if (warnings.length) console.log(`Warnings (${warnings.length}):\n  ${warnings.join("\n  ")}\n`);
if (problems.length) {
  console.log(`Problems (${problems.length}):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("No problems found.");
