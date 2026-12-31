import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import words from '../../data/words.json';
import type { GuideEntry } from '../../plugins/guide-lists';

const { feed } = words;
const NEWEST = 20;

export default function FeedPage({ guides }: { guides: GuideEntry[] }): ReactNode {
  const { currentLocale } = useDocusaurusContext().i18n;
  const day = new Intl.DateTimeFormat(currentLocale, { dateStyle: 'long', timeZone: 'UTC' });
  const newest = guides
    .filter((guide) => guide.changed)
    .sort((a, b) => b.changed!.localeCompare(a.changed!))
    .slice(0, NEWEST);
  return (
    <Layout title={feed.title} description={feed.description}>
      <main className="container lq-page lq-page--words">
        <h1>{feed.heading}</h1>
        <p className="lq-lede">{feed.lede}</p>
        <p>
          <a className="button button--primary" href="/feed.xml">
            {feed.follow}
          </a>
        </p>
        <ol className="lq-newest">
          {newest.map((guide) => (
            <li key={guide.path}>
              <time dateTime={guide.changed!}>{day.format(new Date(guide.changed!))}</time>
              <h2>
                <Link to={guide.path}>{guide.title}</Link>
              </h2>
              <p>{guide.line}</p>
            </li>
          ))}
        </ol>
      </main>
    </Layout>
  );
}
