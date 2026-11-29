# Integrate Therapy

![HTML](./tech/html.png) ![CSS](./tech/css.png) ![TypeScript](./tech/typescript.png) ![React](./tech/react.png) ![Next.js](./tech/next.png) ![ESLint](./tech/eslint.png) ![Claude](./tech/claude.png) ![VS Code](./tech/vscode.png) ![Vercel](./tech/vercel.png)

## Introduction

Integrate Therapy is a professional psychotherapy website created to provide an accessible and trustworthy online presence for a private practice. The aim was to give prospective clients a clear understanding of the services offered, provide answers to common questions, and make it simple to get in touch. By building a dedicated space online, the project ensures that people looking for therapy can find reliable information quickly and feel confident in reaching out.

The site achieves this by presenting clear, structured content tailored to adults who may be considering therapy for the first time or looking to continue their therapeutic journey. Visitors can learn about the therapist, understand fees and cancellation policies, explore answers to FAQs, and submit enquiries directly through a built-in form. The website is designed to reassure and inform, offering an approachable entry point to therapy both online and in person.

This project represents the first web application I ever developed. It began as a simple static site built with just HTML and CSS, later incorporating small amounts of JavaScript for interactivity. Over time, the interface and structure were improved, and the project was rebuilt using React and TypeScript, and later migrated to Next.js. With each stage, I refined the UI, improved performance, and introduced reusable components, transforming the site into a more modern, scalable application.

The result is more than just an informational site — it’s a resource designed with care for accessibility, clarity, and professionalism. It reflects both the values of Integrate Therapy and my own growth as a developer, combining a meaningful real-world application with the opportunity to continually expand and improve my technical skills.

