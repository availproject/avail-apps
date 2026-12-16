# Avail Explorer

The [Avail explorer](https://github.com/availproject/avail-apps) is a fork of [Polkadot.js Apps](https://github.com/polkadot-js/apps). See [APP.md](APP.md) for network support, source revisions and verification status.

## Local development

Use Node.js 22 with Corepack and the repository's Yarn 4.6.0 release. Run from the repository root.

```sh
corepack enable
yarn install --immutable
yarn start
```

Open http://localhost:3000. The selector defaults to Mainnet on a fresh profile. Select either testnet in Test networks. To open a specific endpoint, use a link such as http://localhost:3000/?rpc=wss%3A%2F%2Finfinity-turing-rpc.avail.so%2Fws#/explorer.

## Configuration and build

The three public endpoints work without configuration. Set MAINNET_URL, TURING_URL or INFINITY_TURING_URL to a public wss:// URL before starting or building to override its endpoint. The Docker build accepts the same names as build arguments. These URLs are visible in the browser. Do not include credentials. WS_URL retains the upstream custom endpoint option.

```sh
yarn tsc --noEmit
yarn build:www
```

The static site is emitted to packages/apps/build. The web build also regenerates translations. To compile only the web bundle, run the following from the root after installing dependencies.

```sh
cd packages/apps
NODE_ENV=production yarn webpack --config webpack.config.cjs
```

The Porto service uses docker/Dockerfile and porto.toml. The release workflow packages the static build on tags.
