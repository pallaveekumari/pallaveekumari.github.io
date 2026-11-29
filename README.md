# Pallavee Kumari · Portfolio

**Live:** [pallaveekumari.github.io](https://pallaveekumari.github.io)

Personal portfolio of Pallavee Kumari, Software Engineer (SDE II), Backend & Full Stack.
It covers my work across backend (Spring Boot), web (Next.js, Angular) and mobile (Flutter), with short case studies of features I've shipped.

<p align="center">
  <img src="https://pallaveekumari.github.io/readme/hero-dark.jpg" alt="Portfolio hero, dark mode" width="49%">
  <img src="https://pallaveekumari.github.io/readme/hero-light.jpg" alt="Portfolio hero, light mode" width="49%">
</p>
<p align="center">
  <img src="https://pallaveekumari.github.io/readme/work.jpg" alt="Selected work carousel" width="98%">
</p>

## Features

- **Interactive 3D hero:** a "system" network of nodes and data packets that leans toward the mouse (Three.js / React Three Fiber). It pauses when off screen.
- **Smooth scrolling and scroll animations:** Lenis + GSAP ScrollTrigger (words light up as you read, the timeline draws itself).
- **Project carousel:** drag, swipe, trackpad, arrow buttons or keyboard. Each card opens a full case study with a shared-element animation (Framer Motion).
- **Light / dark mode:** circle-reveal transition (View Transitions API), remembered between visits, dark by default.
- **Custom cursor:** smooth trailing ring with "VIEW" / "DRAG" states.
- **⌘K quick menu:** jump to any section, open a case study, switch theme, download the resume.
- **Accessible:** respects "reduce motion", keyboard friendly, works on mobile.
- **Fast:** about 190 KB gzipped on first load; the 3D scene loads lazily.

## Tech stack

React 19 · TypeScript · Vite · Framer Motion · GSAP · Lenis · Three.js (React Three Fiber) · CSS

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy

```bash
npm run deploy     # builds and publishes dist/ to the gh-pages branch
```

The site is served by GitHub Pages from the `gh-pages` branch. Source code lives on `master`.

## Project structure

```
src/
  data.ts            all content (experience, case studies, skills)
  components/        Hero, About, Experience, Work (carousel), CaseModal, Skills, Contact, ...
  lib/               smooth scroll, theme
  styles/global.css  design tokens, light + dark themes
public/              photo, resume, project screenshots
```

To update the content, edit `src/data.ts`, then run `npm run deploy`.
