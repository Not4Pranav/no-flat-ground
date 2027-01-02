#!/usr/bin/env python3
"""Generate Castelletto's procedural PBR textures and mood sky panoramas.

Deterministic, original code-generated assets. Two profiles are written:
  assets/phone/gen/full/   high quality for the Full profile
  assets/phone/gen/lite/   compact set for the Lite profile
"""

import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
GEN = ROOT / "assets" / "phone" / "gen"
INDEX = ROOT / "index.html"


def rng_for(*parts):
    seed = 0x9E3779B9
    for p in parts:
        if isinstance(p, str):
            for ch in p:
                seed = (seed ^ ord(ch)) * 16777619 & 0xFFFFFFFF
        else:
            seed = (seed ^ int(p)) * 16777619 & 0xFFFFFFFF
    return np.random.default_rng(seed)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a + 1e-9), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def tile_noise(shape, cells_y, cells_x, rng):
    h, w = shape
    cy = max(1, int(cells_y))
    cx = max(1, int(cells_x))
    grid = rng.random((cy, cx), dtype=np.float32)
    y = np.linspace(0.0, cy, h, endpoint=False, dtype=np.float32)
    x = np.linspace(0.0, cx, w, endpoint=False, dtype=np.float32)
    y0 = np.floor(y).astype(np.int32)
    x0 = np.floor(x).astype(np.int32)
    ty = y - y0
    tx = x - x0
    ty = ty * ty * (3.0 - 2.0 * ty)
    tx = tx * tx * (3.0 - 2.0 * tx)
    y1 = (y0 + 1) % cy
    x1 = (x0 + 1) % cx
    y0 = y0 % cy
    x0 = x0 % cx
    a = grid[y0[:, None], x0[None, :]]
    b = grid[y0[:, None], x1[None, :]]
    c = grid[y1[:, None], x0[None, :]]
    d = grid[y1[:, None], x1[None, :]]
    top = a + (b - a) * tx[None, :]
    bot = c + (d - c) * tx[None, :]
    return (top + (bot - top) * ty[:, None]).astype(np.float32)


def fbm(shape, rng, cells=4, octaves=5, gain=0.5, lac=2.0, stretch_x=1.0, stretch_y=1.0):
    h, w = shape
    out = np.zeros((h, w), dtype=np.float32)
    amp = 1.0
    norm = 0.0
    cy = float(cells) * stretch_y
    cx = float(cells) * stretch_x
    for _ in range(octaves):
        out += amp * tile_noise(shape, max(1, round(cy)), max(1, round(cx)), rng)
        norm += amp
        amp *= gain
        cy *= lac
        cx *= lac
    return out / max(1e-6, norm)


def norm01(a):
    lo = float(a.min())
    hi = float(a.max())
    if hi - lo < 1e-6:
        return np.zeros_like(a)
    return ((a - lo) / (hi - lo)).astype(np.float32)


def normal_map(height, strength=4.0):
    h = height.astype(np.float32)
    dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * 0.5
    dy = (np.roll(h, 1, axis=0) - np.roll(h, -1, axis=0)) * 0.5
    nx = -dx * strength
    ny = -dy * strength
    nz = np.ones_like(nx)
    inv = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz)
    n = np.empty(h.shape + (3,), dtype=np.float32)
    n[..., 0] = (nx * inv) * 0.5 + 0.5
    n[..., 1] = (ny * inv) * 0.5 + 0.5
    n[..., 2] = (nz * inv) * 0.5 + 0.5
    return np.clip(n * 255.0 + 0.5, 0, 255).astype(np.uint8)


def rgb_map(r, g, b):
    h, w = r.shape
    out = np.empty((h, w, 3), dtype=np.float32)
    out[..., 0] = r
    out[..., 1] = g
    out[..., 2] = b
    return np.clip(out * 255.0 + 0.5, 0, 255).astype(np.uint8)


def gray_rgb(g):
    return rgb_map(g, g, g)


def pack_orm(ao, rough, metal):
    h, w = ao.shape
    out = np.empty((h, w, 3), dtype=np.float32)
    out[..., 0] = ao
    out[..., 1] = rough
    out[..., 2] = metal
    return np.clip(out * 255.0 + 0.5, 0, 255).astype(np.uint8)


def pack_ormh(ao, rough, metal, height):
    base = pack_orm(ao, rough, metal)
    out = np.empty(base.shape[:2] + (4,), dtype=np.uint8)
    out[..., :3] = base
    out[..., 3] = np.clip(height * 255.0 + 0.5, 0, 255).astype(np.uint8)
    return out


