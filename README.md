# Royal Heating & Cooling | HVAC Website Portfolio

A six-page residential HVAC website built for a class assignment and designed as a portfolio example for small service businesses. It uses HTML, CSS, and vanilla JavaScript with no build dependencies.

## From WME Home Remodeling to HVAC

I designed **WME Home Remodeling** in Squarespace. For this project, I carried over its simple navigation, photo-led portfolio, and two-column contact page. I adapted those ideas to a blue-and-gray palette, separate pages for heating and cooling content, and a responsive estimate form.

The [Royal Heating & Cooling website](https://www.royalheatingandcooling.com/) was the intended source for current company information. Cloud network access blocked the site during development, so the service copy describes common residential HVAC work. The project images are illustrative and the testimonials are labeled fictional.

## AI-assisted development

I used Codex to turn the class requirements and my WME screenshots into a working static website. AI assisted with page structure, responsive CSS, form behavior, and browser testing. AI-generated HVAC imagery illustrates central air, furnace, and ductless projects.

Chromium checks covered all six pages at four viewport widths, 18 internal destinations, mobile menu behavior, email validation, keyboard operation of the budget slider, and the submission confirmation.

## Contact form

The [Contact page](contact.html) uses CSS Grid, linked labels, fieldsets and legends, a service dropdown, an equipment datalist, and a live budget display. The keyboard shortcut targets the name field, and focus moves to the confirmation after submission. The demo validates input and confirms submission in the browser without sending or storing inquiries.

## Version control and CI/CD

The verified site was committed and pushed to the GitHub repository’s `main` branch. Browser checks were run manually. An automated workflow is not configured.

A CI/CD pipeline for this static site would run HTML and JavaScript checks, verify internal links, and test the contact form on pull requests. After those checks pass on `main`, GitHub Actions could deploy the static files to GitHub Pages. The repository needs Pages enabled and a configured workflow before deployment becomes automatic.

## Run locally

Open [index.html](index.html) in a browser, or run the following from the project folder and visit `http://localhost:3000`.

```sh
python3 -m http.server 3000
```
