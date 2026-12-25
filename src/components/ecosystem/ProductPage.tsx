import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import owner from '../../data/owner.json';
import words from '../../data/words.json';
import { Mark, OwnLink } from './Card';
import { fill, type Product } from './roster';

interface Words {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

const SITE = 'https://learnqai-docs.aoneahsan.com';

/** One of our other products; the route and its words come from the plugin in docusaurus.config.ts. */
export default function ProductPage({ page }: { page: { product: Product; words: Words } }): ReactNode {
  const { product, words: text } = page;
  const person = { '@type': 'Person', name: owner.person.name, url: owner.person.url, sameAs: owner.person.sameAs };
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      product.kind === 'developer'
        ? { '@type': 'WebPage', name: text.title, url: `${SITE}/ecosystem/${product.id}/`, about: person }
        : { '@type': 'SoftwareApplication', name: product.name, url: product.url, description: text.intro, creator: person },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: words.list.crumb, item: `${SITE}/ecosystem/` },
          { '@type': 'ListItem', position: 2, name: product.name, item: `${SITE}/ecosystem/${product.id}/` },
        ],
      },
    ],
  };
  return (
    <Layout title={text.title} description={text.intro}>
      <Head>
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
        <p>
          <Link to="/ecosystem/">{words.detail.allProducts}</Link>
        </p>
      </main>
    </Layout>
  );
}
