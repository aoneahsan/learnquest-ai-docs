import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { OwnLink } from '../components/ecosystem/Card';
import { PLATFORMS } from '../data/platforms';
import words from '../data/words.json';

const LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'LearnQuest',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Any',
  url: 'https://learnqai.aoneahsan.com',
  softwareHelp: 'https://learnqai-docs.aoneahsan.com',
};

export default function Apps(): ReactNode {
  return (
    <Layout title="Get LearnQuest: every way to open it" description="Every place you can use LearnQuest today: the web app, which also installs on a phone or a computer, and these help docs for parents and teachers.">
      <Head>
        <script type="application/ld+json">{JSON.stringify(LD)}</script>
      </Head>
      <main className="container lq-page">
        <h1>{words.apps.title}</h1>
        <p className="lq-lede">{words.apps.lede}</p>
        <ul className="lq-grid lq-grid--two">
          {PLATFORMS.map((p) => (
            <li key={p.id} className="lq-card">
              <h2 className="lq-card__name">{words.platforms[p.id].name}</h2>
              <p className="lq-card__line">{words.platforms[p.id].about}</p>
              {p.here ? (
                <p className="lq-here">{words.platforms.reading}</p>
              ) : (
                <p className="margin-bottom--none">
                  <OwnLink href={p.href} className="button button--primary">
                    {words.platforms[p.id].action}
                  </OwnLink>
                </p>
              )}
            </li>
          ))}
        </ul>
        <p>
          <Link to="/getting-started/quick-start">Try a first stop</Link>
        </p>
      </main>
    </Layout>
  );
}
