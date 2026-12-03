# Swapnoneel Mondal — Portfolio V3

An editorial portfolio for [Swapnoneel Mondal](https://github.com/KaiX-Jr), a computer science student at IEM Kolkata. The public URL is [swapnoneelmondal.vercel.app](https://swapnoneelmondal.vercel.app/).

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For production review:

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

The site uses the Next.js App Router, React, TypeScript and the existing Vercel deployment. No environment variables are needed for local rendering.

## Where to make changes

| Area | Path |
| --- | --- |
| Main page, structured data and section order | `src/app/page.tsx` |
| Metadata, fonts and initial theme | `src/app/layout.tsx` |
| Projects, links, capabilities, process and timeline | `src/lib/portfolio.ts` |
| Formal résumé transcript | `src/lib/resume.ts` |
| Section markup and client interactions | `src/components/portfolio/` |
| Colors, typography, grid and motion tokens | `src/styles/tokens.css` |
| Layout and interaction styles | `src/styles/{base,hero,sections,motion}.css` |
| Project artwork, résumé PDF and social preview | `public/` |

The homepage is statically rendered. Navigation, signal controls, dialogs, clipboard feedback and the form are small client components. The hero is a server-rendered isometric SVG drawing of an exploded circuit board, printed in two CSS-controlled ink passes. The pointer and touch loupe magnifies both passes; a keyboard-operated button opens it at a fixed point. The range input works with arrow keys, and optional sound uses a gesture-unlocked, lazy-loaded Web Audio synthesizer.

## Content and integrations

- Keep original project images in `public/images/`. The gallery uses Next.js responsive image URLs and lazy loading. `neurograph-webgpu.jpg` stays in the asset archive because there is no verified project entry for it.
- `public/Swapnoneel_Mondal_Resume.pdf` is the original formal résumé. The accessible preview and copied text use its transcript. The PDF predates Verselyr; update the PDF and transcript together after review. The website timeline covers the newer work.
- FormSubmit remains the delivery service. The form preserves name, email, subject and message, adds a honeypot, and reports success only after FormSubmit returns a positive response. The email-app link opens a draft independently of the form.
- Test contact submissions by intercepting the FormSubmit AJAX route with success, rejection and network-failure responses. Obtain approval before sending a real test message.
- Before adding an availability statement or a new project destination, verify it with the author. LogiSimulate and DataPredict ML currently have project previews without demo or repository links.

## Redesign notes

PRESSWORK informed the overlapping proof layout, visible halftone texture, misregistration, loupe and strong section changes. Georgia italic is used sparingly as an ink-like contrast to the Geist display face without adding a font download. The default paper theme and optional obsidian theme use the same emerald and indigo inks. The project gallery keeps the original artwork, presented as numbered proofs.

The Next.js 16 and matching ESLint configuration were updated together to address advisories in the old version. The application, package manager, deployment configuration, section fragments and public asset paths are preserved.