def resize_f(arr, size):
    h, w = arr.shape[:2]
    if h == size and w == size:
        return arr
    if arr.ndim == 2:
        im = Image.fromarray(np.clip(arr * 255.0 + 0.5, 0, 255).astype(np.uint8))
        im = im.resize((size, size), Image.Resampling.LANCZOS)
        return np.asarray(im, dtype=np.float32) / 255.0
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    im = im.resize((size, size), Image.Resampling.LANCZOS)
    return np.asarray(im)


def write_webp(path, arr, quality, alpha_quality=88):
    path.parent.mkdir(parents=True, exist_ok=True)
    if arr.ndim == 2:
        arr = gray_rgb(arr / 255.0 if arr.dtype != np.uint8 else arr.astype(np.float32) / 255.0)
    if arr.dtype != np.uint8:
        arr = np.clip(arr * 255.0 + 0.5, 0, 255).astype(np.uint8)
    mode = "RGBA" if arr.shape[-1] == 4 else "RGB"
    img = Image.fromarray(arr, mode=mode)
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf:
        tmp = tf.name
    try:
        img.save(tmp, format="PNG", compress_level=3)
        cmd = ["cwebp", "-quiet", "-q", str(quality), "-m", "6"]
        if mode == "RGBA":
            cmd += ["-alpha_q", str(alpha_quality)]
        cmd += [tmp, "-o", str(path)]
        subprocess.run(cmd, check=True)
    finally:
        try:
            os.unlink(tmp)
        except OSError:
            pass


# ---------------------------------------------------------------------------
# Texture painters (neutral-ish albedo so the game's vertex tints set colour)
# ---------------------------------------------------------------------------

def cobble_mask(shape, cols, rows, rng, jitter=0.10, radius=1.0):
    h, w = shape
    u = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :] * cols
    v = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None] * rows
    row = np.floor(v).astype(np.int32)
    uoff = u + (row % 2) * 0.5
    col = np.floor(uoff).astype(np.int32) % cols
    fu = uoff - np.floor(uoff)
    fv = v - np.floor(v)
    rgrid = rng.random((rows, cols), dtype=np.float32)
    ox = (rng.random((rows, cols), dtype=np.float32) - 0.5) * jitter
    oy = (rng.random((rows, cols), dtype=np.float32) - 0.5) * jitter
    rx = (0.50 + 0.045 * rng.random((rows, cols), dtype=np.float32))
    ry = (0.50 + 0.045 * rng.random((rows, cols), dtype=np.float32))
    dx = (fu - 0.5 - ox[row % rows, col]) / rx[row % rows, col]
    dy = (fv - 0.5 - oy[row % rows, col]) / ry[row % rows, col]
    d = (np.abs(dx) ** 4.0 + np.abs(dy) ** 4.0) ** 0.25
    mask = 1.0 - smoothstep(radius * 0.84, radius * 1.02, d)
    shade = rgrid[row % rows, col]
    return mask.astype(np.float32), shade.astype(np.float32), d.astype(np.float32)


def make_stone(size, rng):
    h = w = size
    cols, rows = 4, 8
    u = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :] * cols
    v = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None] * rows
    row = np.floor(v).astype(np.int32)
    uoff = u + (row % 2) * 0.5
    col = np.floor(uoff).astype(np.int32) % cols
    fu = uoff - np.floor(uoff)
    fv = v - np.floor(v)
    rnd = rng.random((rows, cols), dtype=np.float32)[row % rows, col]
    edge = np.minimum(np.minimum(fu, 1.0 - fu) * 1.8, np.minimum(fv, 1.0 - fv) * 1.9)
    n1 = fbm((h, w), rng, cells=7, octaves=5)
    n2 = fbm((h, w), rng, cells=26, octaves=4)
    chips = smoothstep(0.62, 0.86, fbm((h, w), rng, cells=18, octaves=3))
    mortar = 1.0 - smoothstep(0.025, 0.085, edge + (n2 - 0.5) * 0.04)
    height = np.clip(0.72 + (rnd - 0.5) * 0.10 + (n1 - 0.5) * 0.18 + (n2 - 0.5) * 0.08 - chips * 0.10 - mortar * 0.34, 0.0, 1.0)
    tone = 0.72 + (rnd - 0.5) * 0.16 + (n1 - 0.5) * 0.24 + (n2 - 0.5) * 0.10 - chips * 0.06
    tone = np.clip(tone, 0.25, 0.98)
    mortar_tone = 0.47 + (n2 - 0.5) * 0.08
    col_r = tone * 1.02 + mortar * (mortar_tone - tone)
    col_g = tone * 0.93 + mortar * (mortar_tone * 0.94 - tone * 0.93)
    col_b = tone * 0.80 + mortar * (mortar_tone * 0.84 - tone * 0.80)
    albedo = rgb_map(col_r, col_g, col_b)
    rough = np.clip(0.78 + (n2 - 0.5) * 0.22 + mortar * 0.12, 0.45, 0.98)
    ao = np.clip(0.92 - mortar * 0.32 + (n1 - 0.5) * 0.08, 0.35, 1.0)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 6.5),
        "orm": pack_orm(ao, rough, np.zeros_like(ao)),
        "height": gray_rgb(norm01(height)),
        "packed": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": True,
        "material": "stone",
    }


