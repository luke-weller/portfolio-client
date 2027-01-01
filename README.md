# Luke Weller portfolio

A small React/TypeScript portfolio with one atomic design system, real experience pages, approved case studies and an illustrative development-only preview.

- [Public portfolio](https://lukeweller.uk/)
- [Develop preview (owner access)](https://develop.lukeweller.uk/)
- [Atomic design system](src/design-system/README.md)
- [Engineering workflow](docs/ENGINEERING.md)

## Local development

Use the repository Node version and Yarn via Corepack.

```sh
corepack enable
yarn install --immutable
yarn start
yarn test
yarn build
yarn test:browser
```

The browser checks require the pinned Playwright engines; CI runs them in the version-matched browser container. Update design tokens in the registry and run `yarn tokens:generate`.

Feature branches are checked through preflight when visuals deliberately change, then normal PRs to protected develop. Production is released from develop to main only with owner approval. No automatic publication of unapproved work.
