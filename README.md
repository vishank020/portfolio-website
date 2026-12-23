# Vishank Singh — Portfolio Website

Personal portfolio website showcasing my work in AI/ML, full-stack development, applied machine learning projects, and technical experiments.

## Portfolio Link

* Live Website:  [Vishank Singh](https://vishanksingh.vercel.app)

* GitHub Pages Deployment:  [Vishank Singh](https://vishank020.github.io/portfolio-website/)

---

# Overview

This portfolio website serves as a centralized platform to present:

- Projects and technical work
- Skills and technology stack
- Experience and achievements
- Research and experimentation
- Contact and professional links

The website is designed to provide recruiters, collaborators, and developers with a clear overview of my technical background and areas of interest.

---

# Problem Statement

Most student portfolios either:

- Lack structured project presentation
- Focus only on UI without technical depth
- Do not clearly communicate problem-solving ability
- Become difficult to maintain and deploy
- Are not optimized for fast navigation and responsiveness

As someone working across AI/ML, full-stack development, and applied systems, I needed a portfolio that could:

- Present projects with proper technical context
- Maintain a clean and responsive UI
- Be easily deployable and scalable
- Act as both a professional profile and technical showcase

---

# Solution

This portfolio website was built to create a minimal, modern, and developer-focused platform that highlights:

- Real-world projects
- Technical stack and tools
- Applied AI/ML work
- Development experience
- Continuous learning and experimentation

The application emphasizes:

- Responsive design
- Smooth navigation
- Component-based frontend architecture
- Easy deployment using GitHub Pages and Vercel
- Maintainable project structure

---

# Architecture

## Frontend

The frontend is built using modern React-based architecture with reusable UI components.

### Core Technologies

- React.js
- JavaScript
- Tailwind CSS
- React Router
- Vite

---

## Deployment Flow

```text
Developer Push → GitHub Repository → GitHub Actions Workflow → GitHub Pages Deployment

The project is also deployable on Vercel for faster global delivery and simplified hosting.
```

---
### Features
- Responsive portfolio UI
- Project showcase section
- Skills and technology stack display
- Contact and social links
- GitHub Pages support
- Vercel deployment support
- SPA routing using HashRouter

---
## Tech Stack
### Languages
- Python
- JavaScript

### Frontend
- React.js
- Tailwind CSS
- HTML5
- CSS3
### Tools & Platforms
- GitHub Actions
- GitHub Pages
- Vercel
- Git
### Domains of Interest
- Machine Learning
- AI Engineering
- Full-Stack Development
- Data Analytics
- DevOps Fundamentals
---
## Project Structure
```bash
portfolio-website/
│
├── .github/
│   └── workflows/
│       └── deploy.yml        # test, build, deploy to GitHub Pages
│
├── profile/                  # the app
│   ├── index.html
│   ├── public/               # favicon, icons, og-image, manifest, sitemap
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── lib/              # themes, analytics
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.mjs
│
└── README.md
```
---
## Run Locally
```bash
cd profile
pnpm install
pnpm dev          # dev server
pnpm test --run   # tests
pnpm build        # production build in profile/build
```
---
## Analytics
Google Analytics 4 loads only in production builds that have `VITE_GA_ID` set. In CI it is read from the
repository variable `VITE_GA_ID` (Settings → Secrets and variables → Actions → Variables).
Because the site uses HashRouter, page views are sent manually on each route change
(see `profile/src/lib/analytics.js`).

---
# Connect With Me

- Portfolio: [Vishank Singh](https://vishank020.github.io/portfolio-website)
- GitHub: [Vishank020](https://github.com/vishank020)
- LinkedIn: [Vishank Singh](https://www.linkedin.com/in/vishank-singh/)
