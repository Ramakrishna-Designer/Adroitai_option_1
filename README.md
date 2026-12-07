# Adroit AI LLC

A four-page static website built around the original **Intelligence in Motion** identity. The home page pairs a generated metallic trefoil with a rotatable Three.js interpretation. The service catalogue contains twelve proposed capabilities. The contact page prepares a validated, downloadable enquiry draft on the visitor’s device.

## Run locally

Open a terminal in this folder and run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000/`. The checked-in HTML, images, fonts and libraries are ready to serve. Use HTTP for the JavaScript modules and SVG icon references. There is no package installation or build step for preview.

## Navigate the experience

- **Home** — Step through three artwork studies. On the neural core, select **Explore in 3D** and drag the sculpture, use the rotation button, or focus the sculpture and use the arrow keys. Choose **View artwork** to return. The six ecosystem nodes respond to focus, click and touch.
- **About Us** — Explore the proposed principles, the five-stage approach and the Dover headquarters.
- **Services** — Expand a service or use the selector. A service has its own fragment URL. Its enquiry link preselects that service on the contact form.
- **Contact Us** — Enter the project details and select **Prepare enquiry** to validate them. **Download enquiry draft** saves a text file. Form contents stay in the page until the visitor downloads them or leaves. The only external navigation is the location map.
- **Motion** — The homepage gallery and every footer have a motion control. The choice persists across pages. The operating system’s reduced-motion preference sets the initial state, and visitors can explicitly resume motion.

## Project source

| Path | Contents |
| --- | --- |
| `index.html`, `about.html`, `services.html`, `contact.html` | Complete static pages |
| `assets/css`, `assets/js` | Design tokens, page styles, motion and interactions |
| `assets/images/art` | Twenty commissioned ImageGen compositions and delivery encodings |
| `assets/logos`, `assets/icons` | Original logo family, animated mark, original service glyphs and Lucide interface icons |
| `assets/fonts`, `assets/vendor` | Self-hosted fonts, Bootstrap grid and Three.js, with licence files |
| `tools/content.py` | Service, industry, process and values copy |
| `tools/build_pages.py`, `tools/inner_pages.py` | Shared elements and page templates |
| `tools/generate.py`, `tools/glyphs.py` | Static output and service symbol generation using Python’s standard library |
| `docs/` | Design system, animation strategy, artwork prompts, manifest, QA report and screenshots |

Edit the templates when changing shared content. Run `python -B tools/generate.py` to update all four HTML files and the SVG service sprite. Styles, JavaScript, fonts and images are served directly from `assets`.

## Prepare for production

1. Obtain company approval for the proposed services, use cases, mission, vision and principles.
2. Generate final SEO files with the actual hosting URL. On PowerShell:

   ```powershell
   $siteAddress = Read-Host "Enter the approved HTTPS website URL"
   python -B tools/generate.py --site-url $siteAddress
   ```

   This populates all four sitemap entries, canonical URLs, Open Graph page and image URLs, and the sitemap reference in robots.txt. A hosting subdirectory is supported. The default preview sitemap carries a configuration comment until a public URL is supplied.
3. Upload the four HTML files, `assets/`, `robots.txt` and `sitemap.xml` to the static host. Keep their relative paths intact. Configure HTTPS, Brotli or gzip for text assets, and correct MIME types for JavaScript, SVG, WOFF2 and WebP. Serve HTML with revalidation.
4. The supplied contact flow is local-only. To enable actual delivery, connect an approved endpoint, validate on the server, and update the form’s delivery notice. Display delivery success only after a confirmed server response.

## Dependencies and licensing

Three.js r169 provides WebGL rendering under the MIT licence. Bootstrap 5.3.3 supplies the contact form’s responsive grid under MIT. Lucide’s interface icons include their distributed licence notices. Space Grotesk and Manrope are self-hosted Latin variable fonts distributed under the SIL Open Font License.

The project implements scroll triggers and sequences with browser APIs to honor the brief’s open-source-only requirement. GSAP and ScrollTrigger use the restricted GSAP Standard License. They are excluded from the delivered runtime. [GSAP Standard License](https://gsap.com/community/standard-license/)

See [design system](docs/design-system.md), [motion strategy](docs/animation-strategy.md), [artwork manifest](docs/asset-manifest.md), [generation prompts](docs/image-generation-prompts.md) and [testing report](docs/testing-report.md).

