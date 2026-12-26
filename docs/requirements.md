# Requirements

What the portfolio website must do, and how well it must work.

Priority: **High** means the site is not complete without it. **Medium** means it makes the site better to use.

## Table 1. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The system shall show my name, photo and a short introduction. | High |
| FR-02 | The system shall have a menu that links to every section, and shall fold it behind a button on small screens. | High |
| FR-03 | The system shall show at least three projects, each with a description, an image and a link. | High |
| FR-04 | The system shall let visitors contact me through an email link and a form that checks each field before sending. | High |
| FR-05 | The system shall let visitors switch between light and dark mode. | Medium |
| FR-06 | The system shall let visitors filter the projects by category. | Medium |
| FR-07 | The system shall show a list of my skills. | High |
| FR-08 | The system shall show my certificates, each with a link to verify it. | Medium |

## Table 2. Non-functional requirements

| ID | Quality | Requirement |
|---|---|---|
| NFR-01 | Usability | The system shall fit screens from 360 to 1920 pixels wide, with no sideways scrolling. |
| NFR-02 | Performance | The system shall load in less than 3 seconds on a 4G connection. |
| NFR-03 | Compatibility | The system shall work in the latest versions of Chrome, Edge, Firefox and Safari. |
| NFR-04 | Accessibility | The system shall have alt text on every meaningful image, and a contrast of at least 4.5:1 for normal text. |

## Out of scope

The site has no user accounts, database, admin panel or server code of its own.

## Architecture and site map

![Top: code goes from VS Code to GitHub, then to Vercel, then to the visitor's browser. Bottom: the one-page website has six sections: Home, About, Projects, Certifications, Skills and Contact.](figures/figure-1-architecture-and-site-map.svg)

**Figure 1.** How the site gets from my computer to the visitor, and the sections of the site.

- **How it goes online:** I write the code in VS Code and push it to GitHub. Vercel builds the site from GitHub and puts it online. Visitors open it in their browser.
- **Site map:** The site is one page. Each menu link moves the visitor to one of the six sections.

## Wireframes

![Grey wireframes of the Home section side by side: desktop on the left and phone on the right.](figures/figure-2-wireframes.png)

**Figure 2.** Desktop (1920 × 1080) and mobile (360) wireframes of the Home section, created in Figma before coding.

The full-colour designs are in `docs/mockups`, in light and dark.
