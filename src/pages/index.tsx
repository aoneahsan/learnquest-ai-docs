import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import { fill } from '../components/ecosystem/roster';
import { longDate } from '../components/where';
import facts from '../../seo/project.seo.json';
import pages from '@words/pages.json';
import styles from './index.module.css';

const APP_URL = facts.sites.product.origin;

const w = pages.home;
const START = [
  { to: '/getting-started/quick-start/', ...w.start['quick-start'] },
  { to: '/features/teachers/', ...w.start.teachers },
  { to: '/features/learning-tools/', ...w.start['learning-tools'] },
];

const GUIDES = [
  { to: '/features/learning-paths/', ...w.guides['learning-paths'] },
  { to: '/features/parents/', ...w.guides.parents },
  { to: '/guides/track-progress/', ...w.guides['track-progress'] },
  { to: '/guides/make-an-activity/', ...w.guides['make-an-activity'] },
  { to: '/features/offline-and-themes/', ...w.guides['offline-and-themes'] },
  { to: '/privacy-and-safety/', ...w.guides['privacy-and-safety'] },
];

/** The line with two links in it: <0>…</0> and <1>…</1>. */
const [BEFORE, WELCOME, BETWEEN, PRICES, AFTER] = w.newHere.split(/<\/?\d>/);

function HomepageHeader(): ReactNode {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{w.heading}</h1>
        <p className={styles.heroTagline}>{w.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/getting-started/quick-start/">
            {w.tryAFirstStop}
          </Link>
          <a className="button button--secondary button--lg" href={`${APP_URL}/sign-in`} target="_blank" rel="noopener">
            {w.openLearnQuest}
          </a>
        </div>
      </div>
    </header>
  );
}

function StartHere(): ReactNode {
  return (
    <section className={clsx('container', styles.block)}>
      <h2 id="start-here">{w.startHere}</h2>
      <ul className={styles.start}>
        {START.map((s) => (
          <li key={s.to}>
            <Link to={s.to}>{s.who}</Link>
            <span>{s.what}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Guides(): ReactNode {
  return (
    <section className={styles.featuresWrap} data-far="">
      <div className="container">
        <h2 id="guides">{w.guidesTitle}</h2>
        <div className={styles.guides}>
          {GUIDES.map((g) => (
            <div key={g.to} className={styles.featureCard}>
              <h3 id={g.to.split('/').at(-2)} className={styles.featureTitle}>
                <Link to={g.to}>{g.title}</Link>
              </h3>
              <p className={styles.featureBody}>{g.body}</p>
            </div>
          ))}
        </div>
        <p>
          {BEFORE}
          <Link to="/intro/">{WELCOME}</Link>
          {BETWEEN}
          <a href={`${APP_URL}${facts.pages.pricing}`} target="_blank" rel="noopener">
            {PRICES}
          </a>
          {AFTER}
        </p>
      </div>
    </section>
  );
}

function Questions(): ReactNode {
  return (
    <section className={clsx('container', styles.block)} data-far="">
      <h2 id="questions">{w.questionsTitle}</h2>
      {w.questions.map(({ q, a }, i) => (
        <div key={q}>
          <h3 id={`question-${i + 1}`}>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
      <p>
        <Link to="/faq/">{w.moreAnswers}</Link>
      </p>
      <p className={styles.dated}>{fill(w.lastUpdated, { date: longDate(facts.lastReviewed) })}</p>
    </section>
  );
}

function AuthorStrip(): ReactNode {
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          {w.developed} ·{' '}
          <Link to="/about-developer/">{w.aboutTheDeveloper}</Link> ·{' '}
          <Link href="https://linkedin.com/in/aoneahsan">LinkedIn</Link> ·{' '}
          <Link href="https://github.com/aoneahsan">GitHub</Link> ·{' '}
          <Link href="https://www.npmjs.com/~aoneahsan">npm</Link>
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={w.title}
      description={w.description}
    >
      <HomepageHeader />
      <main>
        <StartHere />
        <Guides />
        <Questions />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