def make_plaster(size, rng):
    h = w = size
    n = fbm((h, w), rng, cells=5, octaves=5)
    fine = fbm((h, w), rng, cells=34, octaves=4)
    sw = fbm((h, w), rng, cells=11, octaves=3, stretch_x=1.8)
    ridge = 1.0 - np.abs(2.0 * fbm((h, w), rng, cells=8, octaves=4) - 1.0)
    cracks = smoothstep(0.945, 0.992, ridge) * smoothstep(0.45, 0.72, fbm((h, w), rng, cells=4, octaves=3))
    stains = smoothstep(0.55, 0.82, fbm((h, w), rng, cells=5, octaves=4))
    height = np.clip(0.52 + (n - 0.5) * 0.22 + (sw - 0.5) * 0.10 + (fine - 0.5) * 0.045 - cracks * 0.16, 0.0, 1.0)
    tone = np.clip(0.83 + (n - 0.5) * 0.13 + (fine - 0.5) * 0.05 - stains * 0.055 - cracks * 0.12, 0.45, 0.98)
    albedo = rgb_map(tone * 1.02, tone * 0.98, tone * 0.91)
    rough = np.clip(0.82 + (fine - 0.5) * 0.16 + stains * 0.05 + cracks * 0.08, 0.55, 0.99)
    ao = np.clip(0.96 - stains * 0.05 - cracks * 0.26 + (sw - 0.5) * 0.06, 0.45, 1.0)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 3.6),
        "ormh": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": False,
        "material": "plaster",
    }


def make_blocks(size, rng):
    h = w = size
    cols, rows = 6, 6
    u = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :] * cols
    v = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None] * rows
    row = np.floor(v).astype(np.int32)
    uoff = u + (row % 2) * 0.5
    col = np.floor(uoff).astype(np.int32) % cols
    fu = uoff - np.floor(uoff)
    fv = v - np.floor(v)
    rnd = rng.random((rows, cols), dtype=np.float32)[row % rows, col]
    edge = np.minimum(np.minimum(fu, 1 - fu), np.minimum(fv, 1 - fv))
    n = fbm((h, w), rng, cells=9, octaves=4)
    fine = fbm((h, w), rng, cells=30, octaves=3)
    joint = 1.0 - smoothstep(0.025, 0.075, edge + (fine - 0.5) * 0.03)
    height = np.clip(0.68 + (rnd - 0.5) * 0.12 + (n - 0.5) * 0.16 - joint * 0.30, 0.0, 1.0)
    tone = np.clip(0.68 + (rnd - 0.5) * 0.16 + (n - 0.5) * 0.18 + (fine - 0.5) * 0.08 - joint * 0.20, 0.24, 0.96)
    albedo = rgb_map(tone * 1.01, tone * 0.97, tone * 0.90)
    rough = np.clip(0.80 + (fine - 0.5) * 0.17 + joint * 0.1, 0.45, 0.99)
    ao = np.clip(0.94 - joint * 0.30, 0.4, 1.0)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 5.2),
        "orm": pack_orm(ao, rough, np.zeros_like(ao)),
        "height": gray_rgb(norm01(height)),
        "packed": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": True,
        "material": "blocks",
    }


