import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import pages from '@words/pages.json';
import { fill } from './ecosystem/roster';

/** The page's address without its language, and the full address of a page in the language being read. */
export function useWhere(): { path: string; full: (path: string) => string } {
  const { pathname } = useLocation();
  const { siteConfig } = useDocusaurusContext();
  return {
    path: `/${pathname.slice(siteConfig.baseUrl.length)}`,
    full: (path) => `${siteConfig.url}${siteConfig.baseUrl}${path.replace(/^\//, '')}`,
  };
}

/** “December 25, 2026” from `2026-12-25`. The browser's own date formatter costs a phone more than the rest of a page. */
export function longDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return fill(pages.site.date, { year, month: pages.site.months[month - 1], day });
}
