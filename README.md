# pwok.me

Patrick Walker's personal bio and talks site. One content file drives several intent-specific views. Every known path is prerendered. There is no per-visit generation.

## Views

| Path | Who it is for |
| --- | --- |
| `/` | General hub |
| `/beltech27` | People who met Patrick through BelTech or the Belfast tech scene |
| `/pillars` | Club committees and coaches |
| `/talks` | Talk list |
| `/talks/cloudflare-connect-2026` | Cloudflare Connect 2026 recording |

Unknown paths serve the hub with a friendly 404.

## Local development

```sh
npm install
npm run dev
```

Build and preview the static output:

```sh
npm run build
npm run preview
```

## Deploy to your Cloudflare account

This Worker is named `pwok-me`. Deploy it to the Cloudflare account that already owns `pwok.me`. Do not attach the custom domain until you have checked the `*.workers.dev` URL.

```sh
npm install
npx wrangler login
npm run build
npx wrangler deploy
```

Or, in one step after login:

```sh
npm run deploy
```

Wrangler will print a `workers.dev` URL. Open `/`, `/beltech27`, `/pillars`, `/talks`, and `/talks/cloudflare-connect-2026`.

## Connect Cloudflare Workers Builds

Pushes to `main` can build and deploy automatically.

1. In the Cloudflare dashboard, open **Workers & Pages**.
2. Create a Worker from GitHub, or open the existing `pwok-me` Worker and go to **Settings** → **Builds** → **Connect**.
3. Authorise the Cloudflare GitHub app if asked, then select `PatrickWalker/pwok.me`.
4. Set the Worker name to `pwok-me`. It must match `"name"` in `wrangler.jsonc`.
5. Set **Production branch** to `main`.
6. Set **Build command** to `npm run build`.
7. Keep **Deploy command** as `npx wrangler deploy`.
8. Save, then push to `main` or retry the first build.

Workers Builds installs dependencies, runs the build command, then deploys `./dist`. No API token belongs in this repository. Cloudflare creates the build token in the dashboard.

## Enable the pwok.me custom domain

`pwok.me` already lives on your Cloudflare account. The custom domain routes are left commented in `wrangler.jsonc` so a first deploy cannot take over the live domain by accident.

After the Worker is serving on its `workers.dev` URL:

1. In **Workers & Pages**, open `pwok-me`.
2. Go to **Settings** → **Domains & Routes** → **Add** → **Custom Domain**.
3. Add `pwok.me`. Add `www.pwok.me` too if you want that hostname.
4. Wait for Cloudflare to create the DNS record and certificate.

You can also uncomment the `routes` block in `wrangler.jsonc` and deploy again. Custom Domains need the `pwok.me` zone on the same Cloudflare account. If the hostname already has a DNS record, review that record before attaching the Worker. A Worker on `pwok.me` does not automatically serve `www.pwok.me`.

## Add a view

Edit `src/content/site.ts` and append an entry to `views`. No new page file is required.

```ts
{
  path: "/dxlondon27",
  title: "DX London 2027",
  description: "Short summary for search and link previews.",
  kicker: "DX London 2027",
  headline: "Thanks for coming over",
  intro: "A sentence or two for people arriving from the talk.",
  blocks: ["hero", "talk", "resources", "connect", "about", "links"],
  talkId: "dxlondon-2027",
  placeholders: [
    { label: "Slides", detail: "Coming after the talk." },
    { label: "Recording", detail: "Coming after the talk." },
  ],
  ogImage: "/og/hub.jpg",
}
```

Available blocks, in any order:

- `hero`
- `about`
- `talks`
- `projects`
- `links`
- `talk` (needs `talkId`)
- `resources` (uses `placeholders`)
- `connect`

If the view features a new talk, add it to the `talks` array as well. Then run `npm run build`. The new path is prerendered automatically.

`projectIds` can limit the projects block to a subset, as `/pillars` does.

## Content notes

- Public contact is `hello@pwok.me`. Phone number and personal Gmail are intentionally absent.
- Only delivered talks are listed. Submitted or unconfirmed talks stay off the site.
- `/beltech27` is a welcome page for people who met Patrick through BelTech or the Belfast tech scene. It does not claim a speaking slot.
- Find Your Fund has no public URL yet.
- clubpillars.com is named in the brief, but at build time it was not serving the product, so the site describes ClubPillars without sending people to a dead page.

## Privacy

The site has no analytics, cookies, or contact form. Email `hello@pwok.me`, or use LinkedIn and GitHub.
