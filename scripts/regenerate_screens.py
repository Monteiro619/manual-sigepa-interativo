#!/usr/bin/env python3
"""Recreate the manual screenshots without artificial edge sharpening.

The PDF contains low-resolution screenshots. This script keeps the existing
selection and dimensions used by the site, applies a restrained Lanczos resize
with a tiny anti-aliasing blur, and saves the resulting images for the site.
"""

from __future__ import annotations

import io
import json
import math
from pathlib import Path

import fitz
from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT.parent / "upload" / "Manual SIGEPA - 06.06.2023 (003)(1).pdf"
SCREEN_DIR = ROOT / "dist" / "assets" / "screens"
MANIFEST = SCREEN_DIR / "manifest.json"


def ratio_distance(target: float, candidate: float) -> float:
    """Symmetric distance that behaves well for portrait and landscape images."""
    return abs(math.log(target / candidate))


def main() -> None:
    manifest: dict[str, list[str]] = json.loads(MANIFEST.read_text(encoding="utf-8"))

    # Read target sizes before replacing any file.
    targets: dict[str, tuple[int, int]] = {}
    for filenames in manifest.values():
        for filename in filenames:
            with Image.open(SCREEN_DIR / filename) as image:
                targets[filename] = image.size

    document = fitz.open(PDF)
    replaced = 0

    for page_key, filenames in manifest.items():
        page = document[int(page_key) - 1]
        blocks = [
            block
            for block in page.get_text("dict")["blocks"]
            if block.get("type") == 1 and block.get("image")
        ]
        available = set(range(len(blocks)))

        for filename in filenames:
            target_width, target_height = targets[filename]
            target_ratio = target_width / target_height
            best = min(
                available,
                key=lambda index: ratio_distance(
                    target_ratio,
                    blocks[index]["width"] / blocks[index]["height"],
                ),
            )
            available.remove(best)

            source = Image.open(io.BytesIO(blocks[best]["image"])).convert("RGB")
            source_ratio = source.width / source.height
            if ratio_distance(target_ratio, source_ratio) > 0.012:
                raise RuntimeError(
                    f"Aspect ratio mismatch for {filename}: "
                    f"target={target_ratio:.4f}, source={source_ratio:.4f}"
                )

            # Lanczos preserves more UI detail than bicubic. A very small blur
            # suppresses ringing and stair-stepping without inventing detail.
            rebuilt = source.resize(
                (target_width, target_height),
                resample=Image.Resampling.LANCZOS,
            ).filter(ImageFilter.GaussianBlur(0.15))
            rebuilt.save(
                SCREEN_DIR / filename,
                format="WEBP",
                lossless=True,
                method=6,
                exact=True,
            )
            replaced += 1

    print(f"Regenerated {replaced} screenshots with restrained Lanczos interpolation.")


if __name__ == "__main__":
    main()
