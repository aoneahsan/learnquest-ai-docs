import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

const ENTRY = /<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g;

/**
 * Docusaurus writes one sitemap per language. `docusaurus one-sitemap`, run after the build, gives the one at the root
 * every page of all ten and names each page's other languages, so search engines need a single file.
 */
export default function oneSitemap({ siteConfig, siteDir, i18n }: LoadContext): Plugin {
  const merge = () => {
    const root = join(siteDir, 'build');
    const home = (code: string) => `${siteConfig.url}/${code === i18n.defaultLocale ? '' : `${code}/`}`;
    const pages = new Map<string, Map<string, string>>();
    for (const code of i18n.locales) {
      const file = join(root, code === i18n.defaultLocale ? '' : code, 'sitemap.xml');
      if (!existsSync(file)) throw new Error(`one-sitemap: ${code} was not built`);
      for (const [, address, rest] of readFileSync(file, 'utf8').matchAll(ENTRY)) {
        const path = address.slice(home(code).length);
        if (!pages.has(path)) pages.set(path, new Map());
        pages.get(path)!.set(code, rest);
      }
    }
    const entries = [...pages].flatMap(([path, languages]) => {
      const link = (name: string, code: string) =>
        `<xhtml:link rel="alternate" hreflang="${name}" href="${home(code)}${path}"/>`;
      const others = [...languages.keys()].map((code) => link(code, code)).join('') + link('x-default', i18n.defaultLocale);
      return [...languages].map(([code, rest]) => `<url><loc>${home(code)}${path}</loc>${rest}${others}</url>`);
    });
    writeFileSync(
      join(root, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`
    );
  };
  return {
    name: 'one-sitemap',
    extendCli: (cli) => {
      cli.command('one-sitemap').description('Puts all ten languages in the root sitemap').action(merge);
    },
  };
}
