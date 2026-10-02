#!/usr/bin/env python3
"""
Tạo seamless horizontal loop cho background bản đồ.
Làm cho mép trái (x=0) và mép phải (x=W) khớp nhau 100% để khi lặp tuần hoàn không lộ vệt nối.
"""
import sys
from PIL import Image
import numpy as np

def make_seamless_horizontal(img_path: str, blend_width: int = 160):
    img = Image.open(img_path).convert("RGBA")
    w, h = img.size
    arr = np.array(img, dtype=np.float32)

    # Dải blend ở mép trái và mép phải
    # Alpha mask tuyến tính từ 0.0 (tại x=0) đến 1.0 (tại x=blend_width)
    left_strip = arr[:, :blend_width, :].copy()
    right_strip = arr[:, w - blend_width:, :].copy()

    # Tạo dải chuyển tiếp mượt mà:
    # Ở mép phải (x từ w-blend_width đến w), nội dung dần chuyển sang nội dung của mép trái
    # Ở mép trái (x từ 0 đến blend_width), nội dung dần chuyển từ nội dung mép phải
    t = np.linspace(0.0, 1.0, blend_width, endpoint=False).reshape(1, blend_width, 1)

    # Làm cho mép x=0 và x=w có cùng một giá trị trung bình tại điểm nối (boundary)
    # arr[:, 0] == arr[:, w-1]
    blended_left = left_strip * t + right_strip * (1.0 - t)
    blended_right = right_strip * (1.0 - t) + left_strip * t

    arr[:, :blend_width, :] = blended_left
    arr[:, w - blend_width:, :] = blended_right

    # Đảm bảo chính xác 100% cột x=0 trùng cột x=w-1
    boundary = 0.5 * (arr[:, 0, :] + arr[:, w - 1, :])
    arr[:, 0, :] = boundary
    arr[:, w - 1, :] = boundary

    result = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGBA")
    result.save(img_path, format="PNG", optimize=True)
    print(f"✓ Seamless horizontal loop processed successfully: {img_path} ({w}x{h}, blend={blend_width}px)")

if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png"
    make_seamless_horizontal(path)
