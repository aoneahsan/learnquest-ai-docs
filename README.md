# LearnQuest documentation

The public guide to **[LearnQuest](https://learnqai.aoneahsan.com)**: short daily learning quests for children aged 1 to
15, with a journal for the parents and teachers beside them. Built with [Docusaurus](https://docusaurus.io/).

## 📦 Available on

| Where | Link |
|---|---|
| Web app | [learnqai.aoneahsan.com](https://learnqai.aoneahsan.com) · [All apps](https://learnqai.aoneahsan.com/apps) |
| Docs | [learnqai-docs.aoneahsan.com](https://learnqai-docs.aoneahsan.com) |

## Work on it

Use **yarn**.

```bash
yarn install      # dependencies
yarn start        # local server on port 5962
yarn typecheck    # types
yarn build        # the finished site, in ./build
yarn serve        # the finished site on port 5963
```

## Publish it

GitHub Pages serves the `gh-pages` branch at `learnqai-docs.aoneahsan.com` (`static/CNAME`, `static/.nojekyll`). Run
`yarn typecheck` and `yarn build`, look at the built site, then push the `build/` tree to `gh-pages` with an ordinary
push.

## Where things are

```
docs/                 the pages
src/                  home page and theme
static/               robots.txt, llms.txt, CNAME, brand images
docusaurus.config.ts  site settings, navigation, structured data
sidebars.ts           page order
```

## 🌐 More from Zaions

The team behind LearnQuest makes other apps, extensions and developer tools:
[see them all](https://learnqai.aoneahsan.com/ecosystem).

LearnQuest is developed with love by the Zaions team.
[About the developer](https://learnqai.aoneahsan.com/about-developer).

## Licence

Documentation © Ahsan Mahmood.
