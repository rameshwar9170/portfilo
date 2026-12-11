# Rameshwar Chate — Developer Portfolio

A modern, single-page developer portfolio built with **React.js (Vite)**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- Sticky navigation bar with smooth scrolling and persistent **Dark / Light mode** toggle
- Animated typing role effect in the Hero section + downloadable resume CTA
- Structured **About**, **Skills**, **Experience** timeline, **Education**, and **Contact** sections
- Filterable **Projects** grid (`All`, `Full Stack`, `Web`, `Mobile`) powered by a separate `src/data/projects.js` file
- SEO meta tags, Open Graph cards, custom SVG favicon, lazy-loaded project images, and accessible keyboard navigation
- Ready for deployment on **Vercel** (`vercel.json`) or **Netlify** (`netlify.toml`)

## Folder Structure

```text
├── public/
│   ├── favicon.svg
│   ├── profile.jpg          # Profile photo
│   ├── resume.pdf           # Replace with your actual resume PDF
│   └── projects/            # Project screenshot placeholders
├── src/
│   ├── components/          # Reusable UI sections
│   ├── data/
│   │   ├── portfolio.js     # Personal info, skills, experience, education, contact config
│   │   └── projects.js      # Project list & category filter
│   ├── hooks/
│   │   └── useTheme.js      # Dark/light mode persistence
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vercel.json
└── netlify.toml
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build locally**
   ```bash
   npm run preview
   ```

## How to Edit Content

- **Projects**: Edit `src/data/projects.js` to update titles, descriptions, tech tags, categories (`Web`, `Mobile`, `Full Stack`), images, and `liveUrl` / `githubUrl` links.
- **Bio, Skills, Experience, Education**: Edit `src/data/portfolio.js`.
- **Contact Form (Formspree)**:
  1. Create a free form at [formspree.io](https://formspree.io).
  2. In `src/data/portfolio.js`, replace `YOUR_FORM_ID` in `contactConfig.formspreeEndpoint` and set `isConfigured: true`.
- **Resume & Images**:
  - Replace `public/resume.pdf` with your actual resume PDF.
  - Replace `public/projects/*.svg` with real project screenshots (and update the `image` path in `src/data/projects.js` if using `.png`/`.webp`).
  - Your uploaded headshot is already saved at `public/profile.jpg`.

## Deployment

### Vercel
Push this repository to GitHub and import it in [Vercel](https://vercel.com). `vercel.json` is pre-configured.

### Netlify
Push to GitHub and connect the repo in [Netlify](https://netlify.com), or drag and drop the `dist/` folder after running `npm run build`. `netlify.toml` is pre-configured.
