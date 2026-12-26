# Issues log

Real problems found while building the site. These will be used for Table 8 in the documentation.

| # | Date | Problem | Cause | Solution |
|---|---|---|---|---|
| 1 | 2026-12-26 | The project was named `temp-nuxt` in `package.json` and `package-lock.json`. | The starter name was not changed after the project was created. | Renamed it to `my-portfolio` in both files. |
| 2 | 2026-12-26 | On 1920 px screens, one line in the About section broke at a different word than in the Figma design. | The browser measures text slightly wider than Figma, so the last word did not fit. | Gave the text 6 px more room on large screens (`2xl:-mr-1.5`). |
| 3 | 2026-12-26 | The white background behind the Sololearn logo was missing on the certificate cards. | The project removes Tailwind's own colours, so the class `bg-white` did nothing. | Used the exact colour instead: `bg-[#FFFFFF]`. |
| 4 | 2026-12-26 | The blue seal on the certificate cards looked smaller than in the Figma design. | A CSS border is drawn inside the circle, but Figma draws it outside. | Replaced the border with a ring (`ring-4`), which is drawn outside. |
