import type { AllContent, LoadContext, Plugin } from '@docusaurus/types';

export interface GuideEntry {
  title: string;
  line: string;
  path: string;
  changed: string | null;
}

interface Guide {
  title: string;
  description: string;
  permalink: string;
  unlisted?: boolean;
  lastUpdatedAt?: number;
}

/** The readable /sitemap and /feed pages, both drawn from the guides themselves, so neither can fall behind. */
export default function guideLists({ baseUrl }: LoadContext): Plugin {
  return {
    name: 'guide-lists',
    async allContentLoaded({ allContent, actions }: { allContent: AllContent; actions: Parameters<NonNullable<Plugin['allContentLoaded']>>[0]['actions'] }) {
      const { loadedVersions } = allContent['docusaurus-plugin-content-docs'].default as {
        loadedVersions: { docs: Guide[] }[];
      };
      const guides: GuideEntry[] = loadedVersions[0].docs
        .filter((guide) => !guide.unlisted)
        .map((guide) => ({
          title: guide.title,
          line: guide.description,
          path: guide.permalink,
          changed: guide.lastUpdatedAt ? new Date(guide.lastUpdatedAt).toISOString().slice(0, 10) : null,
        }))
        .sort((a, b) => Number(b.path === `${baseUrl}intro/`) - Number(a.path === `${baseUrl}intro/`));
      // Both pages are as new as the newest guide they list.
      const lastUpdatedAt = Math.max(...guides.map((guide) => (guide.changed ? Date.parse(guide.changed) : 0)));
      await actions.createData('guides.json', JSON.stringify(guides));
      for (const [path, component] of [
        [`${baseUrl}sitemap/`, 'SitemapPage'],
        [`${baseUrl}feed/`, 'FeedPage'],
      ]) {
        actions.addRoute({
          path,
          component: `@site/src/components/guides/${component}.tsx`,
          modules: { guides: '@generated/guide-lists/default/guides.json' },
          exact: true,
          metadata: { lastUpdatedAt },
        });
      }
    },
  };
}
