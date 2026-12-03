# IHWE MATHIAS — Portfolio Design

Draft for review · Version 1.0

## Visual direction

Use a warm off-white background, white project cards, dark teal links and buttons, and generous spacing. The profile photo brings color to the opening section. Project screenshots, terminal captures, and API previews show the work throughout the page.

| Element | Design |
| --- | --- |
| Page background | Warm off-white `#F8F7F2` |
| Cards and menu | White `#FFFFFF` |
| Main text | Dark charcoal `#152426` |
| Secondary text | Slate `#465859` |
| Links and primary buttons | Deep teal `#145B53` with white text on filled buttons |
| Hover | Darker teal `#104740` |
| Control borders | Slate green `#788782` |
| Decorative rules | Pale gray-green `#D3DAD5` |

Use **Instrument Sans** for headings, navigation, and body text. Use a system monospace font for technology labels and any terminal examples. Set body text to at least 1rem with approximately 1.6 line height. Scale the name from about 2.5rem on phones to 4rem on desktop. Keep prose to about 65 characters per line.

Center the content in a container up to 72rem wide. Use side gutters of 1.25rem on phones and 2rem on larger screens. Space sections about 3.5rem apart on phones and 5rem apart on desktop. Use restrained borders and slightly rounded corners on cards, controls, and photos.

## Home and navigation

Use `Ihwe Mathias` as the header wordmark and **Ihwe Ade Mathias** as the main heading. The proposed title is **Software Engineering Fellow**, which matches the Learn2Earn résumé entry.

> I’m a software engineering fellow at Learn2Earn. I’ve built command-line tools in Go and Bash, and I’m developing my web development skills with an interest in backend engineering and AI.

Place **View projects** first as a filled button, with **Download CV** next as an outlined button. Put GitHub and LinkedIn below the buttons as text links. On larger screens, place the portrait to the right of this content. Below the desktop breakpoint, place it beneath the actions. Use `assets/images/profile.jpg` and preserve its proportions.

Use a sticky header with the wordmark and the eight links from the requirements in order. Below 64rem, show the wordmark and a labeled **Menu** button. Open the menu directly below the header with the links stacked vertically. Each link goes to its section on the same page.

```text
Desktop                                 Phone
┌─────────────────────────────────┐     ┌────────────────────┐
│ Wordmark           Section links│     │ Wordmark      Menu │
├──────────────────────┬──────────┤     ├────────────────────┤
│ Ihwe Ade Mathias     │          │     │ Ihwe Ade Mathias   │
│ Role and intro       │  Photo   │     │ Role and intro     │
│ View projects  CV    │          │     │ View projects      │
│ GitHub  LinkedIn     │          │     │ Download CV        │
├──────────────────────┴──────────┤     │ GitHub  LinkedIn   │
│ About                           │     │ Photo              │
│ Skills                          │     ├────────────────────┤
│ Projects                        │     │ About              │
└─────────────────────────────────┘     └────────────────────┘
```

## Section layout

| Section | Layout and content |
| --- | --- |
| Home | Name, role, introduction, portrait, project and CV buttons, and profile links. |
| About | Two or three short paragraphs about the path from community health and IT into software development, current training, and interests in backend engineering and AI. |
| Skills | Six groups for programming languages, frontend, backend, databases, development tools, and DevOps foundations. Display verified skills as text and mark foundational knowledge where applicable. |
| Projects | Cards with a preview, title, problem and solution, key features, technologies, and repository link. Identify personal work or describe the contribution to a team project. Include a live demo link when one is available. |
| Experience | Dated entries with role, organization or location, and concise accomplishments. Lead with relevant software training and practical work, then present transferable healthcare experience. |
| Education | A dated list with qualification or programme, institution, and completion period where known. |
| Certifications | A compact list of verified credential titles and issuers, with issue dates and verification links where available. |
| Résumé | A short block with a **Download CV** button linking to `assets/documents/mathias-cv.pdf`, the same destination as the hero button. |
| Contact | A list of the professional email address, phone number, GitHub, and LinkedIn. Make the email and phone actionable links. |

Use a consistent preview area across project cards. Fit interface screenshots and terminal captures within that area so the relevant content stays visible. The first release calls for at least three completed projects with working repositories. Confirm the featured projects, screenshots, and contribution details before filling the cards.

## Responsive layout

| Viewport | Navigation | Home | Project and skill grids |
| --- | --- | --- | --- |
| Under 40rem | Menu button | Stacked content and portrait | One column |
| 40rem to under 64rem | Menu button | Stacked content and portrait | Two columns |
| 64rem and above | Inline section links | Introduction and portrait side by side | Three columns |

Allow buttons to wrap and stack on narrow phones. Keep project cards, education entries, and contact links within the viewport at 320px. Set the portrait to a maximum width of about 20rem on desktop and 14rem on phones.

## Accessibility and motion

- Use one main heading, descriptive section headings, landmarks, and a keyboard-visible skip link. Offset section anchors from the sticky header.
- Keep a visible focus indicator on links, buttons, and the menu toggle. Give major touch targets at least 44px of height. Underline text links when they appear within prose.
- Expose the menu's expanded state. Support Escape to close it and return focus to the toggle. Close it upon section selection and move focus to that section. Keep section links available when JavaScript is unavailable.
- Give the portrait and meaningful project images descriptive alternative text. Load the opening portrait promptly and lazy-load project previews below the fold.
- Use brief hover and focus transitions. Respect reduced-motion preferences and keep all content visible on page load.
- The proposed palette gives main body text 14.92:1 contrast on the page background, secondary text 6.99:1, and white button text 7.92:1 on deep teal.

Review the light palette, typography, and portrait placement before moving to the implementation plan in `tasks.md`.
