"""Build the static documents. Run with Python 3 from any directory."""
from html import escape
import json
from pathlib import Path
from glyphs import service_icon
from content import SERVICES, VALUES, INDUSTRIES, JOURNEY

ROOT = Path(__file__).resolve().parents[1]
PAGES = {"index": "Home", "about": "About Us", "services": "Services", "contact": "Contact Us"}
TITLES = {"index": "Adroit AI LLC | Intelligence Beyond Boundaries", "about": "About Adroit AI LLC | Our Approach to Intelligence", "services": "AI Services Explorer | Adroit AI LLC", "contact": "Discuss an AI Project | Contact Adroit AI LLC"}
DESCRIPTIONS = {"index": "Explore Adroit AI LLC’s approach to artificial intelligence, intelligent automation and practical business applications in Dover, Delaware.", "about": "Meet Adroit AI LLC and explore its proposed principles for designing transparent, human-centered AI systems.", "services": "Explore twelve proposed AI capabilities, their practical uses and potential business benefits with Adroit AI LLC.", "contact": "Prepare an AI project enquiry and find the Dover, Delaware headquarters address for Adroit AI LLC."}
MAP = "https://www.google.com/maps/search/?api=1&amp;query=8+The+Green+%2327586+Dover+DE+19901"
ADDRESS = "8 The Green #27586<br>Dover, DE 19901<br>United States"
ART = "assets/images/art/"
ART_ALT = {
    "core":"Ribbed metallic trefoil with electric lime light running along its folds",
    "architecture":"Architectural study in ivory and gold", "lab":"Sculptural intelligence laboratory study",
    "ribbons":"Flowing metallic ribbon study", "contact":"Sculptural study of linked communication pathways",
}

def ico(name):
    return f'<svg class="icon" aria-hidden="true" focusable="false"><use href="#ui-{name}"></use></svg>'

def icon_sprites():
    sprites = []
    for filename, prefix in (("icons.svg", "ui-"), ("services.svg", "service-")):
        svg = (ROOT / "assets" / "icons" / filename).read_text(encoding="utf-8")
        symbols = svg[svg.index(">") + 1:svg.rindex("</svg>")]
        sprites.append(symbols.replace('id="', f'id="{prefix}'))
    return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' + ''.join(sprites) + '</svg>'

def art(name, alt=None, eager=False, cls=""):
    responsive = 'srcset="assets/images/art/core-480.webp 480w, assets/images/art/core-640.webp 640w, assets/images/art/core.webp 1254w" sizes="(max-width: 390px) 230px, (max-width: 760px) 58vw, (max-width: 1560px) 36vw, 615px"' if name == "core" else ""
    return f'<img {responsive} class="art {cls}" src="{ART}{name}.webp" alt="{escape(alt if alt is not None else ART_ALT.get(name,""), quote=True)}" decoding="async" loading="{"eager" if eager else "lazy"}" {"fetchpriority=high" if eager else ""}>'

def label(s):
    return f'<p class="eyebrow"><i aria-hidden="true"></i>{s}</p>'

def button(s, url, variant="lime", icon=""):
    return f'<a class="btn {variant}" href="{url}">{s}{ico(icon) if icon else ""}</a>'

