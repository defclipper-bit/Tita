"""Generate extension PNG icons from the same geometry as extension/icons/logo.svg.

Usage: python scripts/make-icons.py   (requires Pillow)
"""
from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / "extension" / "icons"
SS = 8  # supersampling factor

BASALT = "#0E1726"
GLACIER = "#2CC5B4"
SAND = "#F8F5EE"
SUMMIT = "#FF6B2C"


def render(size: int) -> Image.Image:
    s = size * SS / 128.0
    img = Image.new("RGBA", (size * SS, size * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pts = lambda seq: [(x * s, y * s) for x, y in seq]
    d.rounded_rectangle([0, 0, 128 * s - 1, 128 * s - 1], radius=28 * s, fill=BASALT)
    d.polygon(pts([(14, 100), (50, 50), (86, 100)]), fill=GLACIER)
    d.polygon(pts([(40, 100), (76, 28), (112, 100)]), fill=SAND)
    d.polygon(pts([(64, 52), (76, 28), (88, 52), (80, 46), (72, 54)]), fill=SUMMIT)
    d.ellipse([(71 * s, 15 * s), (81 * s, 25 * s)], fill=SUMMIT)
    return img.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for size in (16, 32, 48, 128):
        render(size).save(OUT / f"icon-{size}.png")
        print(f"wrote icon-{size}.png")
