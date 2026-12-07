"""Original geometric service marks, centered on a 24-unit grid."""
from pathlib import Path

SHAPES = {
    "ai": '<path d="M3 16l6-11 6 11zm5 3 6-11 7 11z"/>',
    "generative": '<path d="M12 12C-1 12 5-1 12 9c0-13 14-6 3 1 13 0 7 14 0 3 0 13-14 7-3-1Z"/>',
    "learning": '<path d="m4 18 8-12 8 12M4 18l8-4 8 4M12 6v8"/><circle cx="12" cy="6" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="18" r="2"/>',
    "agents": '<path d="m6 7 12 1-5 10z"/><circle cx="6" cy="7" r="3"/><circle cx="18" cy="8" r="2"/><circle cx="13" cy="18" r="3"/>',
    "automation": '<path d="M3 7h13l4 4-4 4H7l-3 3h16"/><circle cx="5" cy="7" r="2"/>',
    "language": '<path d="M3 9v6m4-10v14m5-12v10m5-14v18m4-12v6"/>',
    "vision": '<path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5"/><path d="M5 12q7-9 14 0-7 9-14 0Z"/><circle cx="12" cy="12" r="2"/>',
    "predictive": '<path d="M3 19V8m4 11v-6m4 6V9m4 10v-8m4 8V5M3 7l5 3 5-6 4 2 4-4"/>',
    "custom": '<path d="m12 2 8 5-8 5-8-5zm-8 9 8 5 8-5m-16 5 8 5 8-5M12 12v9"/>',
    "consulting": '<circle cx="12" cy="12" r="8"/><path d="m16 7-2 7-6 3 2-7z"/>',
    "integration": '<path d="M3 5h9v9H3zm9 5h9v9h-9zM7 9h10v6"/>',
    "governance": '<path d="M12 4v15m-6 1h12M3 7l17-2M5 7l-3 7h6zm13-2-3 8h6z"/>',
}

def generate(root: Path):
    symbols = [f'<symbol id="{slug}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">{drawing}</symbol>' for slug, drawing in SHAPES.items()]
    (root / "assets/icons/services.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg">' + "".join(symbols) + "</svg>", encoding="utf-8")

def service_icon(key):
    return f'<svg class="icon" aria-hidden="true" focusable="false"><use href="#service-{key}"></use></svg>'

