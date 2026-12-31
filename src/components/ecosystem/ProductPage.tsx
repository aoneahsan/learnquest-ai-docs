import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import owner from '../../data/owner.json';
import words from '@words/words.json';
import { useWhere } from '../where';
import { Mark, OwnLink } from './Card';
import { fill, neighborsOf, type Product } from './roster';

interface Words {
  title: string;
  intro: string;
  /** The search description, where the intro is too long or too short to be one. */
  description?: string;
  sections: { heading: string; body: string }[];
}

/** The longest title that still leaves room for “ | LearnQuest” in a search result. */
const TITLE_ROOM = 47;

/** One of our other products; the route and its words come from the plugin in docusaurus.config.ts. */
export default function ProductPage({ page }: { page: { product: Product; words: Words } }): ReactNode {
  const { product, words: text } = page;
  const { full } = useWhere();
  const person = { '@type': 'Person', name: owner.person.name, url: owner.person.url, sameAs: owner.person.sameAs };
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      product.kind === 'developer'
        ? { '@type': 'WebPage', name: text.title, url: full(`/ecosystem/${product.id}/`), about: person }
        : { '@type': 'SoftwareApplication', name: product.name, url: product.url, description: text.intro, creator: person },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: words.list.crumb, item: full('/ecosystem/') },
          { '@type': 'ListItem', position: 2, name: product.name, item: full(`/ecosystem/${product.id}/`) },
        ],
      },
    ],
  };
  return (
    <Layout title={text.title} description={text.description ?? text.intro}>
      <Head>
        {text.title.length > TITLE_ROOM ? <title>{text.title}</title> : null}
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Head>
      <main className="container lq-page lq-page--words">
        <p className="lq-crumb">
          <Link to="/ecosystem/">{words.list.crumb}</Link> / {product.name}
        </p>
        <h1>{text.title}</h1>
        <p className="lq-lede">{text.intro}</p>
        <p className="lq-row">
          <Mark product={product} size={48} />
          <OwnLink href={product.url} className="button button--primary button--lg">
            {fill(words.ecosystem.visit, { name: product.visitName ?? product.name })}
          </OwnLink>
        </p>
        {text.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <h2>{words.detail.others}</h2>
        <p className="lq-row">
          {neighborsOf(product).map((other) => (
            <Link key={other.id} to={`/ecosystem/${other.id}/`}>
              {other.name}
            </Link>
          ))}
        </p>
        <p>
          <Link to="/ecosystem/">{words.detail.allProducts}</Link>
        </p>
      </main>
    </Layout>
  );
}
