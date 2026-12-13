from pathlib import Path
from PIL import Image, ImageDraw

SIZE = 1024
image = Image.new("RGBA", (SIZE, SIZE), (10, 13, 16, 255))
draw = ImageDraw.Draw(image)

# Crisp inset frame and angular V/R-inspired mark.
draw.rounded_rectangle((52, 52, 972, 972), radius=190, outline=(54, 64, 72, 255), width=18)
draw.polygon(
    [(210, 260), (365, 260), (510, 590), (655, 260), (814, 260),
     (584, 770), (470, 770)],
    fill=(215, 255, 85, 255),
)
draw.polygon(
    [(585, 260), (760, 260), (850, 385), (850, 485), (770, 575),
     (855, 770), (690, 770), (575, 535), (680, 535), (720, 480),
     (720, 410), (680, 365), (585, 365)],
    fill=(235, 240, 244, 255),
)
image.save(Path(__file__).resolve().parents[1] / "assets" / "vexrust-icon.png")
