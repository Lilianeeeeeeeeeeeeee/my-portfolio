# Test cases

Tests of the live site, https://lhyzldooma.vercel.app/, matched to the requirements in [requirements.md](requirements.md).

- **Date tested:** December 26, 2026
- **Version tested:** commit `cce2fb7`. GitHub shows that Vercel finished deploying it, and the live `favicon.ico`, the file changed in that commit, is identical to the one in the repo.
- **How:** automated browser tests with Playwright, axe-core for accessibility, and Lighthouse for speed. These ran on one Windows 11 computer. TC-08, TC-09 and TC-18 were done by hand.

**Result:** *Passed* means it worked in the test. *Partly passed* means some runs missed the target. *To do* means I still have to test it myself.

## Table 1. Functional test cases

| ID | Requirement | Steps | Expected result | Actual result | Result |
|---|---|---|---|---|---|
| TC-01 | FR-01 | Open the site. | My name, photo and introduction show. | All three show. | Passed |
| TC-02 | FR-02 | On a 1440 px screen, click each of the six menu links. | Each link goes to its section, and is highlighted. | All six links work. | Passed |
| TC-03 | FR-02 | On a 360 px screen, open the menu and tap each link. Open it again and press Escape. | The menu opens, and closes after a tap or Escape. | The menu opens with six links. Each tap goes to the section and closes it. Escape closes it. | Passed |
| TC-04 | FR-03 | Go to Projects. | At least three projects show, each with a description, an image and a link. | Three projects show, with all three parts. | Passed |
| TC-05 | FR-04 | Send the form empty. | An error shows under each field, and nothing is sent. | Three errors show, the cursor goes to Name, and nothing is sent. | Passed |
| TC-06 | FR-04 | Type `wrong-email` as the email, then send. | An email error shows, and nothing is sent. | "Enter a valid email address." shows, and nothing is sent. | Passed |
| TC-07 | FR-04 | Fill in the form correctly, then send. Formspree's reply was simulated, once as an error and once as a success. | An error message or a thank-you message shows. | The error message shows and keeps the typed text. The thank-you message shows after the success. | Passed |
| TC-08 | FR-04 | Send a real message from the live site. | The message arrives in my email. | The message arrived. | Passed |
| TC-09 | FR-04 | Click the Email button. | My email app opens with my address. | The email app opens with my address. | Passed |
| TC-10 | FR-05 | Click the theme button, reload the page, then click it again. | The theme changes, and is remembered after reloading. | It changes to dark, stays dark after reloading, and changes back to light. | Passed |
| TC-11 | FR-05 | Open the site for the first time on a device set to dark mode. | The site starts in dark mode. | It starts in dark mode. | Passed |
| TC-12 | FR-06 | Click All, Web, Design and School. | Only the projects in that category show. | All, Web and School show 3 projects. Design shows 2. These match the project list. | Passed |
| TC-13 | FR-07 | Go to Skills. | My skills show. | Three groups show, with 13 tags in total. | Passed |
| TC-14 | FR-08 | Go to Certifications and check each Verify link. | Three certificates show, and each link opens its certificate. | Three certificates show, and all three links respond (status 200). Seeing the certificate in a private window is not tested yet. | To do |

## Table 2. Non-functional test cases

