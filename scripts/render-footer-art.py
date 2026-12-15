"""Renders public/footer/long-exposure.*: elliptical light-trail rings around a particle tree.

Usage: python scripts/render-footer-art.py 2400 1000 out.png [seed]
"""
import sys, math
import numpy as np
from PIL import Image, ImageFilter

W, H = int(sys.argv[1]), int(sys.argv[2])
out = sys.argv[3]
seed = int(sys.argv[4]) if len(sys.argv) > 4 else 7
rng = np.random.default_rng(seed)
buf = np.zeros((3, H * W), np.float64)

Q = []
def splat(x, y, rgb, w):
    Q.append((x, y, np.broadcast_to(rgb, (len(x), 3)), np.broadcast_to(w, (len(x),))))

def flush():
    x = np.concatenate([q[0] for q in Q]); y = np.concatenate([q[1] for q in Q])
    rgb = np.concatenate([q[2] for q in Q]); w = np.concatenate([q[3] for q in Q])
    Q.clear(); _splat(x, y, rgb, w)

def _splat(x, y, rgb, w):
    """Bilinear additive splat of points (x,y) with colour rgb (n,3) and weight w (n,)."""
    m = (x >= 0) & (x < W - 1) & (y >= 0) & (y < H - 1)
    x, y, rgb, w = x[m], y[m], rgb[m], w[m]
    x0 = np.floor(x).astype(np.int64); y0 = np.floor(y).astype(np.int64)
    fx, fy = x - x0, y - y0
    for dx, dy, ww in ((0, 0, (1-fx)*(1-fy)), (1, 0, fx*(1-fy)), (0, 1, (1-fx)*fy), (1, 1, fx*fy)):
        idx = (y0 + dy) * W + (x0 + dx)
        for c in range(3):
            buf[c] += np.bincount(idx, weights=rgb[:, c] * w * ww, minlength=H * W)

cx, cy = W * 0.5, H * 0.72          # ring centre (tree base)
aspect = 0.19                        # vertical squash of the rings (camera tilt)
S = W / 2880                         # scale factor vs reference size

# Colour stops by normalised radius (0 centre .. 1 outer edge)
stops = [
    (0.00, (1.00, 0.95, 0.85)),
    (0.07, (1.00, 0.88, 0.65)),
    (0.12, (1.00, 0.62, 0.18)),
    (0.18, (1.00, 0.30, 0.06)),
    (0.26, (0.95, 0.08, 0.04)),
    (0.33, (0.55, 0.05, 0.10)),
    (0.38, (0.95, 0.92, 1.00)),
    (0.46, (0.70, 0.80, 1.00)),
    (0.56, (0.35, 0.45, 1.00)),
    (0.70, (0.45, 0.30, 0.95)),
    (0.85, (0.30, 0.25, 0.75)),
    (1.00, (0.18, 0.20, 0.55)),
]
def colour(r):
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if r <= b:
            t = (r - a) / (b - a)
            return np.array(ca) * (1 - t) + np.array(cb) * t
    return np.array(stops[-1][1])

def brightness(r):
    # bright core bands, a dark gap, a bright white band, then a slow fade
    return (0.55 + 0.9 * math.exp(-((r - 0.22) / 0.09) ** 2)
            + 1.1 * math.exp(-((r - 0.41) / 0.05) ** 2)
            - 0.45 * math.exp(-((r - 0.335) / 0.02) ** 2)) * (1.0 - 0.55 * r)

R_MIN, R_MAX = 60 * S, 2300 * S
n_trails = 2600
for i in range(n_trails):
    u = rng.random() ** 1.15
    rn = u
    a = R_MIN + (R_MAX - R_MIN) * rn
    b = a * aspect * (1 + 0.04 * rng.standard_normal())
    col = colour(rn) * (1 + 0.12 * rng.standard_normal(3))
    if rng.random() < 0.08:  # stray streaks of another colour
        col = colour(min(1, max(0, rn + rng.normal(0, 0.15))))
    col = np.clip(col, 0, 1.2)
    # a trail covers part of the circle, like a star trail: arc length varies
    span = rng.uniform(0.5, 1.0) * 2 * math.pi
    t0 = rng.uniform(0, 2 * math.pi)
    n = int(span * a * 1.3) + 10
    t = t0 + np.linspace(0, span, n)
    x = cx + a * np.cos(t)
    y = cy + b * np.sin(t)
    # brighter on the near (lower) side, dimmer far side, flickering intensity along the arc
    near = 0.6 + 0.4 * np.sin(t)
    flick = 1 + 0.35 * np.sin(t * rng.uniform(3, 40) + rng.uniform(0, 6)) * rng.random()
    fade = np.minimum(1, np.minimum(np.linspace(0, 6, n), np.linspace(6, 0, n)))
    w = brightness(rn) * near * flick * fade * 0.068 * (0.15 + 1.6 * rng.random() ** 2)
    thick = 1 + (np.sin(t) > 0) * rn * 1.6 * S  # near side slightly thicker
    splat(x, y, np.tile(col, (n, 1)), w)
    if rn > 0.25:
        splat(x, y + thick, np.tile(col, (n, 1)), w * 0.6)

# Fine dust of dashed points on the outer rings (the "dotted" texture)
nd = 160000
rn = rng.random(nd) ** 0.7
a = R_MIN + (R_MAX - R_MIN) * rn
t = rng.uniform(0, 2 * math.pi, nd)
x = cx + a * np.cos(t); y = cy + a * aspect * np.sin(t)
cols = np.array([colour(r) for r in np.round(rn, 2)])
splat(x, y, cols, 0.07 * (0.5 + 0.5 * np.sin(t)) * rng.random(nd))

