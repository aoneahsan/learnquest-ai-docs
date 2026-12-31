# Packages

The documentation site uses Docusaurus, React and TypeScript from `package.json`, with Yarn as its only local package manager. `@types/react` and `@types/react-dom` satisfy the React peers requested by Docusaurus. `yarn.lock` records the exact transitive versions; `caniuse-lite` was refreshed on 2026-12-03 so the build uses current browser data.

The build script sets `NODE_OPTIONS=--no-experimental-webstorage` because Node 26 exposes an unavailable `localStorage` during Docusaurus static rendering. Remove the flag when Docusaurus no longer triggers that Node warning; recheck on each Docusaurus or Node update.

`@fontsource-variable/noto-sans-jp` and `@fontsource-variable/noto-sans-sc` carry the Japanese and Chinese letters, cut into small ranges so a page loads only what it shows. Arabic, Hindi and Urdu use single files in `static/fonts/`.
