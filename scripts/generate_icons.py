#!/usr/bin/env python3
"""Generate every Tauri app, tile, and tray icon from the VEXRUST identity.

Requires Pillow: python -m pip install Pillow
Run from any directory: python scripts/generate_icons.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "apps" / "desktop" / "src-tauri" / "icons"
OUT.mkdir(parents=True, exist_ok=True)


def app_icon(size: int) -> Image.Image:
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    margin = max(1, int(size * 0.035))
    draw.rounded_rectangle(
        (margin, margin, size - margin - 1, size - margin - 1),
        radius=int(size * 0.22),
        fill=(10, 16, 29, 255),
        outline=(42, 75, 119, 255),
        width=max(1, size // 128),
    )
    points = [
        (0.17, 0.20), (0.40, 0.79), (0.60, 0.79),
        (0.84, 0.20), (0.65, 0.20), (0.50, 0.57), (0.35, 0.20),
    ]
    draw.polygon([(int(x * size), int(y * size)) for x, y in points], fill=(237, 244, 255, 255))
    facet = [(0.50, 0.20), (0.65, 0.20), (0.53, 0.48), (0.46, 0.34)]
    draw.polygon([(int(x * size), int(y * size)) for x, y in facet], fill=(74, 155, 255, 255))
    draw.rounded_rectangle(
        (int(0.16 * size), int(0.87 * size), int(0.84 * size), int(0.89 * size)),
        radius=max(1, size // 100),
        fill=(74, 155, 255, 255),
    )
    return image


def tray_icon(size: int, dark: bool = False) -> Image.Image:
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    color = (18, 25, 39, 255) if dark else (239, 246, 255, 255)
    points = [
        (0.13, 0.16), (0.40, 0.86), (0.60, 0.86),
        (0.88, 0.16), (0.67, 0.16), (0.50, 0.62), (0.33, 0.16),
    ]
    draw.polygon([(int(x * size), int(y * size)) for x, y in points], fill=color)
    return image


sized = {
    "32x32.png": 32,
    "64x64.png": 64,
    "128x128.png": 128,
    "128x128@2x.png": 256,
    "icon.png": 512,
    "Square30x30Logo.png": 30,
    "Square44x44Logo.png": 44,
    "Square71x71Logo.png": 71,
    "Square89x89Logo.png": 89,
    "Square107x107Logo.png": 107,
    "Square142x142Logo.png": 142,
    "Square150x150Logo.png": 150,
    "Square284x284Logo.png": 284,
    "Square310x310Logo.png": 310,
    "StoreLogo.png": 50,
}
for filename, size in sized.items():
    app_icon(size).save(OUT / filename, optimize=True)

for filename, size, dark in [
    ("tray-32.png", 32, False),
    ("tray-dark-32.png", 32, True),
    ("tray@2x.png", 64, False),
    ("tray-dark@2x.png", 64, True),
]:
    tray_icon(size, dark).save(OUT / filename, optimize=True)

app_icon(256).save(OUT / "icon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
app_icon(512).save(OUT / "icon.icns", format="ICNS")
print(f"Generated {len(sized) + 6} VEXRUST icons in {OUT}")
