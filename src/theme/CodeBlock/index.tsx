import type { ComponentProps, ReactNode } from 'react';
import { Prism } from 'prism-react-renderer';
import prismIncludeLanguages from '@theme/prism-include-languages';
import CodeBlock from '@theme-original/CodeBlock';

// Docusaurus does this on every page at the start, which cost more than half of a phone's start-up time. Only pages with
// code need it (`src/plugins/code-colors-on-demand.ts` takes the other copy out).
prismIncludeLanguages(Prism);

export default function CodeBlockWithColors(props: ComponentProps<typeof CodeBlock>): ReactNode {
  return <CodeBlock {...props} />;
}
