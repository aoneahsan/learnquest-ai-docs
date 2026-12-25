import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { useHistory, useLocation } from '@docusaurus/router';
import { Actions, Card, Mark } from '../../components/ecosystem/Card';
import { kindOf, PRODUCTS } from '../../components/ecosystem/roster';
import owner from '../../data/owner.json';
import words from '../../data/words.json';

const w = words.list;
const VIEWS = ['grid', 'list', 'table'] as const;

const LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: w.crumb,
  itemListElement: PRODUCTS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item:
      p.kind === 'developer'
        ? { '@type': 'WebPage', name: p.name, url: p.url, about: { '@type': 'Person', name: owner.person.name } }
        : { '@type': 'SoftwareApplication', name: p.name, url: p.url, description: p.card, creator: { '@type': 'Person', name: owner.person.name, url: owner.person.url } },
  })),
};

export default function Ecosystem(): ReactNode {
  const { search } = useLocation();
  const history = useHistory();
  const view = VIEWS.find((v) => v === new URLSearchParams(search).get('view')) ?? 'grid';
  return (
    <Layout title={w.crumb} description="The other apps, extensions and developer tools from the team behind LearnQuest, with a note on when a parent or teacher might want each one.">
      <Head>
        <script type="application/ld+json">{JSON.stringify(LD)}</script>
      </Head>
      <main className="container lq-page">
        <h1>{w.title}</h1>
        <p className="lq-lede">{w.lede}</p>
        <div className="lq-views" role="group" aria-label={w.howToShow}>
          {VIEWS.map((v) => (
            <button key={v} type="button" aria-pressed={v === view} onClick={() => history.replace(v === 'grid' ? '/ecosystem/' : `/ecosystem/?view=${v}`)}>
              {w.view[v]}
            </button>
          ))}
        </div>
        {view === 'grid' && (
          <ul className="lq-grid">
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <Card product={p} as="h2" />
              </li>
            ))}
          </ul>
        )}
        {view === 'list' && (
          <ul className="lq-list">
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <Mark product={p} />
                <div>
                  <h2>{p.name}</h2>
                  <p>{p.card}</p>
                </div>
                <Actions product={p} />
              </li>
            ))}
          </ul>
        )}
        {view === 'table' && (
          <div className="lq-table" tabIndex={0} role="region" aria-label={w.crumb}>
            <table>
              <thead>
                <tr>
                  {(['product', 'what', 'when', 'go'] as const).map((c) => (
                    <th scope="col" key={c}>
                      {w.column[c]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.name}</th>
                    <td>{kindOf(p)}</td>
                    <td>{p.card}</td>
                    <td>
                      <Actions product={p} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p>
          <Link to="/about-developer/">{words.about.crumb}</Link>
        </p>
      </main>
    </Layout>
  );
}
