"""Remove the white background from product photos and size them for the page.

Usage:     python3 tools/remove_background.py PHOTOS_FOLDER OUTPUT_FOLDER
Requires:  pip install pillow numpy scipy

For each photo (tomato.jpg) it writes:
  tomato.webp          1000 px, transparent background
  tomato-blurred.webp  360 px, out of focus, for ingredients close to the camera

If it eats a light edge of the product, lower --color (for example 16).
If a shadow remains around the product, raise it (for example 48).
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

PHOTO_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
FULL_SIZE = 1000
BLURRED_SIZE = 360
# Transparent space around the blurred product, so the blur is not cut at the edges.
BLURRED_MARGIN = 30
BLUR_RADIUS = 8
CROP_MARGIN = 1.02
CLOSING_STEPS = 8


def find_product(photo: Image.Image, color_threshold: int, dark_threshold: int) -> np.ndarray:
    """Return a mask of the largest colored or dark area; the rest is white background."""
    pixels = np.asarray(photo).astype(np.int16)
    brightest, darkest = pixels.max(axis=2), pixels.min(axis=2)
    mask = ((brightest - darkest) > color_threshold) | (brightest < dark_threshold)

    # Padding keeps products that touch the border from being eroded by the closing.
    padding = 20
    mask = ndimage.binary_closing(np.pad(mask, padding), iterations=CLOSING_STEPS)
    mask = mask[padding:-padding, padding:-padding]
    mask = ndimage.binary_opening(ndimage.binary_fill_holes(mask), iterations=4)

    areas, area_count = ndimage.label(mask)
    if area_count == 0:
        raise ValueError("no product found, check that the background is white")
    sizes = ndimage.sum(mask, areas, range(1, area_count + 1))
    return areas == 1 + np.argmax(sizes)


def cut_out(photo: Image.Image, mask: np.ndarray) -> Image.Image:
    """Make the background transparent and crop a centered square around the product."""
    # Eroding first hides the white fringe; the blur then softens the edge.
    eroded = ndimage.binary_erosion(mask, iterations=4).astype(np.float32)
    alpha = (ndimage.gaussian_filter(eroded, 2) * 255).astype(np.uint8)
    rgba = np.dstack([np.asarray(photo), alpha])

    rows, columns = np.nonzero(mask)
    center_x = (columns.min() + columns.max()) / 2
    center_y = (rows.min() + rows.max()) / 2
    half_side = max(np.ptp(columns), np.ptp(rows)) / 2 * CROP_MARGIN
    box = (
        int(center_x - half_side),
        int(center_y - half_side),
        int(center_x + half_side),
        int(center_y + half_side),
    )
    return Image.fromarray(rgba).crop(box)


def blur(cutout: Image.Image) -> Image.Image:
    """Return a small out-of-focus copy."""
    product_size = BLURRED_SIZE - 2 * BLURRED_MARGIN
    canvas = Image.new("RGBA", (BLURRED_SIZE, BLURRED_SIZE))
    small = cutout.resize((product_size, product_size), Image.Resampling.LANCZOS)
    canvas.paste(small, (BLURRED_MARGIN, BLURRED_MARGIN))

    # Colors are premultiplied so transparent pixels do not darken the blurred edge.
    pixels = np.asarray(canvas).astype(np.float32)
    colors, alpha = pixels[..., :3], pixels[..., 3:]
    premultiplied = np.dstack([colors * alpha / 255, alpha])
    blurred = ndimage.gaussian_filter(premultiplied, (BLUR_RADIUS, BLUR_RADIUS, 0))
    blurred_alpha = blurred[..., 3:]
    blurred_colors = blurred[..., :3] / np.maximum(blurred_alpha / 255, 1e-3)
    result = np.dstack([blurred_colors.clip(0, 255), blurred_alpha])
    return Image.fromarray(result.astype(np.uint8))


def process_photo(path: Path, output: Path, color_threshold: int, dark_threshold: int) -> None:
    with Image.open(path) as original:
        photo = ImageOps.exif_transpose(original).convert("RGB")
    cutout = cut_out(photo, find_product(photo, color_threshold, dark_threshold))

    full = cutout.resize((FULL_SIZE, FULL_SIZE), Image.Resampling.LANCZOS)
    full.save(output / f"{path.stem}.webp", quality=86, method=6)
    blur(cutout).save(output / f"{path.stem}-blurred.webp", quality=78)


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Remove the white background from product photos.")
    parser.add_argument("photos", type=Path, help="folder with the original photos")
    parser.add_argument("output", type=Path, help="folder for the results")
    parser.add_argument(
        "--color", type=int, default=38, help="minimum color that separates product from background"
    )
    parser.add_argument(
        "--dark", type=int, default=135, help="anything darker than this is always product"
    )
    arguments = parser.parse_args()
    if not arguments.photos.is_dir():
        parser.error(f"{arguments.photos} is not a folder")
    return arguments


def main() -> None:
    arguments = parse_arguments()
    photos = sorted(
        path for path in arguments.photos.iterdir() if path.suffix.lower() in PHOTO_EXTENSIONS
    )
    if not photos:
        raise SystemExit(f"no photos in {arguments.photos}")

    arguments.output.mkdir(parents=True, exist_ok=True)
    for path in photos:
        try:
            process_photo(path, arguments.output, arguments.color, arguments.dark)
        except ValueError as error:
            print(f"{path.name}: {error}")
        else:
            print(f"{path.name}: done")


if __name__ == "__main__":
    main()
