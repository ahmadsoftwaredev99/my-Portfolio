# Ahmad — Personal Portfolio Website

A modern, single-page personal portfolio website for **Ahmad**, a Software Engineering student at NUML University, Faisalabad with 1.5+ years of full-stack development experience (MERN Stack & Python FastAPI).

Built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, **Lenis**, **Lucide Icons**, and **React Icons** — styled in a warm, light, red-accented palette (`#FFF8F5`, `#FFFFFF`, `#FDECE8`, `#E11D48`, `#FF6B57`).

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── favicon.svg          # Custom "A." SVG favicon
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── avatar-placeholder.svg  # Replace with your real portrait photo
│   ├── components/          # Reusable UI & motion primitives
│   ├── data/
│   │   └── portfolio.js     # SINGLE FILE for all text, links, skills & projects
│   ├── hooks/               # Custom React hooks (active section, reduced motion)
│   ├── sections/            # Navbar, Hero, About, Skills, Experience, Projects, Services, Contact, Footer
│   ├── App.jsx
│   ├── index.css            # Tailwind @theme tokens & CSS variables
│   └── main.jsx
├── index.html               # Google Fonts, SEO meta, Open Graph, JSON-LD Person schema
└── package.json
```

---

## How to Edit Content

All portfolio copy, links, skills, experience bullets, services, and projects live in **one file**:

- [`src/data/portfolio.js`](src/data/portfolio.js)

Search for `TODO:` inside `src/data/portfolio.js` to replace placeholders before deploying:

1. **Profile Photo**: Add your photo (e.g. `public/ahmad-photo.jpg`) and update `hero.avatarUrl` in `src/data/portfolio.js`.
2. **Resume / CV PDF**: Place your PDF at `public/ahmad-cv.pdf` (or update `hero.cvUrl` to a hosted link).
3. **Social & Freelance Links**: Update `hero.fiverrUrl` and `contact.socials` (`email`, `WhatsApp wa.me` number, `LinkedIn`, `GitHub`, `Fiverr`).
4. **Projects**: Update `liveUrl`, `githubUrl`, descriptions, and tags inside `projects.items`.
5. **Experience**: Update `experience.items` bullet points with your exact client work and milestones.
6. **SEO Metadata**: Update canonical URLs (`og:url` and JSON-LD `url`) in `index.html` once your Vercel domain is live.

---

## Run Locally

### Prerequisites
- Node.js 18+ and npm

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run linter
npm run lint

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Deploy on Vercel

### Option A: Git Integration (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
# For production deployment:
vercel --prod
```
