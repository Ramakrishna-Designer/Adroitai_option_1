"""Build a classic-script fallback from the bundled Three.js ES module."""

from pathlib import Path

vendor = Path(__file__).resolve().parent.parent / "assets" / "vendor" / "three"
source = (vendor / "three.module.min.js").read_text(encoding="utf-8")
body, exports = source.rsplit("export{", 1)
exports = exports.strip()
if not exports.endswith("};"):
    raise ValueError("Unexpected Three.js export format")
properties = []
for entry in exports[:-2].split(","):
    parts = entry.strip().split(" as ")
    local, public = (parts[0], parts[-1])
    properties.append(f"{public}:{local}")
(vendor / "three.classic.min.js").write_text(
    "/* Generated from three.module.min.js; see LICENSE. */\n"
    + "(function(){\n"
    + body
    + "\nwindow.AdroitThree={"
    + ",".join(properties)
    + "};\n})();\n",
    encoding="utf-8",
)
