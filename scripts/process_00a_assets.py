#!/usr/bin/env python3
import os
import sys
from PIL import Image, ImageFilter
import numpy as np
from collections import deque

BRAIN_DIR = "/Users/trunglk/.gemini/antigravity-ide/brain/53ce985a-d037-44b1-a98f-fa784ffde3cf"

def remove_background_floodfill(img_path, out_path, bg_color_target=(255, 255, 255), tolerance=28, feather=True):
    """
    Flood fills from the edges (top, bottom, left, right) to isolate background,
    leaving internal whites (e.g. eye whites, teeth) completely intact!
    """
    img = Image.open(img_path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    h, w, c = arr.shape
    
    # Calculate color distance to target
    tr, tg, tb = bg_color_target
    dist = np.sqrt((arr[:, :, 0] - tr)**2 + (arr[:, :, 1] - tg)**2 + (arr[:, :, 2] - tb)**2)
    
    # Visited mask for floodfill
    is_bg = np.zeros((h, w), dtype=bool)
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()

    # Seed all border pixels that match background within tolerance
    for x in range(w):
        for y in [0, h - 1]:
            if not visited[y, x] and dist[y, x] <= tolerance:
                visited[y, x] = True
                queue.append((y, x))
    for y in range(h):
        for x in [0, w - 1]:
            if not visited[y, x] and dist[y, x] <= tolerance:
                visited[y, x] = True
                queue.append((y, x))

    # 4-way BFS flood fill
    while queue:
        cy, cx = queue.popleft()
        is_bg[cy, cx] = True
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w:
                if not visited[ny, nx]:
                    visited[ny, nx] = True
                    if dist[ny, nx] <= tolerance:
                        queue.append((ny, nx))

    # Construct alpha channel
    alpha = np.where(is_bg, 0, 255).astype(np.uint8)
    
    # Feather alpha slightly around the borders for soft antialiasing
    if feather:
        alpha_img = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(radius=0.7))
        alpha = np.array(alpha_img)
        # Re-zero the definitively background areas
        alpha[is_bg & (dist <= tolerance * 0.8)] = 0
    
    out_arr = arr.astype(np.uint8)
    out_arr[:, :, 3] = alpha
    result = Image.fromarray(out_arr, mode="RGBA")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    result.save(out_path, format="PNG")
    print(f"Saved: {out_path} ({w}x{h})")

def copy_direct_png(img_path, out_path, resize=None):
    img = Image.open(img_path).convert("RGBA")
    if resize:
        img = img.resize(resize, Image.Resampling.LANCZOS)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    img.save(out_path, format="PNG")
    print(f"Saved: {out_path} ({img.width}x{img.height})")

def main():
    assets_map = [
        # Nene mascot
        ("nene_mascot_model_1790757591196.jpg", "apps/game/public/assets/shared/characters/nene/nene-model-reference.png", "transparent", (255, 255, 255), 32),
        ("nene_mascot_model_1790757591196.jpg", "apps/game/public/assets/shared/characters/nene/nene-idle.png", "transparent", (255, 255, 255), 32),
        ("nene_mascot_wave_1790757628006.jpg", "apps/game/public/assets/shared/characters/nene/nene-wave.png", "transparent", (255, 255, 255), 32),
        
        # Diegetic UI Props
        ("wooden_sign_plate_1790758027496.jpg", "apps/game/public/assets/shared/props/ui/wooden-sign.png", "transparent", (255, 255, 255), 35),
        ("cta_play_plate_1790758154716.jpg", "apps/game/public/assets/shared/props/ui/cta-play-plate.png", "transparent", (255, 255, 255), 35),
        ("cta_parent_plate_1790758285026.jpg", "apps/game/public/assets/shared/props/ui/cta-parent-plate.png", "transparent", (255, 255, 255), 35),
        ("leaf_particle_1790758360158.jpg", "apps/game/public/assets/shared/fx/leaf-particle.png", "transparent", (255, 255, 255), 35),
        
        # 00A Background Layers
        ("home_sky_1790757649628.jpg", "apps/game/public/assets/phase1/backgrounds/00A/sky.png", "direct", None, 0),
        ("home_far_hills_1790757741826.jpg", "apps/game/public/assets/phase1/backgrounds/00A/far-hills.png", "transparent", (255, 255, 255), 35),
        ("home_clouds_1790757767740.jpg", "apps/game/public/assets/phase1/backgrounds/00A/clouds.png", "transparent", (255, 222, 226), 45),
        ("home_mid_trees_1790757861666.jpg", "apps/game/public/assets/phase1/backgrounds/00A/mid-trees.png", "transparent", (255, 255, 255), 35),
        ("home_ground_1790757944397.jpg", "apps/game/public/assets/phase1/backgrounds/00A/ground.png", "transparent", (255, 255, 255), 35),
    ]

    for fname, out_rel, mode, bg_col, tol in assets_map:
        src = os.path.join(BRAIN_DIR, fname)
        out = os.path.join("/Users/trunglk/Documents/trung-github/MathElementary", out_rel)
        if mode == "direct":
            copy_direct_png(src, out, resize=(1920, 1080))
        elif mode == "transparent":
            remove_background_floodfill(src, out, bg_color_target=bg_col, tolerance=tol)

if __name__ == "__main__":
    main()
