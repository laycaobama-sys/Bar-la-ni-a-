from pathlib import Path
from PIL import Image, ImageDraw

source = Path("/home/ubuntu/upload/IMG_2801.PNG")
output_dir = Path("/home/ubuntu/webdev-static-assets/la-nina-user-media/official-logo")
output_dir.mkdir(parents=True, exist_ok=True)

with Image.open(source) as image:
    image = image.convert("RGBA")
    width, height = image.size
    radius = round(min(width, height) * 0.386)
    center_x = width // 2
    center_y = round(height * 0.5)
    padding = 16
    left = center_x - radius - padding
    top = center_y - radius - padding
    side = 2 * (radius + padding)
    logo = image.crop((left, top, left + side, top + side))

    mask = Image.new("L", logo.size, 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((padding, padding, logo.width - padding, logo.height - padding), fill=255)
    logo.putalpha(mask)
    logo.save(output_dir / "la-nina-logo-oficial.png", optimize=True)
    logo.save(output_dir / "la-nina-logo-oficial.webp", "WEBP", quality=92, method=6)
    print(f"Created official logo assets at {logo.size[0]}x{logo.size[1]}")