def make_wood(size, rng):
    h = w = size
    planks = 6
    u = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :] * planks
    v = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None]
    pi = np.floor(u).astype(np.int32) % planks
    fu = u - np.floor(u)
    grain = fbm((h, w), rng, cells=5, octaves=5, stretch_x=7.0, stretch_y=0.55)
    fine = fbm((h, w), rng, cells=14, octaves=4, stretch_x=5.0, stretch_y=0.8)
    scratch = fbm((h, w), rng, cells=24, octaves=3, stretch_x=9.0, stretch_y=1.8)
    prnd = rng.random(planks, dtype=np.float32)[pi]
    gap = 1.0 - smoothstep(0.018, 0.035, np.minimum(fu, 1 - fu))
    seam = np.exp(-((fu - 0.5) ** 2) / 0.0008) * 0.0
    knots = smoothstep(0.70, 0.86, fbm((h, w), rng, cells=9, octaves=3, stretch_x=3.0, stretch_y=0.8))
    height = np.clip(0.55 + (grain - 0.5) * 0.24 + (fine - 0.5) * 0.12 + (scratch - 0.5) * 0.07 - gap * 0.36 - knots * 0.12 + seam, 0.0, 1.0)
    tone = np.clip(0.76 + (prnd - 0.5) * 0.10 + (grain - 0.5) * 0.20 + (fine - 0.5) * 0.10 + (scratch - 0.5) * 0.06 - gap * 0.28 - knots * 0.14, 0.22, 0.95)
    albedo = rgb_map(tone * 1.02, tone * 0.90, tone * 0.72)
    rough = np.clip(0.76 + (fine - 0.5) * 0.22 + gap * 0.15, 0.42, 0.99)
    ao = np.clip(0.95 - gap * 0.30 - knots * 0.08, 0.4, 1.0)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 4.6),
        "orm": pack_orm(ao, rough, np.zeros_like(ao)),
        "height": gray_rgb(norm01(height)),
        "packed": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": True,
        "material": "wood",
    }


def make_concrete(size, rng):
    h = w = size
    n = fbm((h, w), rng, cells=6, octaves=5)
    fine = fbm((h, w), rng, cells=28, octaves=4)
    cracks = smoothstep(0.955, 0.995, 1.0 - np.abs(2.0 * fbm((h, w), rng, cells=7, octaves=4) - 1.0))
    stains = smoothstep(0.55, 0.85, fbm((h, w), rng, cells=4, octaves=4))
    height = np.clip(0.52 + (n - 0.5) * 0.16 + (fine - 0.5) * 0.08 - cracks * 0.18, 0.0, 1.0)
    tone = np.clip(0.69 + (n - 0.5) * 0.16 + (fine - 0.5) * 0.08 - stains * 0.07 - cracks * 0.13, 0.28, 0.94)
    albedo = rgb_map(tone, tone * 0.99, tone * 0.96)
    rough = np.clip(0.82 + (fine - 0.5) * 0.16 + stains * 0.05, 0.52, 0.99)
    ao = np.clip(0.95 - stains * 0.05 - cracks * 0.26, 0.42, 1.0)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 3.2),
        "ormh": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": False,
        "material": "concrete",
    }


def make_alloy(size, rng):
    h = w = size
    brush = fbm((h, w), rng, cells=4, octaves=4, stretch_x=12.0, stretch_y=1.0)
    fine = fbm((h, w), rng, cells=20, octaves=3, stretch_x=8.0, stretch_y=2.0)
    scratches = smoothstep(0.70, 0.90, fbm((h, w), rng, cells=16, octaves=3, stretch_x=10.0, stretch_y=1.3))
    height = np.clip(0.5 + (brush - 0.5) * 0.08 + (fine - 0.5) * 0.04 - scratches * 0.02, 0.0, 1.0)
    tone = np.clip(0.70 + (brush - 0.5) * 0.12 + (fine - 0.5) * 0.08 + scratches * 0.06, 0.35, 0.95)
    albedo = rgb_map(tone * 0.93, tone * 0.98, tone * 1.03)
    rough = np.clip(0.18 + (fine - 0.5) * 0.13 + scratches * 0.18 + (brush - 0.5) * 0.06, 0.06, 0.62)
    metal = np.full((h, w), 0.82, dtype=np.float32)
    ao = np.full((h, w), 1.0, dtype=np.float32)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 1.6),
        "orm": pack_orm(ao, rough, metal),
        "height": gray_rgb(norm01(height)),
        "packed": pack_ormh(ao, rough, metal, height),
        "four": True,
        "material": "alloy",
    }