def head(page):
    org={"@context":"https://schema.org","@type":"Organization","name":"Adroit AI LLC","address":{"@type":"PostalAddress","streetAddress":"8 The Green #27586","addressLocality":"Dover","addressRegion":"DE","postalCode":"19901","addressCountry":"US"}}
    css=["variables","global","components", "home" if page=="index" else page, "animations","responsive"]
    links="".join(f'<link rel="stylesheet" href="assets/css/{c}.css">' for c in css)
    js=["performance","navigation","page-transitions","animations","main"]+{"index":["home"],"services":["services-interactions"],"about":["about-animations"],"contact":["contact"]}[page]
    bootstrap = '<link rel="stylesheet" href="assets/vendor/bootstrap-grid.min.css">' if page=="contact" else ""
    hero_preload = '<link rel="preload" as="image" imagesrcset="assets/images/art/core-480.webp 480w, assets/images/art/core-640.webp 640w, assets/images/art/core.webp 1254w" imagesizes="(max-width: 390px) 230px, (max-width: 760px) 58vw, (max-width: 1560px) 36vw, 615px" fetchpriority="high">' if page=="index" else ""
    scripts="".join(f'<script defer src="assets/js/{j}.js"></script>' for j in js)
    nav="".join(f'<a href="{p}.html" {("aria-current=page" if p==page else "")}>{t}</a>' for p,t in PAGES.items())
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{TITLES[page]}</title><meta name="description" content="{DESCRIPTIONS[page]}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Adroit AI LLC"><meta property="og:title" content="{TITLES[page]}"><meta property="og:description" content="{DESCRIPTIONS[page]}"><meta property="og:image" content="{ART}social.jpg"><meta name="theme-color" content="#080808">
{hero_preload}<link rel="icon" type="image/svg+xml" href="assets/logos/favicon.svg"><link rel="preload" href="assets/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
{bootstrap}{links}
<script type="application/ld+json">{json.dumps(org)}</script>
{scripts}
</head><body class="page-{page}" id="top">{icon_sprites()}<a class="skip" href="#main">Skip to content</a>
<header class="header"><div class="shell nav-row"><a class="brand" aria-label="Adroit AI LLC home" href="index.html"><img src="assets/logos/horizontal-dark.svg" alt="Adroit AI LLC" width="263" height="48"></a>
<nav id="primary-nav" aria-label="Main navigation">{nav}</nav><div class="nav-actions">{button("Let’s Talk AI","contact.html#enquiry","nav-cta","move-up-right")}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">{ico("menu")}</button></div></div></header><main id="main">
'''

def footer():
    nav="".join(f'<a href="{p}.html">{t}</a>' for p,t in PAGES.items())
    services="".join(f'<a href="services.html#{SERVICES[i][0]}">{SERVICES[i][2]}</a>' for i in [1,2,3,11])
    return f'''</main><footer><div class="shell"><div class="footer-grid"><div><a href="index.html" aria-label="Adroit AI LLC home"><img width="263" height="48" class="footer-logo" src="assets/logos/horizontal-dark.svg" alt="Adroit AI LLC"></a><p class="footer-statement">Intelligence in motion.</p></div><div><h2>Explore</h2>{nav}</div><div><h2>Solutions</h2>{services}</div><div><h2>Headquarters</h2><address>{ADDRESS}</address><a href="{MAP}" target="_blank" rel="noopener">View map {ico("map-pin")}</a></div></div><div class="footer-base"><span>© <span data-year>2026</span> Adroit AI LLC</span><div><button type="button" class="motion-toggle" aria-pressed="false">{ico("pause")}<span>Pause motion</span></button><a href="#top">Back to top {ico("chevron-up")}</a></div></div></div></footer></body></html>'''

def cta(title, text, target="contact.html#enquiry", action="Let’s Talk AI"):
    return f'<section class="closing"><div class="closing-art">{art("ribbons","")}</div><div class="shell"><div>{label("Next steps")}<h2>{title}</h2><p>{text}</p>{button(action,target,"lime","move-up-right")}</div></div></section>'

def home():
    marquee="".join(f'<span>{s}<b aria-hidden="true">✳</b></span>' for s in ["Artificial Intelligence","Generative AI","Intelligent Automation","Machine Learning","AI Agents","Data Intelligence"])
    featured=[1,3,2,4,6,7]
    tiles="".join(f'<a class="solution-tile tile-{n}" href="services.html#{k}">{art(k,"")}<div class="tile-caption">{service_icon(k)}<div><h3>{short}</h3><p>{benefit}</p></div></div></a>' for n,(k,_,short,icon,_,benefit,_) in enumerate(SERVICES[i] for i in featured))
    nodes="".join(f'<button class="node node-{n}" type="button" data-ecosystem="{k}" data-description="{escape(SERVICES[featured[n]][4], quote=True)}" aria-pressed="{str(n==0).lower()}">{service_icon(k)}{short}</button>' for n,(k,_,short,icon,*_) in enumerate(SERVICES[i] for i in featured))
    stages="".join(f'<div class="stage" data-art="{k}"><div class="stage-index">0{i+1}</div><div><p class="micro">{name}</p><h3>{title}</h3><p>{desc}</p></div></div>' for i,(name,title,desc,k) in enumerate(JOURNEY))
    industries="".join(f'<details class="industry" data-art="{k}" {"open" if i==0 else ""}><summary>{name}{ico("plus")}</summary><p>{desc}</p></details>' for i,(name,desc,k) in enumerate(INDUSTRIES))
    why=[("sparkles","Innovation-driven thinking","Test new ideas where a small experiment can answer a real question."),("network","Intelligent solutions","Choose a model that fits the data and the decision."),("blocks","Scalable architecture","Design interfaces that can grow with the workflow."),("compass","Business-focused AI","Start with a practical outcome and agree on how to evaluate it."),("scale","Responsible technology","Build in review points, access controls and clear ownership."),("refresh-cw","Continuous improvement","Revisit model behavior as data and team needs change.")]
    why_html="".join(f'<div>{ico(icon)}<h3>{name}</h3><p>{desc}</p></div>' for icon,name,desc in why)
    return f'''<section class="home-hero" aria-labelledby="hero-title"><div class="hero-grid"></div><div class="shell hero-shell">
