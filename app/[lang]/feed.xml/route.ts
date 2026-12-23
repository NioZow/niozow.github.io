import { getDictionary, isLocale, localeTags, locales } from "@/i18n/config";
import { getEntries } from "@/lib/entries";
import { parseDate } from "@/lib/format";
import { absoluteUrl, localePath, site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/feed.xml">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const t = getDictionary(lang);
  const posts = await getEntries(lang);
  const home = absoluteUrl(localePath(lang));

  const items = posts
    .map((post) => {
      const url = post.external ? post.url : absoluteUrl(localePath(lang, `blog/${post.slug}`));
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.description)}</description>
      <pubDate>${parseDate(post.date).toUTCString()}</pubDate>
${(post.tags ?? []).map((tag) => `      <category>${escape(tag)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${site.name} — ${t.blog.title}`)}</title>
    <link>${home}</link>
    <description>${escape(t.blog.description)}</description>
    <language>${localeTags[lang]}</language>
    <atom:link href="${absoluteUrl(`/${lang}/feed.xml`)}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${parseDate((!posts[0].external && posts[0].updated) || posts[0].date).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
