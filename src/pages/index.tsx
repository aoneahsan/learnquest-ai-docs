import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import styles from './index.module.css';

const APP_URL = 'https://learnqai.aoneahsan.com';

type Feature = {
  title: string;
  body: string;
};

const FEATURES: Feature[] = [
  {
    title: 'One stop at a time',
    body: 'A child explores a subject land through short math, reading and other learning stops. The first stop is enough for a first visit.',
  },
  {
    title: 'Free learning tools',
    body: 'Open a small tool for homework or curiosity. The tools need no account, and a child can return to a quest afterward.',
  },
  {
    title: 'A journal of finished work',
    body: 'Each completed stop lights a lantern. A guide can open the journal and see the questions a child answered.',
  },
  {
    title: 'Quests through lands',
    body: 'A quest is a short path through one subject land. Children can stop partway through and return without pressure.',
  },
  {
    title: 'Guides hold the compass',
    body: 'Parents choose open lands, daily limits and friends. Teachers create a class with one code, assign stops and read reports.',
  },
  {
    title: 'Start free, grow carefully',
    body: 'Free covers daily quests for one or two children. Family adds more explorers and saved packs; Classroom adds class tools.',
  },
];

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <a className="button button--primary button--lg" href={`${APP_URL}/home`} target="_blank" rel="noopener">
            Open LearnQuest
          </a>
          <Link className="button button--secondary button--lg" to="/getting-started/quick-start">
            Try a first stop
          </Link>
          <Link className="button button--outline button--primary button--lg" to="/intro">
            Read the docs
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap}>
      <div className="container">
        <div className="row">
          {FEATURES.map((f) => (
            <div key={f.title} className="col col--4" style={{ marginBottom: '1.5rem' }}>
              <div className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureBody}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuthorStrip(): ReactNode {
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          Developed with love by the Zaions team ·{' '}
          <Link to="/about-developer/">About the developer</Link> ·{' '}
          <Link href="https://linkedin.com/in/aoneahsan">LinkedIn</Link> ·{' '}
          <Link href="https://github.com/aoneahsan">GitHub</Link> ·{' '}
          <Link href="https://www.npmjs.com/~aoneahsan">npm</Link>
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} — LearnQuest help`}
      description="Guides to LearnQuest quests, free tools, family controls, classrooms and the child's journal."
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
