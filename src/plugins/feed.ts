import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { LoadContext, Plugin, Props } from '@docusaurus/types';

const NEWEST = 20;

interface Guide {
  title: string;
  description: string;
  permalink: string;
  lastUpdatedAt?: number;
}

const safe = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Writes feed.xml: the guides changed last, newest first, each dated by its own last commit. */
export default function feed({ siteConfig, siteDir, baseUrl, i18n }: LoadContext): Plugin {
  const { site } = JSON.parse(
    readFileSync(join(siteDir, 'src/words', i18n.currentLocale, 'pages.json'), 'utf8')
  );
  const home = `${siteConfig.url}${baseUrl}`;
  return {
    name: 'guides-feed',
    async postBuild({ outDir, plugins }: Props) {
      const docs = plugins.find((plugin) => plugin.name === 'docusaurus-plugin-content-docs');
      const { loadedVersions } = docs?.content as { loadedVersions: { docs: Guide[] }[] };
      const guides = loadedVersions[0].docs
        .filter((guide) => guide.lastUpdatedAt)
        .sort((a, b) => b.lastUpdatedAt! - a.lastUpdatedAt!)
        .slice(0, NEWEST);
      if (!guides.length) throw new Error('feed.xml: no guide has a date, so there is nothing true to publish');
      const items = guides.map((guide) => {
        const link = `${siteConfig.url}${guide.permalink.replace(/\/?$/, '/')}`;
        return `    <item>
      <title>${safe(guide.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(guide.lastUpdatedAt!).toUTCString()}</pubDate>
      <description>${safe(guide.description)}</description>
    </item>`;
      });
      writeFileSync(
        join(outDir, 'feed.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${safe(site.feedTitle)}</title>
    <link>${home}</link>
    <description>${safe(site.feedDescription)}</description>
    <language>${i18n.currentLocale}</language>
    <lastBuildDate>${new Date(guides[0].lastUpdatedAt!).toUTCString()}</lastBuildDate>
    <atom:link href="${home}feed.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`
      );
    },
  };
}
