import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import words from '@words/words.json';
import { longDate } from '../where';
import type { GuideEntry } from '../../plugins/guide-lists';

const { feed } = words;
const NEWEST = 20;

export default function FeedPage({ guides }: { guides: GuideEntry[] }): ReactNode {
  const feedFile = useBaseUrl('/feed.xml');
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
          <a className="button button--primary" href={feedFile}>
            {feed.follow}
          </a>
        </p>
        <ol className="lq-newest">
          {newest.map((guide) => (
            <li key={guide.path}>
              <time dateTime={guide.changed!}>{longDate(guide.changed!)}</time>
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
