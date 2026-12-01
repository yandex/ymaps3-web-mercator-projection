# Contributing

Use Node.js from `.nvmrc` and install the locked dependencies:

```sh
nvm use
npm ci
npm run lint
npm test
```

The projection tests run locally without Maps API credentials. For the development server and the production build, set `APIKEY` in your local `.env` file. For browser examples, use a key that allows your development server's referrer. See the [Maps API quickstart](https://yandex.ru/dev/maps/jsapi/doc/3.0/quickstart.html#get-api-key).

```sh
npm start
npm run build
npm pack --dry-run
```

## GitHub Actions

`tests.yml` runs for pull requests to `main` and pushes to `main`. It uses the repository's `APIKEY` secret for the Webpack build. Fork pull requests run lint and unit tests.

Maintainers can run `npm run bump` from an up-to-date, clean `main` to commit a patch version and push `main` with the new tag. `release.yml` publishes tags that match `package.json` and belong to `main`. Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

## Development loader

```js
// Add loader at the beginning of the loader queue
ymaps3.import.loaders.unshift(async (pkg) => {
    // Process only this package
    if (!pkg.includes('@yandex/ymaps3-web-mercator-projection')) return;

    // Load script directly. You can use another CDN
    await ymaps3.import.script(`/dist/index.js`);

    // Return result object
    return window['@yandex/ymaps3-web-mercator-projection'];
});
```
