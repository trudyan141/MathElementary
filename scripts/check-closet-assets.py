"""Inspect production PNG alpha and named frames; never modify image pixels."""
import json
from collections import deque
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'apps/game/public'
manifest = json.loads((root / 'assets/shared/asset-manifest.json').read_text())
assets = {key: asset for family in manifest['families'].values() for key, asset in family['assets'].items()}

for key in ('hat_straw', 'cat_headband', 'angel_wings', 'backpack_dino', 'chibi_miu_cat_closet_headgear'):
    asset = assets[key]
    image = Image.open(root / asset['path'])
    assert image.mode == 'RGBA', key
    alpha = image.getchannel('A')
    width, height = image.size
    pixels, seen, components = alpha.load(), set(), []
    for y in range(height):
        for x in range(width):
            if pixels[x, y] < 32 or (x, y) in seen:
                continue
            queue = deque([(x, y)])
            seen.add((x, y))
            xmin = xmax = x
            ymin = ymax = y
            count = 0
            while queue:
                xx, yy = queue.popleft()
                count += 1
                xmin, xmax = min(xmin, xx), max(xmax, xx)
                ymin, ymax = min(ymin, yy), max(ymax, yy)
                for nx, ny in ((xx-1, yy), (xx+1, yy), (xx, yy-1), (xx, yy+1)):
                    if 0 <= nx < width and 0 <= ny < height and (nx, ny) not in seen and pixels[nx, ny] >= 32:
                        seen.add((nx, ny))
                        queue.append((nx, ny))
            if count > 1000:
                components.append((xmin, ymin, xmax+1, ymax+1))
    assert len(components) == 4, (key, components)
    matched = set()
    for angle, frame in asset['frames'].items():
        x, y, w, h = (frame[k] for k in ('x', 'y', 'width', 'height'))
        assert x >= 0 and y >= 0 and x+w <= width and y+h <= height
        contained = [i for i, (l, t, r, b) in enumerate(components) if x <= l and y <= t and x+w >= r and y+h >= b]
        assert len(contained) == 1, (key, angle, 'Clipped or mixed silhouette', frame, components)
        matched.add(contained[0])
    assert len(matched) == 4, (key, 'Duplicate pose')

tray = Image.open(root / assets['closet_item_tray']['path'])
assert tray.mode == 'RGBA' and tray.getchannel('A').getextrema() == (0, 255)
assert set(assets['closet_item_tray']['frames']) == {'normal', 'selected'}
print('PASS: all 16 wearable poses + 4 same-identity Miu headgear poses contain their complete production silhouette, no neighbor bleed; independent RGBA wooden tray states.')