def make_road(size, rng):
    h = w = size
    mask, shade, dist = cobble_mask((h, w), cols=12, rows=10, rng=rng, jitter=0.10, radius=1.0)
    patch = smoothstep(0.38, 0.68, fbm((h, w), rng, cells=5, octaves=3))
    stone = mask * patch
    n = fbm((h, w), rng, cells=10, octaves=5)
    fine = fbm((h, w), rng, cells=32, octaves=4)
    cracks = smoothstep(0.955, 0.995, 1.0 - np.abs(2.0 * fbm((h, w), rng, cells=8, octaves=4) - 1.0))
    asphalt = 1.0 - stone
    height = np.clip(0.22 + stone * (0.34 + shade * 0.16 + (n - 0.5) * 0.14) + (fine - 0.5) * 0.06 + asphalt * (n - 0.5) * 0.05 - cracks * 0.08, 0.0, 1.0)
    stone_tone = np.clip(0.56 + (shade - 0.5) * 0.22 + (n - 0.5) * 0.16 + (fine - 0.5) * 0.07, 0.28, 0.90)
    asphalt_tone = np.clip(0.22 + (n - 0.5) * 0.10 + (fine - 0.5) * 0.08, 0.08, 0.38)
    tone = stone_tone * stone + asphalt_tone * asphalt
    tone -= cracks * 0.08
    albedo = rgb_map(tone * 1.01, tone * 0.99, tone * 0.95)
    rough = np.clip(stone * (0.72 + (fine - 0.5) * 0.15) + asphalt * (0.52 + (n - 0.5) * 0.14) + cracks * 0.10, 0.28, 0.96)
    ao = np.clip(0.94 - (1.0 - stone) * 0.12 - cracks * 0.20, 0.45, 1.0)
    aged_tone = np.clip(tone * 0.80 + (n - 0.5) * 0.08, 0.05, 0.85)
    aged = rgb_map(aged_tone * 0.97, aged_tone * 0.98, aged_tone)
    return {
        "albedo": albedo,
        "aged": aged,
        "normal": normal_map(height, 7.0),
        "ormh": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": False,
        "material": "road",
    }


def make_roof(size, rng):
    h = w = size
    cols, rows = 8, 12
    u = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :] * cols
    v = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None] * rows
    row = np.floor(v).astype(np.int32)
    uoff = u + (row % 2) * 0.5
    col = np.floor(uoff).astype(np.int32) % cols
    fu = uoff - np.floor(uoff)
    fv = v - np.floor(v)
    rnd = rng.random((rows, cols), dtype=np.float32)[row % rows, col]
    ridge = np.cos((fu - 0.5) * np.pi)
    groove = 1.0 - smoothstep(0.0, 0.075, np.minimum(fu, 1.0 - fu))
    lip = smoothstep(0.11, 0.0, fv)
    n = fbm((h, w), rng, cells=12, octaves=4)
    fine = fbm((h, w), rng, cells=30, octaves=3)
    height = np.clip(0.36 + ridge * 0.30 - groove * 0.28 - lip * 0.16 + (rnd - 0.5) * 0.10 + (n - 0.5) * 0.08 + (fine - 0.5) * 0.04, 0.0, 1.0)
    tone = np.clip(0.78 + (rnd - 0.5) * 0.22 + ridge * 0.12 - groove * 0.30 - lip * 0.26 + (n - 0.5) * 0.10 + (fine - 0.5) * 0.05, 0.22, 0.98)
    albedo = rgb_map(tone * 1.03, tone * 0.94, tone * 0.84)
    rough = np.clip(0.74 + (fine - 0.5) * 0.18 + lip * 0.12 + groove * 0.08, 0.42, 0.98)
    ao = np.clip(0.94 - lip * 0.26 - groove * 0.24 - (1.0 - ridge) * 0.08, 0.40, 1.0)
    aged_tone = np.clip(tone * 0.78 + (n - 0.5) * 0.08, 0.18, 0.86)
    aged = rgb_map(aged_tone * 0.94, aged_tone * 0.94, aged_tone * 0.92)
    return {
        "albedo": albedo,
        "aged": aged,
        "normal": normal_map(height, 7.5),
        "ormh": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": False,
        "material": "roof",
    }


