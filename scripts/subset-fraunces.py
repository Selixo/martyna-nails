"""Rebuilds the Fraunces files in src/app/fonts.

Optical size is fixed at 72 (display shapes, as headings are always large) and the weight axis
is narrowed to 300–500, the weights the site uses. That halves the download compared with the
full Google version and keeps Largest Contentful Paint within the Lighthouse budget.

Needs Python 3 with fonttools and brotli:  pip install fonttools brotli
Source files come from the @fontsource-variable/fraunces npm package:
  npm pack @fontsource-variable/fraunces && tar -xzf fontsource-variable-fraunces-*.tgz
  python scripts/subset-fraunces.py package/files
"""

import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

OPTICAL_SIZE = 72
WEIGHTS = (300, 500)
OUTPUT = Path(__file__).resolve().parent.parent / "src" / "app" / "fonts"


def main(source: Path) -> None:
    for subset in ("latin", "latin-ext"):
        for style in ("normal", "italic"):
            font = TTFont(source / f"fraunces-{subset}-opsz-{style}.woff2")
            trimmed = instantiateVariableFont(font, {"opsz": OPTICAL_SIZE, "wght": WEIGHTS})
            trimmed.flavor = "woff2"
            target = OUTPUT / f"fraunces-{subset}-{style}.woff2"
            trimmed.save(target)
            print(f"{target.name}: {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python scripts/subset-fraunces.py <folder with fontsource Fraunces files>")
    main(Path(sys.argv[1]))
