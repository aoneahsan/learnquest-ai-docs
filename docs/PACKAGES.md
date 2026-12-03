# Packages

The documentation site uses Docusaurus, React and TypeScript from `package.json`, with Yarn as its only local package manager. `@types/react` and `@types/react-dom` satisfy the React peers requested by Docusaurus. `yarn.lock` records the exact transitive versions; `caniuse-lite` was refreshed on 2026-12-03 so the build uses current browser data.

The build script sets `NODE_OPTIONS=--no-experimental-webstorage` because Node 26 exposes an unavailable `localStorage` during Docusaurus static rendering. Remove the flag when Docusaurus no longer triggers that Node warning; recheck on each Docusaurus or Node update.
