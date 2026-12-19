# Shah Faisal Khan — Portfolio

A personal developer portfolio built with React and Vite. The site presents my profile, skills, selected work, learning journey, GitHub presence, and contact details in a custom editorial-style interface.

## Overview

This portfolio is designed as a clean, typography-led single-page website with responsive layouts and smooth section navigation. Content is kept editable in one data file so updates are easy without changing component structure.

## Built With

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- GSAP (installed)

## Sections

- **Opening / Hero** — introduction and primary calls to action
- **Profile** — short bio and personal details
- **Capabilities** — technical skills and tools
- **Selected Work** — featured project case study (FindBack)
- **Trajectory** — learning and development journey
- **Public Record** — GitHub profile/repository links and contribution graph
- **Contact** — direct contact details and a validated contact form

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Customize Content

Most portfolio content is stored in:

- `src/data/siteData.js`

Update this file to change:

- Name, role, location, and email
- Social links (GitHub / LinkedIn)
- Skills/capabilities
- Project details and links
- Journey/trajectory items
- Formspree ID for the contact form (`formspreeId`)

### Images

- Profile image: `public/images/profile.jpg`
- FindBack preview image: `public/images/findback-preview.svg`

Replace these files (or update the paths in code/data) to use your own images.

## Contact Form Behavior

The contact form includes client-side validation.

- If `formspreeId` is set in `src/data/siteData.js`, the form submits via Formspree.
- If `formspreeId` is empty, the form opens a prefilled `mailto:` message instead.

## Project Structure

```text
src/
  components/    UI sections and shared components
  data/          Editable site content
  hooks/         Small reusable hooks
  utils/         Utilities (smooth scrolling)
  App.jsx        Page composition
  index.css      Global styles
public/
  images/        Portfolio images
```

## Notes

- This project uses real project/profile links and avoids fake stats or achievements.
- The repository is configured for a static Vite build and can be deployed on platforms like Vercel.
