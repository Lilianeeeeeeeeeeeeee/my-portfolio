# Lhyzl Jhyn T. Dooma: Portfolio

Personal portfolio website of Lhyzl Jhyn T. Dooma, a BSIT III student at Caraga State University - Main Campus. It is my final project for IT 110.

**Status:** in progress. The project is set up, but the pages are not built yet.

**Live site:** https://lhyzldooma.vercel.app/

## Planned features

None of these are finished yet.

- [ ] Home, About, Projects, Certifications, Skills and Contact sections
- [ ] Responsive layout for phones, tablets, laptops and desktops
- [ ] Light and dark theme switch that remembers your choice
- [ ] Mobile menu
- [ ] Project filter by category
- [ ] Contact form that checks each field before sending

## Tech stack

| Tool | Used for | Status |
|---|---|---|
| Nuxt 4 (Vue 3) | Building the site from components | Set up |
| HTML, CSS, JavaScript | Structure, styles and features | In use as the site is built |
| Tailwind CSS | Styling with my own colours, fonts and spacing | Set up |
| Git and GitHub | Saving and sharing the code | In use |
| Vercel | Hosting the live site | In use |

## Folder structure

```
my-portfolio/
├── app/
│   ├── assets/css/        (shared styles)
│   └── app.vue            (main page file)
├── docs/
│   ├── issues-log.md      (problems and how I fixed them)
│   └── references.md      (sources I used)
├── public/                (files served as they are)
│   ├── images/
│   ├── favicon.ico
│   └── robots.txt
├── .gitignore
├── nuxt.config.ts         (Nuxt settings)
├── package.json           (project details and packages)
├── package-lock.json      (exact package versions)
├── tsconfig.json          (editor settings made by Nuxt)
└── README.md
```

Planned folders: `app/components/` for the sections, and `app/data/` for the project, certificate and skill lists.

## Setup

You need [Node.js](https://nodejs.org/en/download) 24.15 or a newer 24 version, and Git.

1. Copy the project to your computer:
   ```bash
   git clone https://github.com/Lilianeeeeeeeeeeeeee/my-portfolio.git
   ```
2. Open the folder:
   ```bash
   cd my-portfolio
   ```
3. Install the packages:
   ```bash
   npm install
   ```
4. Start the site, then open http://localhost:3000:
   ```bash
   npm run dev
   ```

To make the finished static site, run:

```bash
npm run generate
```

## Author

Lhyzl Jhyn T. Dooma, BSIT III, Caraga State University - Main Campus

GitHub: [Lilianeeeeeeeeeeeeee](https://github.com/Lilianeeeeeeeeeeeeee)
