# Luis Villarreal — Portfolio

Personal portfolio for Luis Villarreal, a mechatronics engineer exploring the intersection of engineering, data, and intelligent applications. The site presents his background, areas of focus, and selected software projects through an engineering-inspired visual design.

[View the portfolio](https://lrvillarreal-design-portfolio.vercel.app)

## Current features

- Responsive homepage with Home, About Me, Projects, and Contact sections, plus navigation that tracks the active section.
- Animated robot and castle hero with a network illustration, a pause control, and support for reduced motion preferences.
- Profile, engineering and operations background, focus areas, and tools.
- Individual project pages with descriptions, technology stacks, engineering notes, process flows, and links to live apps and source code.
- Screenshot galleries with an enlarged image viewer, previous/next controls, and arrow-key navigation. Project pages also support local video files.
- Contact form with client and server validation, a honeypot field, and submission feedback. Message delivery is restricted to the configured production site.

## Featured projects

| Project | Description | Portfolio page |
| --- | --- | --- |
| Scoundrel | A one-player card dungeon built with React, TypeScript, Vite, and a service worker. | `/projects/project-01` |
| Recipes / Kitchen Atlas | Recipe discovery with category browsing, saved favorites, and cooking instructions. Built with React, TypeScript, TanStack Query, Express, and IndexedDB. | `/projects/project-02` |

These applications live in their own repositories. This repository contains the portfolio, project descriptions, and media used to showcase them.

## Stack

- Next.js 16.2.4 with the App Router
- React 19.2.4 and TypeScript
- Tailwind CSS 4, global CSS, and CSS Modules
- Next.js Server Actions and FormSubmit for contact delivery
- Vercel deployment

Project content is maintained in source files and media folders; no database or CMS is required.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/lrvillarreal/lrvillarreal-design-portfolio.git
cd lrvillarreal-design-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables are needed to browse the site locally. The contact form displays a preview notice and does not send messages on localhost or preview deployments.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build after building. |

There is currently no automated test script in `package.json`.

## Update content

| Location | Contents |
| --- | --- |
| `app/page.tsx` | Homepage composition and hero copy. |
| `app/components/about.tsx` | Biography, focus areas, and tools. |
| `app/projects/catalog.ts` | Project slugs, descriptions, technologies, links, engineering notes, and process steps. |
| `public/projects/<slug>/` | Screenshots and videos for each project. |
| `app/projects/[slug]/page.tsx` | Shared project detail layout and metadata. |
| `app/projects/gallery.tsx` | Screenshot gallery and image viewer. |
| `app/portfolio.css` and `*.module.css` | Global styling and component styles. |
| `app/layout.tsx` and `app/site-icon.ts` | Site metadata, shared layout, and icon configuration. |

To add a project, add an entry to `app/projects/catalog.ts` and place its media in `public/projects/<slug>/`. The homepage and project routes use the catalog automatically.

Media files are discovered directly from that folder. Supported image formats are PNG, JPG/JPEG, WebP, and AVIF; supported video formats are WebM and MP4. An image named `cover` (for example, `cover.png`) is ordered first and used for the project card. Remaining files are sorted by filename with numeric ordering. Videos appear below the gallery with playback controls.

## Contact delivery and deployment

Deploy as a Next.js application on Vercel using `npm run build`. A server runtime is required for the contact Server Action.

To enable message delivery, configure `FORMSUBMIT_RECIPIENT` in the Vercel production environment with the intended FormSubmit recipient. The value is read only by server code; it is not a `NEXT_PUBLIC_` variable.

Delivery requires all of the following:

- `VERCEL_ENV` is `production` (set by Vercel).
- `FORMSUBMIT_RECIPIENT` is nonempty.
- The browser and request origin match `liveOrigin` in `app/components/contact-rules.ts`, currently `https://lrvillarreal-design-portfolio.vercel.app`.

When moving the site to a different domain, update `liveOrigin` to match it. Keep recipient configuration in environment settings; `.env*` files are ignored by Git.

### Contact troubleshooting

FormSubmit requires a one-time activation of the recipient and form. Open the activation email (including Spam) and select **Activate Form**. A successful deploy or a configured environment variable alone does not activate delivery.

The server includes the canonical form URL using FormSubmit's documented `_url` field and keeps the recipient server-side. The interface distinguishes pending activation, rate limits, and timeouts. Only a positive provider acknowledgement is shown as a successful submission; this does not verify inbox delivery.

For failures, search Vercel runtime logs for `[contact]`. Logs contain an error category and HTTP status, never recipient values, visitor addresses, or message content. Categories distinguish activation, origin, recipient, CAPTCHA, rate limits, provider errors, malformed responses, and connection failures.

Run the isolated provider tests (Node.js 22.18 or newer, no real email sent):

```bash
node --test tests/contact-provider.test.mjs
```
