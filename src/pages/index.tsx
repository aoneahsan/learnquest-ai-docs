import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import facts from '../../seo/project.seo.json';
import styles from './index.module.css';

const APP_URL = facts.sites.product.origin;

const MONTHS = 'January February March April May June July August September October November December'.split(' ');

/** “December 25, 2026” from `2026-12-25`. The browser's own date formatter costs a phone more than the rest of the page. */
function longDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

const START = [
  { to: '/getting-started/quick-start/', who: 'I’m a parent', what: 'Try one stop beside your child. It takes about two minutes.' },
  { to: '/features/teachers/', who: 'I’m a teacher', what: 'Make a class, share one code and assign the first quest.' },
  { to: '/features/learning-tools/', who: 'I’m just looking', what: 'Open a free tool. No account, nothing to install.' },
];

const GUIDES = [
  { to: '/features/learning-paths/', title: 'Quests and lands', body: 'How a quest is put together, and how to pick one for your child’s age.' },
  { to: '/features/parents/', title: 'Setting the limits', body: 'Open lands, daily minutes, quiet hours and who can be a friend.' },
  { to: '/guides/track-progress/', title: 'Reading the journal', body: 'Which stops were finished and what your child answered.' },
  { to: '/guides/make-an-activity/', title: 'Making an activity', body: 'Write your own questions and put a picture beside one.' },
  { to: '/features/offline-and-themes/', title: 'Packs for a journey', body: 'What works without a connection, and how to change the look.' },
  { to: '/privacy-and-safety/', title: 'Keeping children safe', body: 'No open chat, no email for a child, and what we keep.' },
];

const QUESTIONS = [
  { q: 'Is LearnQuest free?', a: 'Yes, to start. The Free plan covers daily quests for up to two children, and the free tools need no account at all.' },
  { q: 'What ages is it for?', a: 'Children from 1 to 15. Every quest shows the ages it was written for, so you can choose by age or by land.' },
  { q: 'Does my child need an email address?', a: 'No. You sign in with Google as the grown-up, then add a child by first name and picture. In a class, students join with a code.' },
  { q: 'Can children talk to strangers?', a: 'No. There is no chat. Friends send ready-made cheers, and the grown-ups on both sides approve a friendship first.' },
  { q: 'Which plan fits a school class?', a: 'Try one class of up to 30 students on Free. Classroom raises that to ten classes and 300 students, with reports and co-teachers.' },
];

function HomepageHeader(): ReactNode {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>LearnQuest Guides</h1>
        <p className={styles.heroTagline}>{facts.definition}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/getting-started/quick-start/">
            Try a first stop
          </Link>
          <a className="button button--secondary button--lg" href={`${APP_URL}/sign-in`} target="_blank" rel="noopener">
            Open LearnQuest
          </a>
        </div>
      </div>
    </header>
  );
}

function StartHere(): ReactNode {
  return (
    <section className={clsx('container', styles.block)}>
      <h2 id="start-here">Start here</h2>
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
        <h2 id="guides">Guides for the grown-ups</h2>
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
          New here? <Link to="/intro/">Read the welcome page</Link>, or see{' '}
          <a href={`${APP_URL}${facts.pages.pricing}`} target="_blank" rel="noopener">
            what each plan costs
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function Questions(): ReactNode {
  return (
    <section className={clsx('container', styles.block)} data-far="">
      <h2 id="questions">Questions people ask first</h2>
      {QUESTIONS.map(({ q, a }, i) => (
        <div key={q}>
          <h3 id={`question-${i + 1}`}>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
      <p>
        <Link to="/faq/">More answers</Link>
      </p>
      <p className={styles.dated}>Last updated {longDate(facts.lastReviewed)}</p>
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
  return (
    <Layout
      title="Guides for parents and teachers"
      description="Guides to LearnQuest for parents and teachers: start with a first stop, set limits, make a class, read the journal, and find answers to common questions."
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
