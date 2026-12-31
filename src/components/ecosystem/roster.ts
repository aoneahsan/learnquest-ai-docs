import roster from '../../data/ecosystem.json';
import cards from '@words/cards.json';
import words from '@words/words.json';

export interface Product {
  id: string;
  name: string;
  url: string;
  category: string;
  kind?: string;
  visitName?: string;
  mainOrder?: number;
  card: string;
}

/** LearnQuest never lists itself, even if a later roster carries it. */
export const PRODUCTS: readonly Product[] = roster.products
  .filter((p) => p.id !== 'learnquest')
  .map((p) => ({ ...p, card: cards[p.id as keyof typeof cards] }));
export const MAIN_PRODUCTS = PRODUCTS.filter((p) => p.mainOrder);

const NEIGHBORS = 4;
/** The next few products after this one, round the list, so each page is linked from others. */
export const neighborsOf = (product: Product): Product[] => {
  const at = PRODUCTS.findIndex((p) => p.id === product.id);
  return [...PRODUCTS.slice(at + 1), ...PRODUCTS.slice(0, at)].slice(0, NEIGHBORS);
};

const KIND: Record<string, keyof typeof words.ecosystem.kind> = {
  'web-app': 'web',
  'mobile-app': 'android',
  package: 'developers',
  'saas-package': 'developers',
  'browser-extension': 'extension',
  'desktop-app-cli': 'computer',
  'wordpress-plugin-saas': 'wordpress',
  other: 'extension',
};
export const kindOf = (p: Product): string =>
  words.ecosystem.kind[p.kind === 'developer' ? 'developer' : (KIND[p.category] ?? 'web')];

/** Fills {{name}} style places in a line. */
export const fill = (line: string, values: Record<string, string | number>): string =>
  line.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(values[key] ?? ''));