<div class="hero-copy">{label("Intelligence in motion")}<h1 id="hero-title"><span>Intelligence</span> <span>Beyond</span> <em>Boundaries.</em></h1><p class="hero-description">Turn everyday challenges into opportunities with practical AI solutions built for your business.</p>
<div class="actions">{button("Explore Our Solutions","services.html","lime","move-up-right")}{button("Let’s Build the Future","contact.html#enquiry","ghost")}</div></div>
<div class="hero-object"><div class="figure-field"><div class="figure-corners" aria-hidden="true"></div><div id="core-viewport" data-study="core">{art("core",eager=True,cls="core-image")}</div></div><span class="figure-label"><i></i><span>FIG. 01 &nbsp;/&nbsp; NEURAL CORE</span></span></div>
<div class="hero-foot"><a class="scroll-cue" href="#introduction"><span class="scroll-line"></span>Scroll to explore</a><div class="gallery-nav"><button class="motion-toggle hero-pause" type="button" aria-pressed="false" title="Motion preference">{ico("pause")}<span class="sr-only">Pause motion</span></button><span class="frame-count"><b>01</b> / 03</span><button type="button" data-frame="-1" aria-label="Previous sculpture">{ico("chevron-left")}</button><button type="button" data-frame="1" aria-label="Next sculpture">{ico("chevron-right")}</button></div></div></div></section>
<div class="marquee" aria-label="Technology disciplines"><div class="marquee-track"><div>{marquee}</div><div aria-hidden="true">{marquee}</div></div></div>
<section id="introduction" class="paper section"><div class="shell intro-layout"><div>{label("01 / Who we are")}<h2>Intelligence with<br>a human <em>purpose.</em></h2><p>Adroit AI LLC is an artificial intelligence company based in Dover, Delaware. Our starting point is a simple question: where could better information change the way someone works?</p>{button("About Adroit AI","about.html","ink","move-up-right")}</div><figure class="intro-figure">{art("human-machine","A hand adjusting an emerald optical mechanism")}<figcaption>Study 02 &nbsp; / &nbsp; Human and machine intelligence</figcaption></figure></div></section>
<section class="section graphite"><div class="shell">{label("02 / Solutions")}<div class="section-heading"><h2>Fields of <em>intelligence.</em></h2>{button("Explore all services","services.html","text-link","move-up-right")}</div><div class="bento">{tiles}</div></div></section>
<section class="section ecosystem"><div class="shell split"><div>{label("03 / Ecosystem")}<h2>Connected by <em>design.</em></h2><p>Explore how different disciplines contribute to an intelligent system.</p><div id="node-description" aria-live="polite"><h3>Generative AI</h3><p>{SERVICES[1][4]}</p><a href="services.html#generative">Explore this service</a></div></div><div class="network-map"><svg viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor"><ellipse cx="300" cy="200" rx="215" ry="150"/><ellipse cx="300" cy="200" rx="110" ry="78"/><path d="M300 200L132 60M300 200L468 60M300 200L522 200M300 200L468 340M300 200L132 340M300 200L78 200"/></g></svg><img class="hub" src="assets/logos/symbol.svg" alt="Adroit AI intelligence hub">{nodes}</div></div></section>
<section class="section paper journey"><div class="shell split"><div class="journey-sticky">{label("04 / Transformation journey")}<h2>From question<br>to <em>capability.</em></h2><div class="journey-image">{art("consulting","Abstract study for the discovery stage")}</div></div><div class="stages">{stages}</div></div></section>
<section class="section graphite"><div class="shell">{label("05 / Applications")}<h2>Industry <em>perspectives.</em></h2><p class="lede">Potential applications, explored through the work each industry needs to do.</p><div class="split industry-layout"><div class="industry-image">{art("language","Sculptural study of language processing")}</div><div>{industries}</div></div></div></section>
<section class="section reasons"><div class="shell">{label("06 / Why Adroit AI")}<h2>How we think<br>about <em>progress.</em></h2><div class="reasons-list">{why_html}</div></div></section>
{cta("The future is intelligent.<br><em>Let’s build it together.</em>","Bring us a workflow, a question or an idea for a first pilot.")}
<script defer src="assets/js/home-3d.js"></script>'''

