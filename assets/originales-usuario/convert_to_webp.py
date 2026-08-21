from pathlib import Path
from PIL import Image, ImageOps

SOURCE = Path("/home/ubuntu/webdev-static-assets/la-nina-user-media")
OUTPUT = SOURCE / "web"
OUTPUT.mkdir(exist_ok=True)

for name in ["IMG_2805.JPG", "IMG_2806.JPG", "IMG_2807.JPG", "IMG_2808.JPG", "IMG_2809.JPG", "IMG_2810.JPG"]:
    source = SOURCE / name
    destination = OUTPUT / f"{source.stem.lower()}.webp"
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        if image.width > 1600:
            ratio = 1600 / image.width
            image = image.resize((1600, round(image.height * ratio)), Image.Resampling.LANCZOS)
        image.save(destination, "WEBP", quality=84, method=6)
        print(f"{source.name} -> {destination.name}: {image.width}x{image.height}")
