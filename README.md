# Lhyzl Jhyn T. Dooma: Portfolio

Personal portfolio website of Lhyzl Jhyn T. Dooma, a BSIT III student at Caraga State University - Main Campus. It is my final project for IT 110.

**Live site:** https://lhyzljhyndooma.vercel.app/

[![The Home section on desktop, with my name, my photo and cards that link to other sections.](docs/screenshots/desktop-home.png)](https://lhyzljhyndooma.vercel.app/)

More screenshots, including phone size and dark mode, are in [docs/screenshots](docs/screenshots).

## Features

- **Six sections on one page:** Home, About, Projects, Certifications, Skills and Contact
- **Responsive layout:** fits screens from 360 to 1920 pixels wide
- **Light and dark mode:** follows the device setting at first, then remembers the visitor's choice
- **Menu:** highlights the current section, and folds behind a button on phones and tablets
- **Project filter:** shows All, Web, Design or School projects
- **Certificates:** each one has a link to verify it on Sololearn
- **Contact form:** checks each field, shows errors beside the fields, and sends the message through Formspree
- **Animations:** sections fade in while scrolling, and motion is reduced for visitors who ask for that on their device

## Tech stack

| Tool | Used for |
|---|---|
| Nuxt 4 (Vue 3) | Building the site from components |
| HTML, CSS, JavaScript | Structure, styles and features |
| Tailwind CSS 4 | Styling with my own colours, fonts and spacing |
| Formspree | Receiving messages from the contact form |
| Figma | Designing the site before coding |
| Git and GitHub | Saving and sharing the code |
| Vercel | Hosting the live site |

## Folder structure

```
my-portfolio/
├── app/
│   ├── assets/css/        (shared styles)
│   ├── components/        (sections, cards, menu and form)
│   ├── composables/       (shared code for the theme and the menu highlight)
│   ├── data/              (lists of projects, certificates and skills)
│   ├── plugins/           (fade-in animation on scroll)
│   └── app.vue            (puts the sections together)
├── docs/
│   ├── figures/           (site map and wireframes)
│   ├── mockups/           (full-colour designs, light and dark)
│   ├── screenshots/       (pictures of the finished site)
│   ├── DOOMA_LhyzlJhyn_IT110_Documentation.pdf  (technical documentation)
│   ├── issues-log.md      (problems and how I fixed them)
│   ├── references.md      (sources I used)
│   ├── requirements.md    (what the site must do)
│   └── test-cases.md      (tests and their results)
├── public/                (images, favicon and robots.txt)
├── .gitignore
├── nuxt.config.ts         (Nuxt settings)
├── package.json           (project details and packages)
├── package-lock.json      (exact package versions)
├── tsconfig.json          (editor settings made by Nuxt)
└── README.md
```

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

## Deployment

The site is hosted on Vercel, which is connected to this GitHub repo.

1. I push my code to the `main` branch on GitHub.
2. Vercel sees the new commit and builds the site.
3. When the build is finished, Vercel updates the [live site](https://lhyzljhyndooma.vercel.app/).

## Testing

The test results, including browsers and Lighthouse scores, are in [docs/test-cases.md](docs/test-cases.md). It also lists the tests that are not done yet.

## Documentation

The full technical documentation is in [docs/DOOMA_LhyzlJhyn_IT110_Documentation.pdf](docs/DOOMA_LhyzlJhyn_IT110_Documentation.pdf). It explains the requirements, design, development, deployment and testing.

## Credits

- **Fonts:** [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display), [Inter](https://fonts.google.com/specimen/Inter) and [Poppins](https://fonts.google.com/specimen/Poppins), from Google Fonts
- **Icons:** some are based on [Lucide](https://lucide.dev/)
- **Sololearn logo:** belongs to [Sololearn](https://www.sololearn.com/), and is only used to show who gave the certificates
- **Tools:** [Nuxt](https://nuxt.com/), [Vue](https://vuejs.org/), [Tailwind CSS](https://tailwindcss.com/), [Formspree](https://formspree.io/), [Figma](https://www.figma.com/) and [Vercel](https://vercel.com/)

More details about the sources are in [docs/references.md](docs/references.md).

## Author

Lhyzl Jhyn T. Dooma, BSIT III, Caraga State University - Main Campus

GitHub: [Lilianeeeeeeeeeeeeee](https://github.com/Lilianeeeeeeeeeeeeee)
