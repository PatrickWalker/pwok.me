# pwok.me

Patrick Walker's personal bio and talks site. One content file drives several intent-specific views. Every known path is prerendered. There is no per-visit generation.

## Views

| Path | Who it is for |
| --- | --- |
| `/` | General hub |
| `/beltech27` | People arriving from the BelTech 2027 talk |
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

### Attach pwok.me

`pwok.me` already lives on your Cloudflare account. The custom domain routes are left commented in `wrangler.jsonc` so a first deploy cannot take over the live domain by accident.

When you are ready:

1. Open `wrangler.jsonc`.
2. Uncomment the `routes` block for `pwok.me` and, if you use it, `www.pwok.me`.
3. Run `npx wrangler deploy` again.

You can also add the custom domain in the dashboard: Workers & Pages → `pwok-me` → Settings → Domains & Routes.

If the hostname already has a DNS record, review that record before attaching the Worker. Custom Domains need the zone to be on the same Cloudflare account.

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

- Phone number and personal email are intentionally absent.
- Only accepted or published talks are listed. Submitted talks stay off the site until they are accepted.
- BelTech 2027 date and final title are placeholders until the programme is announced.
- Find Your Fund has no public URL yet.
- clubpillars.com is named in the brief, but at build time it was not serving the product, so the site describes ClubPillars without sending people to a dead page.

## Privacy

The site has no analytics, cookies, or contact form. LinkedIn and GitHub are the public ways to get in touch.
