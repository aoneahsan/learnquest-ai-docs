import { useState, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import words from '@words/words.json';
import type { GuideEntry } from '../../plugins/guide-lists';
import { matches } from './matches';
import useBaseUrl from '@docusaurus/useBaseUrl';

const { sitemap } = words;
const sections = Object.entries(sitemap.sections);
const sectionOf = (path: string, base: string) => {
  const first = path.slice(base.length).split('/')[0];
  return first in sitemap.sections ? first : 'start';
};

/** Pages that are not guides, so the list above them does not know them. */
const MORE = [
  { path: '/', ...sitemap.more.home },
  { path: '/apps/', ...sitemap.more.apps },
  { path: '/ecosystem/', ...sitemap.more.ecosystem },
  { path: '/about-developer/', ...sitemap.more.developer },
  { path: '/feed/', ...sitemap.more.feed },
];

export default function SitemapPage({ guides }: { guides: GuideEntry[] }): ReactNode {
  const [asked, setAsked] = useState('');
  const base = useBaseUrl('/');
  const pages = [
    ...guides.map((guide) => ({ ...guide, section: sectionOf(guide.path, base) })),
    ...MORE.map((page) => ({ ...page, section: 'more' })),
  ].filter((page) => matches(asked, `${page.title} ${page.line}`));
  return (
    <Layout title={sitemap.title} description={sitemap.description}>
      <main className="container lq-page">
        <h1>{sitemap.heading}</h1>
        <p className="lq-lede">{sitemap.lede}</p>
        <label className="lq-find">
          <span>{sitemap.find}</span>
          <input type="search" value={asked} onChange={(event) => setAsked(event.target.value)} />
        </label>
        <p role="status" className="lq-card__kind">
          {pages.length === 0 ? sitemap.none : asked && `${pages.length} ${sitemap.found}`}
        </p>
        {sections.map(([id, name]) => {
          const own = pages.filter((page) => page.section === id);
          if (own.length === 0) return null;
          return (
            <section key={id} aria-labelledby={`s-${id}`}>
              <h2 id={`s-${id}`}>{name}</h2>
              <ul className="lq-grid">
                {own.map((page) => (
                  <li key={page.path} className="lq-card">
                    <h3 className="lq-card__name">
                      <Link to={page.path}>{page.title}</Link>
                    </h3>
                    <p className="lq-card__line">{page.line}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </Layout>
  );
}
