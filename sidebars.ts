import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Sidebar layout for the LearnQuest AI documentation site.
 */
const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: ['getting-started/create-account', 'getting-started/quick-start'],
    },
    {
      type: 'category',
      label: 'Features',
      collapsed: false,
      items: [
        'features/activities',
        'features/learning-tools',
        'features/gamification',
        'features/learning-paths',
        'features/social',
        'features/parents',
        'features/teachers',
        'features/offline-and-themes',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsed: true,
      items: ['guides/track-progress', 'guides/make-an-activity', 'guides/two-step-sign-in'],
    },
    {
      type: 'category',
      label: 'Connect another app',
      collapsed: true,
      link: { type: 'doc', id: 'developers/index' },
      items: ['developers/assistants', 'developers/api', 'developers/webhooks'],
    },
    {
      type: 'category',
      label: 'White-label and licensing',
      collapsed: true,
      link: { type: 'doc', id: 'white-label/index' },
      items: ['white-label/setup', 'white-label/updates'],
    },
    {
      type: 'category',
      label: 'Compare learning apps',
      collapsed: true,
      items: ['compare/index', 'compare/khan-academy-kids', 'compare/abcmouse', 'compare/prodigy', 'compare/ixl', 'compare/splashlearn', 'compare/reading-eggs', 'compare/starfall', 'compare/epic', 'compare/adventure-academy', 'compare/duolingo-abc'],
    },
    'privacy-and-safety',
    'faq',
    'about-the-author',
  ],
};

export default sidebars;
