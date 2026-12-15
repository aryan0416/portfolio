"""Renders public/hero/portrait.webp: a grey halftone of a portrait photo on a transparent background.

Usage: python scripts/render-hero-portrait.py photo.png public/hero/portrait.webp
Needs numpy, pillow, scipy and opencv-python-headless. The source photo is not kept in the repo.
"""
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

OUT_W, CELL, INK = 1000, 9, (0x5F, 0x5D, 0x59)

# 1. Cut the subject out of the light studio background.
src = cv2.imread(sys.argv[1])[3:-3, 3:-3]
h, w = src.shape[:2]
bright = src.min(axis=2) > 215
lbl, _ = ndi.label(bright)
edge = set(np.unique(np.r_[lbl[0], lbl[-1], lbl[:, 0], lbl[:, -1]])) - {0}
bg = np.isin(lbl, list(edge))
mask = np.full((h, w), cv2.GC_PR_FGD, np.uint8)
mask[bg] = cv2.GC_PR_BGD
mask[ndi.binary_erosion(bg, iterations=6)] = cv2.GC_BGD
mask[ndi.binary_erosion(~bg, iterations=10)] = cv2.GC_FGD
cv2.grabCut(src, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
fg = (mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)
lbl, n = ndi.label(fg)
fg = ndi.binary_fill_holes(lbl == np.argmax(ndi.sum(fg, lbl, range(1, n + 1))) + 1)
alpha = cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 1.5)

# 2. Crop to a bust and build the tone map (sharpened, local contrast, darker clothing eased off).
x0, x1 = int(w * 0.11), int(w * 0.89)
src, alpha = src[:, x0:x1], alpha[:, x0:x1]
h, w = src.shape[:2]
gray = cv2.cvtColor(src, cv2.COLOR_BGR2GRAY)
gray = cv2.addWeighted(gray, 1.7, cv2.GaussianBlur(gray, (0, 0), 2.5), -0.7, 0)
g = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply(gray).astype(np.float32) / 255
lo, hi = np.percentile(g[alpha > 0.9], [2, 99.5])
g = np.clip((g - lo) / (hi - lo), 0, 1)
yy, xx = np.mgrid[0:h, 0:w] / np.array([h, w])[:, None, None]
dark = (0.08 + 0.82 * (1 - g)) * np.where(yy > 0.68, 0.72, 1.0)

# Fade the shoulders and the bottom edge so the bust melts into the page.
fade = np.clip((1 - yy) / 0.26, 0, 1) ** 1.2
side = np.clip((0.5 - np.abs(xx - 0.5)) / 0.26, 0, 1) ** 1.3
m = alpha * np.maximum(fade * side, yy < 0.62)
m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 6) * alpha

# 3. Draw one dot per grid cell, 4x supersampled.
S = 4
W, H = OUT_W * S, int(OUT_W * h / w) * S
img = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(img)
c = CELL * S
for r in range(int(H / c)):
    for k in range(int(W / c)):
        ys = slice(int(r * c / H * h), max(int(r * c / H * h) + 1, int((r + 1) * c / H * h)))
        xs = slice(int(k * c / W * w), max(int(k * c / W * w) + 1, int((k + 1) * c / W * w)))
        cover = m[ys, xs].mean()
        if cover < 0.04:
            continue
        rad = c * 0.5 * (0.14 + 0.80 * dark[ys, xs].mean()) * min(1, cover * 1.4)
        if rad < c * 0.07:
            continue
        cx, cy = (k + 0.5) * c, (r + 0.5) * c
        d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=255)

img = img.resize((W // S, H // S), Image.LANCZOS)
out = Image.new("RGBA", img.size, INK + (0,))
out.putalpha(img)
out.crop(out.getbbox()).save(sys.argv[2], lossless=True, quality=100, method=6)
