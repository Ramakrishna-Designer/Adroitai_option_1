"""Regenerate the static site, optionally setting its confirmed public base URL."""
import argparse
from html import escape
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

from build_pages import ROOT, head, footer, home
from inner_pages import about, services, contact
from glyphs import generate as generate_glyphs


def build(base_url=""):
    generate_glyphs(ROOT)
    base = base_url.rstrip("/")
    urls = []
    for page, render in [("index", home), ("about", about), ("services", services), ("contact", contact)]:
        document = head(page) + render() + footer()
        if base:
            url = f"{base}/" if page == "index" else f"{base}/{page}.html"
            urls.append(url)
            metadata = f'<link rel="canonical" href="{escape(url, quote=True)}"><meta property="og:url" content="{escape(url, quote=True)}">'
            document = document.replace("</head>", metadata + "</head>")
            document = document.replace('content="assets/images/art/social.jpg"', f'content="{escape(base, quote=True)}/assets/images/art/social.jpg"')
        (ROOT / f"{page}.html").write_text(document, encoding="utf-8")
    sitemap = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    for url in urls:
        ET.SubElement(ET.SubElement(sitemap, "url"), "loc").text = url
    if not urls:
        sitemap.append(ET.Comment(" Supply the confirmed production URL to tools/generate.py to populate this sitemap. "))
    ET.indent(sitemap)
    ET.ElementTree(sitemap).write(ROOT / "sitemap.xml", encoding="utf-8", xml_declaration=True)
    robots = "User-agent: *\nAllow: /\n"
    if base:
        robots += f"Sitemap: {base}/sitemap.xml\n"
    (ROOT / "robots.txt").write_text(robots, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site-url", default="", help="Confirmed HTTPS origin, optionally including a hosting subdirectory")
    value = parser.parse_args().site_url
    if value:
        parts = urlsplit(value)
        if parts.scheme != "https" or not parts.hostname or parts.query or parts.fragment or parts.username or parts.password:
            parser.error("--site-url requires an HTTPS URL without credentials, a query or a fragment")
    build(value)

