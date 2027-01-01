# nixesque-cv

A terminal-style digital CV built with React, Redux Toolkit and Vite.

Requires Node.js 24.15 or newer in the 24.x release line.

```sh
yarn install
yarn dev      # dev server with HMR
yarn build    # static site in dist/
yarn preview  # serve the built site locally
yarn lint     # lint the application and tests
yarn test     # run unit and component tests
yarn test:watch
yarn playwright install chromium # install the browser for end-to-end tests
yarn test:e2e
```

GitHub Actions runs lint, tests, browser tests, and a production build on pushes and pull requests.