| ID | Requirement | Steps | Expected result | Actual result | Result |
|---|---|---|---|---|---|
| TC-15 | NFR-01 | Open the site at 360, 576, 768, 992, 1200, 1440 and 1920 px. | No sideways scrolling. | None at any of the seven widths. | Passed |
| TC-16 | NFR-02 | Run Lighthouse for mobile, which imitates a slow 4G phone. | The site loads in less than 3 seconds. | The main content showed in 2.5 to 3.2 seconds. It was under 3 seconds in 5 of 8 runs (run 8 was 3.04). See Table 4. | Partly passed |
| TC-17 | NFR-03 | Repeat TC-01 to TC-07, TC-10 to TC-13 and TC-15 in different browsers. | Everything works in each browser. | Works in Chrome, Edge, Firefox and WebKit. See Table 3 and the note on Firefox. | Passed |
| TC-18 | NFR-03 | Open the site on a real iPhone and a real Android phone. Try the menu, dark mode and the project filter. | Everything works. | Everything works on both phones. | Passed |
| TC-19 | NFR-04 | Check the alt text of every image. | Meaningful images are described, and decorations have empty alt text. | All 36 images have an `alt`. The portrait and the logos are described. | Passed |
| TC-20 | NFR-04 | Measure the contrast of the text in light and dark mode, at 1440 and 360 px. | At least 4.5:1 for normal text and 3:1 for large text. | The lowest is 4.58:1 in light mode and 5:1 in dark mode. axe-core found no accessibility errors. | Passed |
| TC-21 | All | Check every link and image, and the browser console. | No broken links or images, and no errors. | Menu links, 8 outside links and all images respond. The site itself gave no console errors. | Passed |

## Table 3. Browsers

| Browser | Version | Result |
|---|---|---|
| Chrome (Chrome for Testing) | 161.0.8219.4 | Passed |
| Microsoft Edge | 159.0.4402.78 | Passed |
| Firefox (Playwright build) | 162.0.1 | Passed, see the note |
| WebKit (Playwright build) | 27.2 | Passed. This is the engine that Safari uses, but it is not Safari itself. |

**Note on Firefox:** While the test tool was simulating Formspree, 3 page loads failed: one script did not load, and two pages took longer than 30 seconds. Without the simulation, all 26 loads worked. The cause is most likely the test tool, but this is not proven.

## Table 4. Lighthouse for mobile

Lighthouse 13.9.1, 8 runs on the same computer: three first, then five more because the scores varied. Every run is listed.

| Run | Performance | Accessibility | Best Practices | SEO | Main content shown (LCP) | Ready to use (TTI) |
|---|---|---|---|---|---|---|
| 1 | 61 | 100 | 100 | 100 | 2.7 s | 6.3 s |
| 2 | 94 | 100 | 100 | 100 | 2.6 s | 2.8 s |
| 3 | 85 | 100 | 100 | 100 | 3.1 s | 3.1 s |
| 4 | 67 | 100 | 100 | 100 | 2.6 s | 3.7 s |
| 5 | 63 | 100 | 100 | 100 | 3.2 s | 3.9 s |
| 6 | 96 | 100 | 100 | 100 | 2.5 s | 2.5 s |
| 7 | 95 | 100 | 100 | 100 | 2.6 s | 2.7 s |
| 8 | 88 | 100 | 100 | 100 | 3.0 s | 3.0 s |
| **Middle value (median)** | **86.5** | **100** | **100** | **100** | **2.6 s** | **3.1 s** |

The Performance score changed a lot between runs. The low scores came from runs where scripts kept the processor busy for longer. In runs 2, 3 and 5, Lighthouse also warned that this computer was slower than it expects.

## Tests I must do myself

- [x] TC-08: send a real message with the form, and check that it arrives.
- [x] TC-09: click the Email button, and check that my email app opens.
- [ ] TC-14: open the three Verify links in a private window.
- [ ] TC-16: run https://pagespeed.web.dev/ on the live site, to compare the speed on a different computer.
- [x] TC-18: test on a real iPhone and a real Android phone.

## Screenshots

| File | What it shows |
|---|---|
| [desktop-home.png](screenshots/desktop-home.png) | Home on desktop, 1440 px |
| [desktop-full-page.png](screenshots/desktop-full-page.png) | The whole page on desktop |
| [phone-home.png](screenshots/phone-home.png) | Home at phone size, 360 px |
| [phone-full-page.png](screenshots/phone-full-page.png) | The whole page at phone size |
| [mobile-menu.png](screenshots/mobile-menu.png) | The open mobile menu |
| [project-filter.png](screenshots/project-filter.png) | The project filter set to Design |
| [dark-mode.png](screenshots/dark-mode.png) | Projects in dark mode |

The phone screenshots were taken in a browser set to phone size, not on a real phone.