def make_cobble(size, rng):
    h = w = size
    mask, shade, dist = cobble_mask((h, w), cols=10, rows=10, rng=rng, jitter=0.09, radius=1.0)
    n = fbm((h, w), rng, cells=9, octaves=5)
    fine = fbm((h, w), rng, cells=32, octaves=4)
    joint = 1.0 - mask
    height = np.clip(0.26 + mask * (0.34 + (shade - 0.5) * 0.16 + (n - 0.5) * 0.14) + (fine - 0.5) * 0.06, 0.0, 1.0)
    stone_tone = np.clip(0.62 + (shade - 0.5) * 0.24 + (n - 0.5) * 0.16 + (fine - 0.5) * 0.06, 0.28, 0.94)
    joint_tone = np.clip(0.26 + (n - 0.5) * 0.10 + (fine - 0.5) * 0.05, 0.12, 0.42)
    tone = stone_tone * mask + joint_tone * joint
    albedo = rgb_map(tone * 1.04, tone * 0.99, tone * 0.88)
    rough = np.clip(mask * (0.70 + (fine - 0.5) * 0.16) + joint * 0.86, 0.42, 0.98)
    ao = np.clip(0.95 - joint * 0.38, 0.38, 1.0)
    return {
        "albedo": albedo,
        "normal": normal_map(height, 7.2),
        "orm": pack_orm(ao, rough, np.zeros_like(ao)),
        "height": gray_rgb(norm01(height)),
        "packed": pack_ormh(ao, rough, np.zeros_like(ao), height),
        "four": True,
        "material": "cobble",
    }


# ---------------------------------------------------------------------------
# Sky panoramas (2:1 equirectangular, image top = zenith)
# ---------------------------------------------------------------------------

def sky_clouds(h, w, rng, cells=6, octaves=6):
    n = fbm((h, w), rng, cells=cells, octaves=octaves, stretch_x=2.0, stretch_y=1.0)
    return n


