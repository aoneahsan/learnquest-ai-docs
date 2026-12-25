import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import words from '../../data/words.json';
import { fill, kindOf, type Product } from './roster';

const w = words.ecosystem;

/** A way out to one of our own sites: followed, in a new tab. */
export function OwnLink({ href, className, children }: { href: string; className?: string; children: ReactNode }): ReactNode {
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
      <span className="lq-sr"> {w.newTab}</span>
    </a>
  );
}

export function Actions({ product }: { product: Product }): ReactNode {
  return (
    <div className="lq-card__go">
      <OwnLink href={product.url}>{fill(w.visit, { name: product.visitName ?? product.name })}</OwnLink>
      <Link to={`/ecosystem/${product.id}/`}>
        {w.details}
        <span className="lq-sr"> {fill(w.aboutName, { name: product.name })}</span>
      </Link>
    </div>
  );
}

export const Mark = ({ product, size = 40 }: { product: Product; size?: number }): ReactNode => (
  <span className="lq-mark">
    <img src={`/ecosystem/${product.id}.svg`} alt="" width={size} height={size} loading="lazy" />
  </span>
);

export function Card({ product, as: Heading = 'h3' }: { product: Product; as?: 'h2' | 'h3' }): ReactNode {
  return (
    <div className="lq-card">
      <div className="lq-card__top">
        <div>
          <Heading className="lq-card__name">{product.name}</Heading>
          <p className="lq-card__kind">{kindOf(product)}</p>
        </div>
        <Mark product={product} />
      </div>
      <p className="lq-card__line">{product.card}</p>
      <Actions product={product} />
    </div>
  );
}
