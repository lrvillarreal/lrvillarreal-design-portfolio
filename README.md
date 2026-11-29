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
- Next.js Server Actions for validation and FormSubmit browser POST for contact delivery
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

Deploy as a Next.js application on Vercel using `npm run build`. A server runtime is required to validate contact submissions.

Configure `FORMSUBMIT_FORM_ID` for Vercel **Production** using the 32-character public form identifier from the FormSubmit activation email. Activate the form for the canonical production URL first, and redeploy after changing environment variables. This identifier is designed for browser forms; it is not an API credential. Do not put a receiving email address in this variable.

Delivery requires `VERCEL_ENV=production`, a valid form identifier, and a browser/request origin matching `liveOrigin` in `app/components/contact-rules.ts`. Local and preview forms remain disabled. No environment files or receiving email addresses are committed.

The Server Action validates the fields and origin, then returns only the public form identifier and validated fields. The browser submits through FormSubmit's documented standard POST flow. FormSubmit handles verification when required and then returns the visitor to `/contact/thanks`. Server-to-server delivery from Vercel returned HTTP 403 and AJAX delivery timed out in production.

The browser uses the form identifier to keep the recipient email private, includes the canonical `_url` and reply address, and preserves provider CAPTCHA settings. Input validation errors are shown before leaving the page. Provider verification and submission errors are handled by FormSubmit. The thank-you page is a return destination, not an inbox-delivery receipt; check Spam during setup.

Configuration failures are logged on the server as `[contact]`, without recipient values, visitor addresses, or message contents.

Run the isolated provider tests (Node.js 22.18 or newer; validation and submission configuration only; no email is sent):

```bash
node --test tests/contact-provider.test.mjs
```
