# Personal Portfolio
A responsive portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide React and next-themes. Static export is enabled.

## Run locally
```bash
npm install
npm run dev
``
Open http://localhost:3000.

## Customize
All editable content is in **src/config/portfolio.ts**. Replace sample name, bio, location, email, social links, projects, skills and experience there. Replace `public/images/profile-placeholder.svg` with your portrait (update `personal.photo` if the path changes). Replace the project SVGs in `public/images/` with your screenshots and update each project image path. Add your PDF résumé at `public/resume.pdf` and update `personal.resume`. Create a Formspree form and set `contact.formEndpoint`; until then, the form uses a mailto fallback. Change `theme.accentColor` to rebrand the site.

## Build and deploy
```bash
npm run build
```
The static site is exported to `out/`. To deploy, import this GitHub repository in Vercel, keep the detected Next.js settings, use `npm run build`, and set output directory to `out` if prompted. Pushes to the connected branch will deploy automatically.

## Before publishing
- Replace all sample content in `src/config/portfolio.ts`.
- Replace placeholder images and résumé.
- Configure Formspree and replace the sample sitemap URL in `src/app/sitemap.ts` with your canonical domain.