def make_sky(mood, w, h, rng):
    x = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :]
    y = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None]
    yy = np.broadcast_to(y, (h, w))
    xx = np.broadcast_to(x, (h, w))
    # 0 = zenith at image top, 0.5 = horizon
    t = np.clip(yy / 0.5, 0.0, 1.0)
    clouds = sky_clouds(h, w, rng, cells=7, octaves=6)
    clouds2 = sky_clouds(h, w, rng, cells=16, octaves=4)
    cloud_mask = smoothstep(0.48, 0.72, clouds * 0.72 + clouds2 * 0.28)

    def col(top, horizon, bottom):
        c = np.empty((h, w, 3), dtype=np.float32)
        for k in range(3):
            sky_c = top[k] + (horizon[k] - top[k]) * (t ** 0.72)
            lower = horizon[k] * 0.72 + bottom[k] * 0.28
            c[..., k] = np.where(yy <= 0.5, sky_c, horizon[k] * (1.0 - smoothstep(0.5, 0.86, yy)) + bottom[k] * smoothstep(0.5, 0.86, yy))
        return c

    if mood == "day":
        c = col((0.23, 0.46, 0.76), (0.62, 0.78, 0.86), (0.15, 0.31, 0.42))
        # sun high in the west, with broad warm glow
        sx, sy = 0.54, 0.30
        d = np.sqrt(((xx - sx) * 2.0) ** 2 + (yy - sy) ** 2)
        glow = np.exp(-d * 7.5) * 0.30 + np.exp(-d * 28.0) * 0.65
        disc = smoothstep(0.022, 0.008, d)
        c += glow[..., None] * np.array([1.0, 0.88, 0.66], dtype=np.float32)
        c += disc[..., None] * np.array([1.0, 0.96, 0.82], dtype=np.float32) * 0.9
        cm = smoothstep(0.50, 0.74, clouds * 0.75 + clouds2 * 0.25)
        cm *= smoothstep(0.06, 0.22, yy) * (1.0 - smoothstep(0.40, 0.50, yy))
        cloud_col = np.array([0.91, 0.93, 0.95], dtype=np.float32) * (0.78 + 0.25 * clouds2[..., None])
        c = c * (1.0 - cm[..., None] * 0.76) + cloud_col * cm[..., None] * 0.76
        c[yy > 0.5] = c[yy > 0.5] * 0.72 + np.array([0.10, 0.20, 0.27], dtype=np.float32) * 0.28
    elif mood == "golden":
        c = col((0.20, 0.24, 0.48), (0.95, 0.60, 0.34), (0.20, 0.22, 0.34))
        sx, sy = 0.57, 0.47
        d = np.sqrt(((xx - sx) * 2.0) ** 2 + ((yy - sy) * 1.4) ** 2)
        glow = np.exp(-d * 4.6) * 0.52 + np.exp(-d * 18.0) * 0.55
        disc = smoothstep(0.030, 0.011, d)
        c += glow[..., None] * np.array([1.0, 0.64, 0.28], dtype=np.float32)
        c += disc[..., None] * np.array([1.0, 0.86, 0.52], dtype=np.float32)
        cm = smoothstep(0.46, 0.74, clouds * 0.70 + clouds2 * 0.30)
        cm *= smoothstep(0.04, 0.20, yy) * (1.0 - smoothstep(0.43, 0.50, yy)) * 0.72
        cloud_col = np.array([0.98, 0.70, 0.48], dtype=np.float32) * (0.72 + 0.30 * clouds2[..., None])
        c = c * (1.0 - cm[..., None]) + cloud_col * cm[..., None]
        c[yy > 0.5] = c[yy > 0.5] * 0.58 + np.array([0.22, 0.16, 0.18], dtype=np.float32) * 0.42
    elif mood == "rain":
        c = col((0.18, 0.22, 0.28), (0.48, 0.54, 0.60), (0.15, 0.18, 0.22))
        cm = smoothstep(0.40, 0.68, clouds * 0.62 + clouds2 * 0.38)
        cm = np.maximum(cm, smoothstep(0.25, 0.55, sky_clouds(h, w, rng, cells=4, octaves=5)))
        cloud_col = np.array([0.28, 0.33, 0.39], dtype=np.float32) * (0.65 + 0.50 * clouds2[..., None])
        c = c * (1.0 - cm[..., None] * 0.82) + cloud_col * cm[..., None] * 0.82
        c *= np.array([0.88, 0.94, 1.02], dtype=np.float32)
        c[yy > 0.5] = c[yy > 0.5] * 0.78 + np.array([0.13, 0.17, 0.21], dtype=np.float32) * 0.22
        # distant soft rain veils
        veil = smoothstep(0.58, 0.82, fbm((h, w), rng, cells=5, octaves=4, stretch_x=3.2))
        c = c * (1.0 - veil[..., None] * 0.12) + np.array([0.42, 0.47, 0.52], dtype=np.float32) * veil[..., None] * 0.12
    else:  # night
        c = col((0.025, 0.045, 0.115), (0.11, 0.15, 0.26), (0.025, 0.04, 0.075))
        stars = rng.random((h, w), dtype=np.float32)
        star_mask = (stars > 0.9993).astype(np.float32)
        star_mask *= (1.0 - smoothstep(0.34, 0.49, yy)) * smoothstep(0.02, 0.10, yy)
        twinkle = 0.6 + 0.4 * np.sin(xx * 90.0 + yy * 130.0)
        c += star_mask[..., None] * twinkle[..., None] * np.array([0.85, 0.90, 1.0], dtype=np.float32) * 0.9
        # moonlit cloud edges
        cm = smoothstep(0.52, 0.78, clouds * 0.72 + clouds2 * 0.28)
        cm *= (1.0 - smoothstep(0.42, 0.50, yy)) * smoothstep(0.05, 0.20, yy)
        c = c * (1.0 - cm[..., None] * 0.40) + np.array([0.16, 0.20, 0.30], dtype=np.float32) * cm[..., None] * 0.40
        # warm festival harbour glow at the horizon
        glow_band = np.exp(-((yy - 0.495) ** 2) / 0.0016) * (0.55 + 0.45 * np.sin(xx * 16.0 + 1.4) ** 2)
        c += glow_band[..., None] * np.array([0.42, 0.24, 0.10], dtype=np.float32) * 0.65
        # a few warm lights along the shoreline band
        lights = rng.random((h, w), dtype=np.float32)
        lmask = (lights > 0.9972).astype(np.float32) * np.exp(-((yy - 0.512) ** 2) / 0.00030)
        c += lmask[..., None] * np.array([1.0, 0.70, 0.30], dtype=np.float32) * 0.55
        c[yy > 0.5] = c[yy > 0.5] * 0.82 + np.array([0.03, 0.045, 0.075], dtype=np.float32) * 0.18
    # subtle vignette-free horizon haze and tone clamp; keep pixels safely below clipping
    c = np.clip(c, 0.0, 0.94)
    return np.clip(c * 255.0 + 0.5, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# Profile definitions and writers
# ---------------------------------------------------------------------------

MATERIALS = [
    ("stone", "stone", 1024, True),
    ("plaster", "plaster", 1024, True),
    ("blocks", "blocks", 512, False),
    ("wood", "wood", 512, False),
    ("concrete", "concrete", 512, False),
    ("alloy", "alloy", 512, False),
    ("road", "road", 1024, True),
    ("roof", "roof", 1024, True),
    ("cobble", "cobble", 1024, True),
]

PROFILES = {
    "full": {
        "primary": 1024,
        "secondary": 512,
        "orm": 512,
        "sky": (1024, 512),
        "q_map": 62,
        "q_normal": 64,
        "q_orm": 56,
        "q_sky": 56,
    },
    "lite": {
        "primary": 512,
        "secondary": 256,
        "orm": 256,
        "sky": (512, 256),
        "q_map": 52,
        "q_normal": 52,
        "q_orm": 48,
        "q_sky": 48,
    },
}


def material_res(profile, is_primary):
    return profile["primary"] if is_primary else profile["secondary"]


def write_material(out_dir, profile, name, res, is_primary):
    rng = rng_for("castelletto", name, out_dir.name)
    makers = {
        "stone": make_stone,
        "plaster": make_plaster,
        "blocks": make_blocks,
        "wood": make_wood,
        "concrete": make_concrete,
        "alloy": make_alloy,
        "road": make_road,
        "roof": make_roof,
        "cobble": make_cobble,
    }
    data = makers[name](res, rng)
    orm_res = min(profile["orm"], res) if orm_res_needed(is_primary, profile) else min(profile["orm"], res)
    if data["four"] and "orm" in data and data["orm"].shape[0] > orm_res:
        data["orm"] = resize_f(data["orm"], orm_res)
        data["height"] = resize_f(data["height"], orm_res)
    if (not data["four"]) and data.get("ormh") is not None and data["ormh"].shape[0] > orm_res:
        data["ormh"] = resize_f(data["ormh"], orm_res)
    qmap, qnor, qorm = profile["q_map"], profile["q_normal"], profile["q_orm"]
    write_webp(out_dir / (name + ".webp"), data["albedo"], qmap)
    write_webp(out_dir / (name + "-n.webp"), data["normal"], qnor)
    if data["four"]:
        write_webp(out_dir / (name + "-orm.webp"), data["orm"], qorm)
        write_webp(out_dir / (name + "-h.webp"), data["height"], qorm)
    else:
        write_webp(out_dir / (name + "-ormh.webp"), data["ormh"], qorm, alpha_quality=78)
    if data.get("aged") is not None:
        write_webp(out_dir / (name + "-aged.webp"), data["aged"], qmap)
    return data


def orm_res_needed(is_primary, profile):
    return profile["orm"]


def manifest_update():
    text = INDEX.read_text(encoding="utf-8")
    m = re.search(r'(<script type="application/json" id="asset-sizes">)(.*?)(</script>)', text, re.S)
    if not m:
        raise SystemExit("asset-sizes manifest not found")
    sizes = json.loads(m.group(2))
    for key in list(sizes):
        if key.startswith("phone/gen/"):
            del sizes[key]
    phone = ROOT / "assets" / "phone"
    for root, _, files in os.walk(GEN):
        for fname in sorted(files):
            if not fname.endswith(".webp"):
                continue
            full = Path(root) / fname
            rel = full.relative_to(phone).as_posix()
            sizes["phone/" + rel] = full.stat().st_size
    new_json = json.dumps(sizes, separators=(",", ":"), sort_keys=True)
    INDEX.write_text(text[: m.start(2)] + new_json + text[m.end(2):], encoding="utf-8")
    return new_json


def clean_legacy():
    old_tex = GEN / "tex"
    if old_tex.exists():
        shutil.rmtree(old_tex)
    for name in ("sky-castelletto.webp", "sky-castelletto-golden.webp"):
        p = GEN / name
        if p.exists():
            p.unlink()


def main():
    GEN.mkdir(parents=True, exist_ok=True)
    clean_legacy()
    total = {"full": 0, "lite": 0}
    for pname in ("full", "lite"):
        profile = PROFILES[pname]
        out_tex = GEN / pname / "tex"
        if out_tex.exists():
            shutil.rmtree(out_tex)
        out_tex.mkdir(parents=True, exist_ok=True)
        for name, maker_key, full_res, is_primary in MATERIALS:
            write_material(out_tex, profile, maker_key, material_res(profile, is_primary), is_primary)
        sw, sh = profile["sky"]
        for mood in ("day", "golden", "rain", "night"):
            rng = rng_for("castelletto-sky", mood, pname)
            arr = make_sky(mood, sw, sh, rng)
            write_webp(GEN / pname / ("sky-" + mood + ".webp"), arr, profile["q_sky"])
        for root, _, files in os.walk(GEN / pname):
            for fname in files:
                if fname.endswith(".webp"):
                    total[pname] += (Path(root) / fname).stat().st_size
        print(f"{pname} skin total: {total[pname]} bytes")
    manifest = manifest_update()
    print("manifest updated, entries:", manifest.count("phone/gen/"))
    print("combined skin total:", total["full"] + total["lite"], "bytes")


if __name__ == "__main__":
    main()
