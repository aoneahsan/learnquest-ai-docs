import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config, LoadContext, PluginContentLoadedActions } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import facts from './seo/project.seo.json';
import codeColorsOnDemand from './src/plugins/code-colors-on-demand.ts';
import feed from './src/plugins/feed.ts';
import guideLists from './src/plugins/guide-lists.ts';
import oneSitemap from './src/plugins/one-sitemap.ts';
import words from './src/plugins/words.ts';
import { LANGUAGES } from './src/languages.ts';
import { textChangedOn } from './src/plugins/text-dates.ts';

// ---------------------------------------------------------------------------
// LearnQuest — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// App: https://learnqai.aoneahsan.com
// ---------------------------------------------------------------------------

const SITE_URL = 'https://learnqai-docs.aoneahsan.com';
const APP_URL = 'https://learnqai.aoneahsan.com';

// Docusaurus reads this file once per language and names the language here.
const language = LANGUAGES.find(({ code }) => code === process.env.DOCUSAURUS_CURRENT_LOCALE) ?? LANGUAGES[0];
const prefix = language.code === 'en' ? '/' : `/${language.code}/`;
const { site } = JSON.parse(readFileSync(join(__dirname, 'src/words', language.code, 'pages.json'), 'utf8'));

const config: Config = {
  title: 'LearnQuest',
  tagline: facts.definition,
  favicon: 'img/favicon.svg',

  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'learnquest-ai-docs',

  clientModules: ['./src/clientModules/layOutInTurns.ts'],

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  // SEO + AI-citability head tags (WebSite, EducationalApplication, Organization
  // JSON-LD) help Google Rich Results, Perplexity, ChatGPT, and Claude extract
  // structured entity data when citing this documentation.
  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'alternate', type: 'application/rss+xml', title: site.feedTitle, href: `${prefix}feed.xml` },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'LearnQuest Guides' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'apple-mobile-web-app-title', content: 'LearnQuest' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#00686e' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.docsName,
        url: `${SITE_URL}${prefix}`,
        description:
          site.siteDescription,
        inLanguage: language.code,
        publisher: {
          '@type': 'Person',
          name: 'Ahsan Mahmood',
          url: 'https://aoneahsan.com',
          email: 'aoneahsan@gmail.com',
          sameAs: [
            'https://linkedin.com/in/aoneahsan',
            'https://github.com/aoneahsan',
            'https://www.npmjs.com/~aoneahsan',
          ],
        },
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'LearnQuest',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        url: APP_URL,
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        author: { '@type': 'Person', name: 'Ahsan Mahmood', url: 'https://aoneahsan.com' },
        description:
          site.appDescription,
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Ahsan Mahmood',
        alternateName: 'aoneahsan',
        url: 'https://aoneahsan.com',
        email: 'aoneahsan@gmail.com',
        sameAs: [
          'https://linkedin.com/in/aoneahsan',
          'https://github.com/aoneahsan',
          'https://www.npmjs.com/~aoneahsan',
          'https://aoneahsan.com',
        ],
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: LANGUAGES.map(({ code }) => code),
    localeConfigs: Object.fromEntries(
      LANGUAGES.map(({ code, name, dir }) => [code, { label: name, htmlLang: code, direction: dir }])
    ),
  },

  trailingSlash: true,

  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
    parseFrontMatter: async (params) => {
      const page = await params.defaultParseFrontMatter(params);
      const date = page.frontMatter.last_update ? null : textChangedOn(params.filePath, params.fileContent);
      if (date) page.frontMatter.last_update = { date };
      return page;
    },
  },
  plugins: [
    words,
    oneSitemap,
    codeColorsOnDemand,
    feed,
    guideLists,
    function productPages(context: LoadContext) {
      const read = (file: string) => JSON.parse(readFileSync(join(context.siteDir, 'src', file), 'utf8'));
      return {
        name: 'product-pages',
        async contentLoaded({ actions }: { actions: PluginContentLoadedActions }) {
          const words = read(`words/${context.i18n.currentLocale}/product-pages.json`);
          for (const product of read('data/ecosystem.json').products as { id: string }[]) {
            if (product.id === 'learnquest') continue;
            await actions.createData(`${product.id}.json`, JSON.stringify({ product, words: words[product.id] }));
            actions.addRoute({
              path: `${context.baseUrl}ecosystem/${product.id}/`,
              component: '@site/src/components/ecosystem/ProductPage.tsx',
              // The alias, not createData's answer: that is a path on this machine, and it would ship.
              modules: { page: `@generated/product-pages/default/${product.id}.json` },
              exact: true,
              metadata: { sourceFilePath: `src/words/${context.i18n.currentLocale}/product-pages.json` },
            });
          }
        },
      };
    },
    function noLocalPaths(context: LoadContext) {
      return {
        name: 'no-local-paths',
        postBuild({ outDir }: { outDir: string }) {
          const forms = [
            context.siteDir.replaceAll('\\', '/'),
            context.siteDir.replaceAll('\\', '\\\\'),
          ];
          for (const file of readdirSync(join(outDir, 'assets', 'js')).filter((name) => name.endsWith('.js'))) {
            const bundle = readFileSync(join(outDir, 'assets', 'js', file), 'utf8');
            if (forms.some((form) => bundle.includes(form))) {
              throw new Error(`${file} contains the local build path`);
            }
          }
        },
      };
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PACKAGES.md',
            'search-consoles/**',
            'tracking/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/learnquest-ai-docs/edit/main/',
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: { customCss: ['./src/css/custom.css', './src/css/ecosystem.css'] },
        sitemap: { changefreq: 'weekly', priority: 0.7, lastmod: 'date' },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      { name: 'description', content: site.siteDescription },
      { name: 'keywords', content: 'learnquest ai, kids learning app, educational games for kids, free learning activities, learning tools, kids education, gamified learning, parent dashboard, teacher dashboard, math games, reading games, learning paths, ages 1-15' },
      { name: 'author', content: 'Ahsan Mahmood' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'LearnQuest' },
      { property: 'og:locale', content: language.og },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'Ahsan Mahmood' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: { hideable: true, autoCollapseCategories: true },
    },
    navbar: {
      title: 'LearnQuest',
      logo: {
        alt: 'LearnQuest logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        { type: 'docSidebar', sidebarId: 'mainSidebar', position: 'left', label: 'Docs' },
        { to: '/getting-started/quick-start', label: 'Quick Start', position: 'left' },
        {
          type: 'dropdown',
          label: 'Get LearnQuest',
          position: 'right',
          items: [
            { href: `${APP_URL}/sign-in`, label: 'Web app: open it in any browser', rel: 'noopener' },
            { to: '/', label: 'Help docs: you’re reading them', activeBaseRegex: '^$' },
            { to: '/apps', label: 'All the ways to get it' },
          ],
        },
        { href: 'https://github.com/aoneahsan/learnquest-ai-docs', label: 'GitHub', position: 'right' },
        { type: 'localeDropdown', position: 'right', className: 'lq-globe' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro' },
            { label: 'Getting Started', to: '/getting-started/create-account' },
            { label: 'Quick Start', to: '/getting-started/quick-start' },
            { label: 'FAQ', to: '/faq' },
            { label: 'Compare learning apps', to: '/compare' },
            { label: 'Every page', to: '/sitemap' },
            { label: 'Newest guides', to: '/feed' },
          ],
        },
        {
          title: 'Get LearnQuest',
          items: [
            { label: 'Web app', href: `${APP_URL}/sign-in`, rel: 'noopener' },
            { label: 'All the ways to get it', to: '/apps' },
            { label: 'White-label', to: '/white-label' },
            { label: 'Learning Tools', to: '/features/learning-tools' },
            { label: 'For Parents', to: '/features/parents' },
          ],
        },
        {
          title: 'Made by Zaions',
          items: [
            { label: 'About the developer', to: '/about-developer' },
            { label: 'Our team', to: '/about-the-author' },
            { label: 'Products from Zaions', to: '/ecosystem' },
            { label: 'aoneahsan.com', href: 'https://aoneahsan.com', rel: 'noopener' },
            { label: 'zaions.com', href: 'https://zaions.com', rel: 'noopener' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} LearnQuest. LearnQuest — developed with love by the Zaions team.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
