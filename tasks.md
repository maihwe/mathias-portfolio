# IHWE MATHIAS — Portfolio Implementation Plan

The [requirements](requirements.md) define what to deliver. The approved [design](design.md) defines the layout, visual style, and navigation. Build the portfolio as a single page with HTML, CSS, and JavaScript.

## 1. Prepare content

- [x] Save the project requirements and agree on the design.
- [x] Prepare the portrait at `assets/images/profile.jpg` and the designated CV at `assets/documents/mathias-cv.pdf`. The revised résumé is saved separately for review.
- [x] Write the home introduction and About section around the Learn2Earn fellowship, the transition from community health and IT, and interests in backend development and AI.
- [x] Confirm which skills can be demonstrated across the six categories in the requirements. Label foundational knowledge and tie skills to examples where possible.
- [x] Select at least three completed projects with working public GitHub repositories. For each, gather a preview, problem, solution, features, technologies, ownership or team contribution, and a demo URL where available. Label any ongoing projects accurately.
- [x] Confirm the education, training, and experience entries against the available records. Check certification titles, issuers, and any available dates and verification links. Describe individual courses as coursework where applicable.
- [x] Add the résumé contact details and verify the GitHub profile and featured repository links.
- [ ] Confirm the contact details for publication and open the LinkedIn profile in a regular browser. The LinkedIn link matches the résumé and the automated request returned HTTP 999.

The featured repositories are Financial Tracker, E-Commerce Backend, and Mystery Island. Their previews use examples from the project documentation.

## 2. Build the page structure

- [x] Create `index.html`, `css/style.css`, and `js/script.js`. Store project previews in `assets/images/projects/` and any icons in `assets/icons/`. Use relative asset URLs so the page also works at a GitHub Pages repository path.
- [x] Set the page title, description, document language, and viewport metadata. Add a skip link, semantic header, navigation, main content, and footer.
- [x] Add the eight navigation links in order for Home, About, Skills, Projects, Experience, Education, Certifications, and Contact. Place the résumé block between Certifications and Contact.
- [x] Build the hero with the full name, role, introduction, portrait, project button, CV button, and profile links. Point **View projects** to the Projects section and both **Download CV** buttons to `assets/documents/mathias-cv.pdf`.
- [x] Add the verified content to each section. Use descriptive headings and image alternative text. Set email and phone links to use `mailto:` and `tel:`.

## 3. Apply the approved design

- [x] Add the off-white and teal palette, Instrument Sans with a system fallback, system monospace for technology labels, and consistent spacing and focus styles.
- [x] Use the single-column layout on phones. Switch the project and skills grids to two columns at 40rem and three at 64rem. At 64rem, place the portrait beside the introduction and show the full navigation inline.
- [x] Style the project cards with a consistent preview area and load the hero portrait with the main content. For future screenshot previews below the fold, optimize the files, supply dimensions, and lazy-load them.
- [x] Set anchor offsets for the sticky header. Keep transitions brief and respect the reduced-motion preference.

## 4. Implement mobile navigation

- [x] Add a labeled **Menu** button below 64rem that toggles the navigation and exposes its expanded state.
- [x] Close the menu on Escape and return focus to the toggle. When a visitor selects a section, close the menu and move focus to the destination. Verify the state when resizing between mobile and desktop.
- [x] Keep section links available when JavaScript is disabled.

## 5. Test locally

- [x] Serve the site over HTTP with a local static server. Check the layout at 320px, common phone and tablet sizes, and desktop widths. Resize across both breakpoints and check for horizontal overflow and obscured headings.
- [x] Use a keyboard to test the skip link, focus indicators, section links, and mobile menu. Check headings, image alternative text, contrast, touch targets, and the reduced-motion and JavaScript-disabled behaviors.
- [x] Test every navigation destination, both CV download buttons, contact link targets, and each featured repository. Verify the downloaded PDF, confirm the project previews match their documentation, and check for missing assets or JavaScript errors.
- [x] Write `README.md` with local preview instructions and how to update projects, contact details, and the CV. Add a `.gitignore` for local development artifacts.

The site passed Chrome checks at eight viewport widths from 320px to 1440px, including both breakpoints, and both CV buttons downloaded the original PDF.

## 6. Publish and verify

- [ ] Create or connect the GitHub repository and push the website source and public assets. Check the repository contents for private material and credentials before pushing.
- [ ] Configure GitHub Pages to deploy from the repository's default branch and root folder. Verify that the published site loads over HTTPS at the URL GitHub provides.
- [ ] Repeat the navigation, image, CV download, project, and contact checks on the public URL. Test the live layout on desktop and mobile.
- [ ] Add the verified website URL to the GitHub repository and README. Check the finished site against the [acceptance criteria](requirements.md#12-acceptance-criteria).
