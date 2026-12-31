import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

/** Points `@words/…` at the words of the language being built, and loads the letters that language needs. */
export default function words({ siteDir, i18n }: LoadContext): Plugin {
  const letters = join(siteDir, 'src/css/scripts', `${i18n.currentLocale}.css`);
  return {
    name: 'words',
    getClientModules: () => (existsSync(letters) ? [letters] : []),
    configureWebpack: () => ({
      resolve: { alias: { '@words': join(siteDir, 'src/words', i18n.currentLocale) } },
    }),
  };
}