You can view the website [here](https://integratetherapy.co.uk).

![Integrate Therapy website on various devices](documentation/amiresponsive.png)

## User Experience

### User stories

- **As a user, I want to easily see what services are offered (online therapy, face-to-face sessions, specialisms) so I can decide if they fit my needs.**
- **As a user, I want to find pricing information so I know how much sessions will cost before reaching out.**
- **As a user, I want to read about the therapy approach and methods so I can feel reassured it aligns with my expectations.**
- **As a user, I want to see the location and directions for in-person sessions so I can easily find the office.**
- **As a user, I want a contact form or email link so I can quickly get in touch to ask questions or book.**
- **As a user, I want a phone number so I can call or message directly.**
- **As a user, I want to know if online sessions are available so I can consider remote therapy.**
- **As a user, I want the website to be mobile-friendly so I can browse easily on my phone.**
- **As a user, I want accessible text and navigation (contrast, font sizes, ARIA labels) so the site is usable for everyone.**
- **As a user, I want to view testimonials so I can build confidence in the practice.**
- **As a user, I want an FAQ section so I can quickly find answers to common questions.**
- **As a user, I want the site to load quickly.**

### Design

#### Overall feel

The Integrate Therapy website embraces a calm, modern, and inviting aesthetic designed to foster trust and clarity. Its clean layouts, soothing palette, and approachable typography create a sense of warmth without sacrificing professionalism, while clear navigation and visual hierarchy gently guide users through the information. The design prioritises responsiveness and accessibility, ensuring the experience feels consistent and inclusive across all devices. More than just an informational site, it serves as a supportive bridge - encouraging visitors to feel safe, understood, and confident in taking the next step toward therapy.

#### Colour palette

![Integrate Therapy colour palette](documentation/colourpalette.png)

This colour palette works well for the website because the combination of bright and deep blues conveys trust, calmness, and professionalism, while the light grey and white backgrounds keep the design clean and approachable, and the subtle accent shades provide clarity and visual hierarchy without overwhelming the user.

Text and interactive elements are chosen to meet WCAG AA contrast: buttons use the mid blue (`#325aff`, 5.2:1 against white text) with the deep navy (`#0f0094`) on hover, focus outlines use the mid blue, and the lighter blue is reserved for decorative details such as the tick marks and the active testimonial dot.

#### Typography

Open Sans is used for body text, while Lora is used for headings. This combination was a deliberate choice to create a calm, professional, and approachable aesthetic. Open Sans provides clean, highly readable text for comfortable reading, and Lora adds elegance and visual distinction to headings, helping guide the user’s attention while reinforcing a sense of trust and credibility throughout the site.

Both fonts are self-hosted through `next/font`: they are downloaded at build time and served from the site itself, so pages render without waiting on a third-party stylesheet and visitors' browsers never contact Google.

#### Wireframes

All Wireframes were designed for larger screens such as laptops or computers; for medium sized screens such as tablets or large phones; and for small screens down to the smallest phone display. The wireframes were made with desktop and mobile views and can be viewed here:

- Home page desktop:

![Home page desktop wireframe](documentation/homedesktop.jpg) <br>

- Home page mobile:

![Home page mobile wireframe](documentation/homemobile.jpg) <br>

- About page desktop:

![About page desktop wireframe](documentation/aboutdesktop.jpg) <br>

- About page mobile:

![About page mobile wireframe](documentation/aboutmobile.jpg) <br>

- Training section desktop (now part of the About page):

![Training section desktop wireframe](documentation/trainingdesktop.jpg) <br>

- Training section mobile (now part of the About page):

![Training section mobile wireframe](documentation/trainingmobile.jpg) <br>

- Services page desktop:

![Services page desktop wireframe](documentation/servicesdesktop.jpg) <br>

- Services page mobile:

![Services page mobile wireframe](documentation/servicesmobile.jpg) <br>

- FAQ page desktop:

![FAQ page desktop wireframe](documentation/faqdesktop.jpg) <br>

- FAQ page mobile:

![FAQ page mobile wireframe](documentation/faqmobile.jpg) <br>

- Contact page desktop:

![Contact page desktop wireframe](documentation/contactdesktop.jpg) <br>

- Contact page mobile:

![Contact page mobile wireframe](documentation/contactmobile.jpg) <br>

The wireframes do not fully correspond with the end product due to multiple changes made throughout the production phase.

## Features

### Current features

> The screenshots in this section were taken in September 2025, before the move to Next.js and the later accessibility updates, so some details differ from the live site — most visibly the button colour, the footer's legal links and the address on the Contact page.

- The application is designed using Responsive Design and is fully responsive on all devices.

- The company logo exists on the navbar of every page, and the logo and site name link back to the home page:

![Company logo](documentation/logo.png)

- All buttons have a hover effect that produces a ripple-like animation to recolour the button:

![Hover effect](documentation/buttonhovereffect.png) <br>

- The navbar exists on every page. The current page is highlighted with a subtle border and darkened text, on both the desktop menu and the mobile dropdown, and is announced to screen readers. There are menu links on a large screen and a hamburger with a dropdown menu on smaller screens; pressing Escape closes the dropdown:

![Desktop navbar](documentation/navbardesktop.png) <br>
![Active link compared with inactive ones on navbar](documentation/activepage.png) <br>
![Mobile navbar](documentation/navbarmobile.png) <br>
![Dropdown menu for mobile view](documentation/dropdownmenu.png) <br>

- The footer exists on every page. The footer menu is aligned horizontally on desktops and vertically on mobiles, and links to the Privacy Policy, Terms & Conditions and Cookie Policy:

![Desktop footer](documentation/footerdesktop.png) <br>
![Mobile footer](documentation/footermobile.png) <br>

- The homepage is thoughtfully structured to guide visitors through a calm and welcoming experience. It begins with a Hero Section that introduces the practice, followed by a Welcome Block that offers a brief overview of services. Next, a full-width background image adds a moment of calm between sections. The page concludes with a Testimonials Section, featuring client feedback to build trust and credibility. The testimonials rotate every 15 seconds and can be browsed with the previous/next arrows or the dots; choosing one restarts the timer so it stays on screen for the full interval. Throughout, the design emphasises tranquility and professionalism, with images and layout choices that evoke a sense of peace and approachability:

![Hero](documentation/hero.png) <br>
![Welcome block](documentation/welcomeblock.png) <br>
![Child bursting a bubble](documentation/childbackground.png) <br>
![Testimonials](documentation/testimonials.png) <br>

- The About page is designed to provide visitors with a comprehensive understanding of the therapist's qualifications and personal approach. It begins with an About Me section, offering insights into the therapist's background and therapeutic philosophy. Following this, a Training and Qualifications section details the therapist's professional training, including Schema Therapy, Psychodynamic Therapy, and membership with the British Association for Counselling and Psychotherapy (MBACP), with buttons leading to the Services and Contact pages. A full-width background image follows, and the page concludes with a Personal Interests section with photos of the therapist's hobbies, providing a glimpse into their personal life and fostering a sense of connection with potential clients:

![About me section](documentation/aboutme.png) <br>
![Training section](documentation/trainingsection.png) <br>
![Child reading a book laughing](documentation/childtrainingbackground.png) <br>
![Personal interests section](documentation/interests.png) <br>

- The Services page lists the 30 areas the therapist can help with, from anxiety and depression to life transitions and identity, each introduced with an animated tick mark. Buttons lead to the FAQ and Contact pages, and the page concludes with a welcoming image:

![Services offered](documentation/services.png) <br>
![Services background image](documentation/servicesbackground.png) <br>

- The FAQ page provides a structured list of frequently asked questions to help visitors quickly find answers about therapy services, booking, and practical details. The questions are also published as FAQ structured data, so search engines can show them directly in results:

![FAQ sample](documentation/faq.png) <br>
![FAQ buttons](documentation/faqbuttons.png) <br>

- The Contact page provides all essential information for prospective clients. It begins with the therapist’s contact details — email, mobile, the practice address and office hours — followed by important practical information including fees and the cancellation policy. Next, an enquiries section allows users to submit messages directly through a contact form, and the page concludes with an embedded Google Map, displaying the exact location of the therapist’s office for easy navigation. The layout is clean and user-friendly, emphasizing clarity and accessibility while maintaining the website’s calm and professional aesthetic:

![Contact details](documentation/contactdetails.png) <br>
![Fees & cancellation policy cards](documentation/fees.png) <br>
![Enquiries form](documentation/enquiries.png) <br>
![Google maps embed](documentation/googlemaps.png) <br>

- The enquiries form is sent to the practice by [Formspree](https://formspree.io/). Each field explains its rules in a hint underneath:
  - Full name: required, up to 100 characters.
  - Contact number: optional, 7–20 characters of digits, spaces, `+`, `-` or brackets.
  - Email: required, a valid email address up to 254 characters.
  - Enquiry: required, 10–300 characters.
  - A hidden "honeypot" field catches spam bots: Formspree discards any submission where it has been filled in. People and screen readers never see it.

- Legal pages: a Privacy Policy, Terms & Conditions and a Cookie Policy, linked from the footer of every page.

- A custom 404 page shows a centred card over a background image with a link back to the home page.

- Accessibility:
  - A "Skip to main content" link is the first thing keyboard users reach on every page.
  - Buttons, links and focus outlines meet WCAG AA colour contrast.
  - Animations (the button ripple, the tick marks, the testimonial fade and smooth scrolling) are switched off for visitors whose device is set to reduce motion.
  - Links are named by their visible text, so voice-control users can say what they see; icon-only buttons have descriptive labels.
  - Each page has a single `<h1>` with headings in order, and sections are named by their headings.
  - The FAQ is a single description list, and form fields are linked to their hints.

- Search engines and sharing:
  - Every page has its own title, description and canonical URL.
  - Open Graph and Twitter tags give every page a link preview with a 1200×630 image.
  - `sitemap.xml`, `robots.txt` and a web manifest are generated from the app.
  - Structured data describes the practice (address, opening hours, contact details) on the Contact page and the questions on the FAQ page.

- Security: the site sends security headers on every response (set in `next.config.ts`): it can't be embedded in other sites' frames, the browser is told not to guess file types, referrer information is limited, camera/microphone/location access is disabled, and the framework isn't advertised. A Content-Security-Policy is included in report-only mode, so browsers report anything outside its allowlist without blocking it.

### Future features

- Blog Section – A dedicated blog where the admin can create and publish posts, providing valuable mental health insights, therapy tips, and updates for visitors. This feature will allow the practice to engage with clients more dynamically and share expertise beyond static pages.

## Technologies used

### Languages

- HTML5
- CSS3
- TypeScript

### Frameworks, libraries and programs used

- [Next.js](https://nextjs.org/) used as the React framework, providing file-based routing (App Router), static pre-rendering, image optimisation, metadata and self-hosted fonts.
- [React](https://react.dev/) used to build the user interface from reusable components.
- [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) used for automated testing.
- [ESLint](https://eslint.org/) (with the Next.js rules) used to catch code problems.
- [Prettier](https://prettier.io/) used to keep code formatting consistent.
- A custom SVG sprite (`public/integratesprite.svg`) used for the icons: the menu button, the testimonial quotation marks and the previous/next arrows.
- [Coolors](https://coolors.co/) used to display colour palette used on the website.
- [Google Fonts](https://fonts.google.com/) used as the source of the 'Lora' and 'Open Sans' fonts, which are self-hosted via `next/font`.
- [Google Maps](https://www.google.co.uk/maps) used to import business location to the contact page.
- [GitHub](https://github.com/) used to host the repository, manage version control, and collaborate on project development.
- [Vercel](https://vercel.com/) used to deploy and host the website.
- [VS Code](https://code.visualstudio.com/) used as the code editor/IDE to develop the project.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) used for performance review.
- [Am I Responsive](https://amiresponsive.co.uk/) used to display website on the most common devices.
- [Photoshop](https://www.adobe.com/uk/products/photoshop/) used to resize photos.
- [Block-element-modifier naming convention](https://www.geeksforgeeks.org/understanding-the-css-bem-convention/) used for naming CSS classes.
- [Formspree](https://formspree.io/) used in the enquiries form to provide a backend, enabling efficient routing of email enquiries directly to the business owner.
- [ChatGPT](https://chat.openai.com/) used to verify code.
- [Claude](https://claude.ai/) used to review, test and improve code.
- [Unsplash](https://unsplash.com/) used to obtain pictures.
- [Pexels](https://www.pexels.com/) used to obtain pictures.
- [Cloudconvert](https://cloudconvert.com/) used to convert images to webp format.
- [Favicon.io](https://favicon.io/) used to generate favicon.

### Project structure

| Folder        | Contents                                                                                              |
| ------------- | ----------------------------------------------------------------------------------------------------- |
| `app/`        | One folder per page (`page.tsx`), plus the shared layout, 404 page, sitemap, robots and web manifest. |
| `components/` | Reusable UI components such as the navbar, footer, buttons, contact form and testimonials.           |
| `data/`       | Page content: FAQs, services, testimonials, hobbies and the navigation links.                          |
| `lib/`        | `siteConfig.ts` (practice details) and `metadata.ts` (page titles, descriptions and link previews).   |
| `hooks/`      | `useRipple`, the hover ripple shared by both button components.                                       |
| `styles/`     | `styles.css` and `normalize.css`.                                                                     |
| `public/`     | Images, icons and the SVG icon sprite.                                                                |
| `__mocks__/`  | Test stand-ins for `next/image` and `next/font`.                                                      |

### Updating practice details

The fee, session and assessment lengths, cancellation notice, address, office hours, email and phone number all live in `lib/siteConfig.ts`. Changing a value there updates every page that mentions it — the Contact page, the Terms & Conditions, the FAQ answers and the structured data for search engines — so they can never contradict each other. The one exception is the Google Maps embed on the Contact page, whose link must be regenerated from Google Maps if the practice moves.

## Testing

### Validator testing

I used the following tools to check my code:

- [CSS validator](https://jigsaw.w3.org/css-validator/) - to check and validate CSS syntax.
- [ESLint](https://eslint.org/) (`npm run lint`) – to check for code issues in React + TypeScript, including the Next.js rules.
- [Prettier](https://prettier.io/) (`npm run format:check`) – to check that every file follows the same formatting.
- [TypeScript Compiler](https://www.typescriptlang.org/) (`npx tsc --noEmit`) – to validate type safety across the codebase.

### Testing User Stories from (UX) section

- **As a user, I want to easily see what services are offered (online therapy, face-to-face sessions, specialisms) so I can decide if they fit my needs.** <br>
  → The site has a dedicated services section that clearly lists what is available on the Services page.
  → Some questions may be answered about the service on the FAQ page.

- **As a user, I want to find pricing information so I know how much sessions will cost before reaching out.** <br>
  → Pricing is displayed transparently on the Contact page, in the FAQ and in the Terms & Conditions.

- **As a user, I want to read about the therapy approach and methods so I can feel reassured it aligns with my expectations.** <br>
  → The site provides an explanation of the therapeutic style and philosophy in simple language on the About page.

- **As a user, I want to see the location and directions for in-person sessions so I can easily find the office.** <br>
  → The Contact page shows the practice address and office hours, with an embedded map below.

- **As a user, I want a contact form or email link so I can quickly get in touch to ask questions or book.** <br>
  → A simple contact form allows direct communication on the Contact page.
  → There is an email that could be emailed directly for queries also on the Contact page.

- **As a user, I want a phone number so I can call or message directly.** <br>
  → The phone number contact is clearly visible on the Contact page.

- **As a user, I want to know if online sessions are available so I can consider remote therapy.** <br>
  → The FAQ page highlights that online sessions are offered.

- **As a user, I want the website to be mobile-friendly so I can browse easily on my phone.** <br>
  → The site uses responsive design so it works well on all screen sizes.

- **As a user, I want accessible text and navigation (contrast, font sizes, ARIA labels) so the site is usable for everyone.** <br>
  → Text, buttons and focus outlines meet WCAG AA contrast, and form hints are a readable size.
  → A skip link, the current page announced in the navigation, links named by their visible text and Escape to close the mobile menu support keyboard, screen-reader and voice-control users.
  → Animations are switched off for visitors who have asked their device to reduce motion.

- **As a user, I want to view testimonials so I can build confidence in the practice.** <br>
  → A testimonials section shares positive experiences of past clients on the Home page.

- **As a user, I want an FAQ section so I can quickly find answers to common questions.** <br>
  → A dedicated FAQ page addresses common concerns like process, confidentiality, and payment.

- **As a user, I want the site to load quickly.** <br>
  → Pages are pre-rendered as static HTML by Next.js, images are resized and lazy-loaded by `next/image`, the large background images are compressed, and the fonts are served from the site itself.

### Personal testing

- Samsung Galaxy S9
  - Samsung Internet
  - Microsoft Edge
  - Mozilla Firefox
  - Google Chrome
- iPhone 6
  - Safari
- iPhone SE
  - Safari
  - Google Chrome
- iPhone 12 Mini
  - Safari
- iPhone 14
  - Safari
- iPad 11" Pro
  - Safari
- Aorus 7
  - Google Chrome
  - Mozilla Firefox
  - Microsoft Edge
  - Opera
  - Brave

### Lighthouse testing

Lighthouse was a helpful tool for checking where the website was experiencing the most issues.

> These results are from September 2025, before the move to Next.js, the self-hosted fonts, the image compression and the contrast fixes. They will be updated with a fresh run.

- Home page (Desktop / Mobile): <br>

![Home page lighthouse test for desktop](documentation/home-lighthouse-desktop.png)
![Home page lighthouse test for mobile](documentation/home-lighthouse-mobile.png)

- About page (Desktop / Mobile): <br>

![About page lighthouse test for desktop](documentation/about-lighthouse-desktop.png)
![About page lighthouse test for mobile](documentation/about-lighthouse-mobile.png)

- Services page (Desktop / Mobile): <br>

![Services page lighthouse test for desktop](documentation/services-lighthouse-desktop.png)
![Services page lighthouse test for mobile](documentation/services-lighthouse-mobile.png)

- FAQ page (Desktop / Mobile): <br>

![FAQ page lighthouse test for desktop](documentation/faq-lighthouse-desktop.png)
![FAQ page lighthouse test for mobile](documentation/faq-lighthouse-mobile.png)

- Contact page (Desktop / Mobile): <br>

![Contact page lighthouse test for desktop](documentation/contact-lighthouse-desktop.png)
![Contact page lighthouse test for mobile](documentation/contact-lighthouse-mobile.png)

### Automated testing

Automated tests are written with [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/). They cover every page and component as well as the shared layout, the ripple hook, the practice details, page metadata, the sitemap, robots and manifest, and the security headers — 190 tests with 100% statement, branch, function and line coverage at the time of writing.

Beyond checking that things render, the tests guard against specific problems: every page must have a complete link preview, the 404 page must use styles that exist, fees and policies must come from the shared practice details, links must be named by their visible text, and the contact form must accept long but valid email addresses.

To run the tests:

```bash
npm test              # watch mode
npm run test:run      # single run
npm run test:coverage # single run with coverage report
```

![Automated tests](documentation/unittests.png)

### Bugs

A code audit in November 2026 found and fixed these bugs:

- **Missing link preview image** – the home page shared without a preview image, and other pages lost parts of their preview, because each page's Open Graph settings replaced the site-wide ones instead of adding to them.
- **Email addresses cut off** – the email field stopped at 30 characters, so longer valid addresses couldn't be entered. It now allows 254, and names up to 100.
- **Phone field accepted anything** – any text passed; it now only accepts digits, spaces, `+`, `-` and brackets.
- **Unstyled 404 page** – the page used a class name the stylesheet didn't define, so its background design never appeared.
- **Low-contrast buttons and links** – button text (2.7:1), the footer's legal links and focus outlines failed WCAG contrast guidelines.
- **Address not shown** – the practice address only existed inside the map and the search-engine data, not as text on the Contact page.
- **Testimonial timer** – a testimonial picked by the visitor could move on a second later, and an empty list of testimonials produced an invalid position.
- **Heading order** – the site name in the navbar was a heading that came before each page's main `<h1>`.
- **No current page on mobile** – the mobile menu didn't show which page was open.
- **Linting broken** – `npm run lint` failed after Next.js 16 removed the `next lint` command.
- **Cookie policy wording** – the policy said Google Maps may set cookies "when you interact with the map", but the map loads as soon as it scrolls into view; the wording now describes this.

There are no known outstanding bugs.

## Deployment

The project is deployed on [Vercel](https://vercel.com/). Vercel detects Next.js automatically and requires no manual configuration.

### Running locally

Requires [Node.js](https://nodejs.org/en) 20.9 or later.

```bash
npm install          # install dependencies
npm run dev          # start development server at http://localhost:3000
npm run build        # production build
npm run start        # serve production build locally
npm run lint         # check the code with ESLint
npm run format       # format every file with Prettier
npm run format:check # check formatting without changing files
```

### Deploying to Vercel

- Push the repository to GitHub.
- Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
- Import the GitHub repository — Vercel detects Next.js and sets the build command automatically.
- Click **Deploy**. Vercel builds and publishes the site; subsequent pushes to `main` trigger automatic redeployments.

### Installing NPM

- Go to the [Node.js official website](https://nodejs.org/en).
- Download the LTS (Long Term Support) version for your operating system (Windows, macOS, or Linux). The project needs Node.js 20.9 or later.
- Run the installer and follow the on-screen instructions.
- Ensure the option “Add to PATH” is selected during installation.
- Open a terminal (Command Prompt, PowerShell, or Terminal).
- Check Node.js installation by running `node -v` – this should print the Node.js version.
- Check npm installation by running `npm -v` – this should print the npm version.
- (Optional) Update npm to the latest version by running `npm install -g npm@latest`.
- You are now ready to use npm for installing packages and running scripts in your projects.

## Credits

- Thanks to [Kevin Powell](https://www.youtube.com/@KevinPowell) and [WebDevSimplified](https://www.youtube.com/@WebDevSimplified) from YouTube for best practices in code.
- Thanks to [Programming with Mosh](https://www.youtube.com/@programmingwithmosh) from YouTube for image optimisation techniques and knowledge of useful web applications.
