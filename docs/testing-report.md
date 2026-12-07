# Browser and visual verification

Tested on 7 December 2026 using a loopback HTTP server on Windows. Measurements describe this local build. Production caching, transfer compression, server latency and hardware can change the results.

## Lighthouse mobile

Lighthouse 13.7.0 ran each page in a fresh headless Chrome process using its standard simulated mobile throttling. Each row is one run. Scores use a 100-point scale. FCP and LCP are first and largest contentful paint, TBT is total blocking time and CLS is cumulative layout shift.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 100 | 1.2 s | 2.0 s | 0 ms | 0 |
| About | 99 | 100 | 100 | 100 | 1.1 s | 2.1 s | 30 ms | 0 |
| Services | 100 | 100 | 100 | 100 | 1.2 s | 1.6 s | 0 ms | 0 |
| Contact | 94 | 100 | 100 | 100 | 1.5 s | 2.6 s | 0 ms | 0.095 |

## Browser and viewport coverage

| Browser | Version | Checks |
|---|---|---|
| Chrome | 158.0.8127.89 | Four pages at nine widths. 0 page, console or HTTP errors. |
| Edge | 158.0.4370.61 | Four page loads at 1280px. 0 page, console or HTTP errors. |
| Firefox | 146.0.1 | Four page loads at 1280px. 0 page, console or HTTP errors. |
| WebKit | 26.0 | Four page loads at 1280px. 0 page, console or HTTP errors. |

The Chrome viewport widths were 320, 375, 390, 425, 768, 1024, 1280, 1440 and 1920 CSS pixels. Across 36 combinations, the document stayed within the viewport, all inspected images decoded and each page had one visible primary heading.

A Pixel 7 profile exercised Chromium touch interactions. An iPhone 13 profile exercised narrow layouts in Playwright WebKit on Windows. These simulations cover viewport and engine behavior. Physical Android and iOS devices, native Safari and assistive technology sessions remain outside the measured coverage.

## Navigation, motion and enquiries

- Keyboard skip link reaches main content. Passed.
- Carousel moves to the next artwork and returns. Passed.
- WebGL sculpture responds to arrow keys while motion is reduced. Passed.
- All six ecosystem choices update the selected service. Passed.
- Scrolling selects distinct journey stages and their illustrations. Passed.
- Each industry panel opens and updates its image. Passed.
- Motion preference changes and survives navigation. Passed.
- Mobile 3D loads on touch and can return to artwork. Passed.
- Touch menu opens, Escape restores control, and a link navigates. Passed.
- All twelve service records open from the catalogue selector. Passed.
- Direct service link and enquiry CTA carry the selected service. Passed.
- Empty form reports every required field inline. Passed.
- Invalid email and phone trigger field-specific feedback. Passed.
- Valid international phone and email prepare a local downloadable draft. Passed.
- Native details controls work with the keyboard on About. Passed.
- Navigation preserves browser Back. Passed.
- Checked 34 unique internal destination URLs, including fragment identifiers and service enquiry query strings. The checks recorded 0 unresolved targets. External map URLs were inspected as markup.
- With WebGL context creation disabled, the original hero artwork loaded and remained visible. No drawing canvas mounted and the browser raised no uncaught exception.
- Each page exposed its primary heading and navigation on a 390px viewport with JavaScript disabled. Each page honored the reduced-motion preference in the mobile browser checks.
- The form test supplied synthetic contact details. The downloaded file contained the entered email and message. The browser recorded no POST request during preparation or download.

## Accessibility and semantic checks

Axe-core scanned the initial page state at 320px, 390px and 1280px with WCAG 2 A/AA, 2.1 A/AA and 2.2 AA rule tags. All 12 scans recorded zero automated violations. These checks covered color contrast, form labels, accessible names and document structure where the rules applied. Manual keyboard checks covered the skip link, menus, service selections, accordion controls and the 3D viewer.

Every page included one H1, a distinct title and description, Open Graph image metadata and image alternative attributes. Production origin and real enquiry delivery remain deployment configuration tasks.

## Visual review

The first desktop and mobile review exposed a hard rectangular edge around the homepage sculpture and a mobile 3D control covering the artwork. The revised image treatment blended the stage into the background and moved the control clear of the sculpture. Initial mobile Lighthouse performance was 63 on Home. Loading Three.js on demand raised the next measurement to 86. A trace then identified an oversized 1254px hero download on the simulated phone, which led to the 480px image candidate and matching preload.

The second review moved the address and map below the mobile enquiry form. The final mobile capture shows the project fields immediately after the enquiry introduction. Desktop retains the address alongside the form. All four pages were recaptured and inspected after these changes.

A palette check sampled every WebP in the artwork folder at 280 × 180 pixels. Across 20 original images and two responsive derivatives, zero pixels met the test's threshold for visible saturated cyan through blue-violet (177°–261° hue, saturation and value each above 21%). Visual inspection covered the rendered artwork and interactive color palette.

Desktop captures used a 1440 × 900 viewport. Mobile captures used a 390 × 844 viewport. Screenshots contain the full scrollable page at one device pixel per CSS pixel. Reduced motion stabilized the captures. All images were decoded and the page was scrolled through before capture.

| Page | Desktop | Mobile |
|---|---|---|
| Home | [1440 × 6853](screenshots/home-desktop.png) | [390 × 8711](screenshots/home-mobile.png) |
| About | [1440 × 5508](screenshots/about-desktop.png) | [390 × 6316](screenshots/about-mobile.png) |
| Services | [1440 × 4144](screenshots/services-desktop.png) | [390 × 4679](screenshots/services-mobile.png) |
| Contact | [1440 × 1869](screenshots/contact-desktop.png) | [390 × 2748](screenshots/contact-mobile.png) |
