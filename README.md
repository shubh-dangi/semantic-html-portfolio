# Semantic HTML Portfolio

I'm Shubham Dangi. I built this single-page portfolio for my Full Stack Web Development Internship at CodeSprint Labs. It uses semantic HTML, CSS Flexbox and Grid, and plain JavaScript for the mobile menu, saved theme and contact form.

## Local preview

Open [index.html](index.html) in a browser. No installation or local server is required.

## Day 4 demo

[![Day 4 walkthrough showing dark mode, mobile navigation and contact form validation](screenshots/day-4-walkthrough.gif)](screenshots/day-4-form-validation.webm)

[Watch the full 1080p recording](screenshots/day-4-form-validation.webm).

## Screenshots

The screenshots show the Day 4 portfolio. The portrait uses the compressed WebP from the Day 3 review.

### Desktop

The 1440px view shows the navbar, profile and project links in light mode.

![Desktop navigation and profile at 1440 pixels](screenshots/desktop.webp)

<details>
<summary>Full desktop page from navigation to footer</summary>

![Desktop portfolio with all six sections and the footer](screenshots/desktop-full.webp)

</details>

### Mobile

At 390px, the button opens and closes the navigation. The full page shows the single-column layout.

<img src="screenshots/mobile.webp" width="45%" alt="Mobile home screen with the menu closed"> <img src="screenshots/mobile-menu.webp" width="45%" alt="Mobile navigation with all six links visible">

<details>
<summary>Full mobile page from navigation to footer</summary>

<img src="screenshots/mobile-full.webp" width="390" alt="Full mobile portfolio with single-column skills and projects">

</details>

### Dark mode

The dark theme uses a charcoal background and bronze accents. The sun icon switches back to light mode.

![Dark mode on desktop](screenshots/desktop-dark.webp)

<img src="screenshots/mobile-dark.webp" width="390" alt="Dark mode on mobile with the sun icon at the top right">

### Form validation

The first screenshot shows the inline errors for empty fields. The second shows the confirmation after valid details are entered.

![Contact form with an error under each empty field](screenshots/form-errors.webp)

![Contact form confirmation below the Send Message button](screenshots/form-success.webp)

### Commit history

[View the latest history on GitHub](https://github.com/shubh-dangi/semantic-html-portfolio/commits/main/).

![Original GitHub screenshot of the Day 4 commit history](screenshots/github-commit-history.png)

## Page structure

- `<header>` and `<nav>` contain my name and the navigation links.
- `<main>` contains six `<section>` elements.
- Each `<article>` describes my contribution to one project.
- `<footer>` contains the copyright notice and links.

## Steps completed

1. Built the HTML5 page and added a page title.
2. Created the header and navigation bar.
3. Added a hero section with my name, role and location.
4. Wrote the About Me section and listed my skills.
5. Added project descriptions for FlowSync AI, SpendX, Brightloop and Assetrix.
6. Added my degree, college and expected graduation year.
7. Built a contact form with required fields for name, email and message.
8. Added GitHub, LinkedIn and Back to Top links to the footer.
9. Moved the Contact link into the navigation list.
10. Linked each navigation item to its section on the page.
11. Added a GitHub link to each project.
12. Created a CSS file and linked it to the HTML page.
13. Styled the navigation bar and hero section.
14. Added a scrolling skills strip below the hero section.
15. Styled the About Me section and skills list.
16. Arranged the project cards in two columns.
17. Styled the Education section and contact form.
18. Styled the footer and Back to Top link.
19. Added smooth scrolling and hover effects.
20. Adjusted the layout for phones and tablets.
21. Used Flexbox for navigation and Grid for Skills and Projects.
22. Added a portrait with alt text and used Space Grotesk and Caveat from Google Fonts.
23. Added a collapsible navigation menu below 600 pixels.
24. Added live demos for [FlowSync AI](https://flowsyncai30.vercel.app/), [SpendX](https://spend-x-seven.vercel.app/), [Brightloop](https://brightloop-chi.vercel.app/) and [Assetrix](https://assetrix-nu.vercel.app/).

## Day 4 JavaScript

- The mobile menu opens and closes below 600 pixels.
- The moon and sun button saves the theme in `localStorage`.
- The contact form shows an error under each invalid field. It requires a name, a valid email and a message with at least 20 characters.
- The form shows a summary under the button after every attempt. Valid details show a confirmation. This demo does not send messages.

### Quick checks

1. On mobile, tap the menu button to open and close the links.
2. Switch the theme, then refresh the page to check that it stays saved.
3. Submit the form empty, then try an invalid email and a short message.
4. Enter a name, use `demo@example.com` and enter a message at least 20 characters long. Submit again to see the confirmation.
