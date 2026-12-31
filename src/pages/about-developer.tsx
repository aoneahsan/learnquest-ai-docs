import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { OwnLink } from '../components/ecosystem/Card';
import owner from '../data/owner.json';
import trail from '../data/trail.json';
import pages from '@words/pages.json';
import words from '@words/words.json';
import { longDate, useWhere } from '../components/where';

const w = words.about;
const LINKS = ['https://aoneahsan.com/projects', 'https://zaions.com', 'https://github.com/aoneahsan', 'https://www.linkedin.com/in/aoneahsan'];

const LD = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: w.crumb,
  mainEntity: { '@type': 'Person', ...owner.person, projectsUrl: undefined, worksFor: { '@type': 'Organization', name: owner.organization.name, url: owner.organization.url } },
};

/** The line with four links in it: <0>…</0> to <3>…</3>. */
const linked = (line: string): ReactNode[] =>
  line.split(/(<\d>.*?<\/\d>)/).map((part) => {
    const m = /^<(\d)>(.*?)<\/\d>$/.exec(part);
    const href = m && LINKS[Number(m[1])];
    return m && href ? (
      <OwnLink key={href} href={href}>
        {m[2]}
      </OwnLink>
    ) : (
      part
    );
  });

export default function AboutDeveloper(): ReactNode {
  const { full } = useWhere();
  return (
    <Layout title={pages.about.title} description={pages.about.description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify({ ...LD, url: full('/about-developer/') })}</script>
      </Head>
      <main className="container lq-page lq-page--words">
        <h1>{w.title}</h1>
        <p className="lq-lede">{w.lede}</p>
        <p className="lq-row">
          <OwnLink href="https://aoneahsan.com" className="button button--primary button--lg">
            {w.visitPortfolio}
          </OwnLink>
          <OwnLink href="https://zaions.com">{w.seeZaions}</OwnLink>
        </p>
        <h2>{w.whatHeWants}</h2>
        <p>{w.aScreenWithNoGoal}</p>
        <p>{w.aQuestEnds}</p>
        <h2>{w.howItIsMade}</h2>
        <ul>
          <li>{w.oneSetOfCode}</li>
          <li>{w.recordsLocked}</li>
          <li>{w.noMessages}</li>
          <li>{w.noThirdPartyAds}</li>
        </ul>
        <h2>{w.theTrailSoFar}</h2>
        <ol className="lq-trail">
          {trail.map((stop) => {
            const text = w.trail[stop.key as keyof typeof w.trail];
            return (
              <li key={stop.date}>
                <time dateTime={stop.date}>{longDate(stop.date)}</time>
                <h3>{text.title}</h3>
                <p>{text.body}</p>
              </li>
            );
          })}
        </ol>
        <h2>{w.moreFrom}</h2>
        <p>{linked(w.sistersAndBrothers)}</p>
        <p className="lq-row">
          <Link className="button button--primary" to="/ecosystem/">
            {w.seeTheProducts}
          </Link>
          <OwnLink href="https://learnqai.aoneahsan.com/contact">{w.writeToTheTeam}</OwnLink>
        </p>
      </main>
    </Layout>
  );
}
