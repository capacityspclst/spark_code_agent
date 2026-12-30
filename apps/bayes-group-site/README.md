# The Bayes Group website

[thebayesgroup.com](https://thebayesgroup.com) hosts the [Posterra product pages](https://thebayesgroup.com/posterra). The [interactive demo](https://demo.thebayesgroup.com) is built from [Posterra](https://github.com/capacityspclst/posterra) and uses synthetic data. Publishing the website does not update the demo.

## Check a change locally

Use the Node version in [.node-version](.node-version) and run these commands in this directory.

```sh
npm ci --no-audit --no-fund
npx tsc --noEmit -p .
npm test -- --ci --maxWorkers=2 --testTimeout=20000
npm run build
```

See [deployment and routing](DEPLOYMENT.md) for prerendering, the Worker and production checks.

## Keep Posterra in sync

1. Compare the last reviewed commit in [posterra.ts](src/content/posterra.ts) with [Posterra main](https://github.com/capacityspclst/posterra). Review the product README, changelog, installation guides, Beta labels, screenshots, and [published releases](https://github.com/capacityspclst/posterra/releases). Confirm which changes affect buyers or operators.
2. Keep installation instructions tied to the published version. Mark merged capabilities awaiting release with `next: true`. Exclude open proposals. Verify [Posterra Code](src/content/posterraCode.ts) against its own release and download asset.
3. Compare the [demo revision](https://demo.thebayesgroup.com/version.json) with the product revision. Check affected pages using sample data. Follow the [demo guide](https://github.com/capacityspclst/posterra/blob/main/docs/public-demo.md) if a rebuild is needed.
4. Verify links, Beta labels, accessibility, screenshots and release language before updating `POSTERRA_SYNCED`. Record the exact product commit, website commit, release versions, local checks and any remaining drift in the PR. Include a reason when no copy or demo change is needed.
5. Review hosted checks and obtain approval before publishing. After deployment, verify the live product pages, downloads and demo links. Record the deployed revisions separately from review branches. Keep research drafts private until editorial approval.