# ---- Particle tree: branching skeleton plus a domed canopy of glints ----
pal = np.array([[1, 1, 1], [1, .5, .12], [.4, .6, 1], [1, .22, .1], [.7, .45, 1], [1, .85, .45]])
tips = []
def branch(x, y, ang, length, depth):
    n = int(length * 1.2) + 2
    s_ = np.linspace(0, 1, n)
    angs = ang + rng.normal(0, 0.12) * s_
    xs = x + np.cumsum(np.cos(angs)) * length / n
    ys = y - np.cumsum(np.sin(angs)) * length / n
    k = int(n * (0.6 + depth * 0.9) * S * 2.2)
    j = rng.integers(0, n, k)
    spread = (0.5 + depth ** 1.6 * 0.4) * S
    c = pal[rng.choice([0, 1, 2, 4, 5], k)] * 0.8
    splat(xs[j] + rng.normal(0, spread, k), ys[j] + rng.normal(0, spread * 0.7, k), c, 0.05 + 0.05 * rng.random(k))
    if depth == 0:
        tips.append((xs[-1], ys[-1])); return
    kids = 2 if depth > 5 else int(rng.integers(2, 4))
    for i in range(kids):
        off = (i - (kids - 1) / 2) * rng.uniform(0.7, 1.1) + rng.normal(0, 0.2)
        na = ang + off
        na = math.pi / 2 + max(-1.45, min(1.45, (na - math.pi / 2) * (1.12 if depth < 6 else 0.8)))
        branch(xs[-1], ys[-1], na, length * rng.uniform(0.68, 0.82), depth - 1)

base_y = cy - 4 * S
branch(cx, base_y, math.pi / 2, 150 * S, 8)
T = np.array(tips)
# canopy: particles scattered around tips, many dim specks, a few bright glints
m = int(90000 * S * S * 1.3)
src = T[rng.integers(0, len(T), m)]
r = np.abs(rng.normal(0, 30 * S, m)); th = rng.uniform(0, 2 * math.pi, m)
px = src[:, 0] + r * np.cos(th) * 1.2; py = src[:, 1] + r * np.sin(th) * 0.9
cidx = rng.choice(len(pal), m, p=[.18, .26, .22, .12, .12, .1])
splat(px, py, pal[cidx], 0.045 * rng.random(m) ** 2 + 0.008)
# domed crown fill, clumpy: blobs of particles inside a flattened half ellipse
ccx, ccy = cx, base_y - 300 * S
blobs = 260
bx = ccx + rng.uniform(-1, 1, blobs) * 330 * S
by = ccy + rng.uniform(-1, 0.75, blobs) * 140 * S
keep = ((bx - ccx) / (330 * S)) ** 2 + ((by - ccy) / (150 * S)) ** 2 < 1
bx, by = bx[keep], by[keep]
per = int(70000 * S * S * 1.3) // len(bx)
qx = np.repeat(bx, per) + rng.normal(0, 26 * S, per * len(bx))
qy = np.repeat(by, per) + rng.normal(0, 18 * S, per * len(bx))
qc = rng.choice(len(pal), len(qx), p=[.18, .26, .22, .12, .12, .1])
splat(qx, qy, pal[qc], 0.04 * rng.random(len(qx)) ** 2 + 0.006)
px = np.concatenate([px, qx]); py = np.concatenate([py, qy]); cidx = np.concatenate([cidx, qc]); m = len(px)
g = int(9000 * S * S)
gi = rng.integers(0, m, g)
gc = pal[rng.choice([1, 2, 3, 4, 5, 0], g, p=[.24, .24, .16, .14, .12, .1])]
splat(px[gi], py[gi], gc, 0.3 + 0.8 * rng.random(g) ** 4)
# soft glow where the trunk meets the rings
splat(cx + rng.normal(0, 30 * S, 6000), base_y + rng.normal(0, 5 * S, 6000), np.array([[1, .8, .6]] * 6000), np.full(6000, 0.03))

# ---- Tone mapping and bloom ----
flush()
img = buf.reshape(3, H, W)
def box(a, r, axis):
    r = max(1, int(r))
    p = np.pad(a, [(r + 1, r) if i == axis else (0, 0) for i in range(2)], mode="edge")
    c = np.cumsum(p, axis=axis)
    hi = np.take(c, range(2 * r + 1, c.shape[axis]), axis=axis)
    lo = np.take(c, range(0, c.shape[axis] - 2 * r - 1), axis=axis)
    return (hi - lo) / (2 * r + 1)
def blur(ch, rad):
    r = rad * 0.9
    for _ in range(3):
        ch = box(box(ch, r, 0), r, 1)
    return ch
bloom = np.stack([0.35 * blur(img[c], 2.5 * S) + 0.22 * blur(img[c], 12 * S) + 0.18 * blur(img[c], 70 * S) for c in range(3)])
hdr = img + bloom
ldr = 1 - np.exp(-hdr * 1.35)
# fade top into #0D0D0D and vignette the sides
yy = np.linspace(0, 1, H)[:, None]; xx = np.linspace(-1, 1, W)[None, :]
vign = np.clip(1 - 0.35 * xx ** 4, 0, 1)
ldr = ldr * vign
bg = 13 / 255
top = np.clip((yy - 0.02) / 0.30, 0, 1) ** 1.5
ldr = bg + (np.maximum(ldr, 0)) * (1 - bg) * np.maximum(top, (ldr > 0) * 0)
ldr = np.clip(ldr, 0, 1) ** (1 / 1.1)
rgb = (np.moveaxis(ldr, 0, -1) * 255 + rng.random((H, W, 1)) - 0.5).clip(0, 255).astype(np.uint8)
Image.fromarray(rgb).save(out, quality=72, method=6) if out.endswith(".webp") else Image.fromarray(rgb).save(out)
print("ok", out)
