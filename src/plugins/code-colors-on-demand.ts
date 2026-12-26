import type { Plugin } from '@docusaurus/types';

const AT_START = /[\\/]theme-classic[\\/]lib[\\/]prism-include-languages(\.js)?$/;

/** Takes the code-coloring library out of the first script of every page; `src/theme/CodeBlock` loads it where code is. */
export default function codeColorsOnDemand(): Plugin {
  return {
    name: 'code-colors-on-demand',
    configureWebpack(_config, _isServer, { currentBundler }) {
      const { NormalModuleReplacementPlugin } = currentBundler.instance;
      return {
        plugins: [new NormalModuleReplacementPlugin(AT_START, require.resolve('./nothing'))],
      };
    },
  };
}
