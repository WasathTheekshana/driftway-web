# driftway-web

The product site for Driftway, at https://driftway.wasath.site. Built with Next.js and yarn.

```bash
yarn          # install
yarn dev      # http://localhost:3000
yarn build    # production build
```

- `src/lib/site.ts` holds the domain, support address and price. On release day, set `appStoreUrl` there and every
  "coming soon" becomes a download link.
- `src/lib/fleet.ts` mirrors the ships, prices and destinations in the iOS app. Change them in both places.
- `public/ships` and `public/wrecks` are copied from `App/Art/fleet` in the iOS repo. `public/ships/air` holds the same
  ships without their ground shadow.
- `/privacy`, `/terms` and `/support` are linked from the app and App Store Connect, so don't move them.
