/** Every place LearnQuest is released: the docs copy of the app's src/config/platforms.ts. Only proven addresses. */
export interface Platform {
  id: 'web' | 'docs';
  href: string;
  /** The site the reader is on: named, not linked. */
  here?: boolean;
  verified: string;
}

export const PLATFORMS: readonly Platform[] = [
  { id: 'web', href: 'https://learnqai.aoneahsan.com/sign-in', verified: '2026-12-24' },
  { id: 'docs', href: 'https://learnqai-docs.aoneahsan.com', here: true, verified: '2026-12-24' },
];
