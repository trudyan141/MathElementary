#!/usr/bin/env python3
"""
Batch Game Asset Generator — Math for Kids (Phaser 4.2.1)
=========================================================
Hệ thống tự động hóa tạo Game Assets hàng loạt cho toàn bộ các màn hình game (Phase 1 & Phase 3).
Hỗ trợ cả 2 Giải Pháp Miễn Phí (100% Free):
  1. Google Gemini (Imagen 3) — Dùng Free API Key từ aistudio.google.com (tự động đọc/lưu vào .env).
  2. Hugging Face FLUX.1 — HOÀN TOÀN MIỄN PHÍ, KHÔNG CẦN BẤT KỲ API KEY NÀO (qua gradio_client).
  (Kèm tùy chọn thứ 3: OpenAI DALL-E 3 trả phí nếu có sẵn key).

Tính năng:
  - Menu tương tác trực quan ngay trên Console Terminal.
  - Tự động nạp & ghi nhớ key vào file .env.
  - Tự động gắn Style Anchor của Art Bible (Chibi Storybook, viền nâu sô-cô-la #5C3D2E).
  - Tự động bóc tách nền Alpha trong suốt (Chroma key & edge feathering).
  - Tự động lưu đúng đường dẫn (apps/game/public/assets/shared/ hoặc phase1/).
  - Tự động đồng bộ vào asset-manifest.json.
  - Hỗ trợ chạy tương tác hoặc qua CLI flags (--screen, --all, --provider, --dry-run).

Sử dụng:
  python3 scripts/batch-generate-assets.py
  python3 scripts/batch-generate-assets.py --screen 00C --provider flux
  python3 scripts/batch-generate-assets.py --screen 00C --provider gemini
  python3 scripts/batch-generate-assets.py --screen 00C --dry-run
"""

import os
import sys
import json
import base64
import argparse
from io import BytesIO
from pathlib import Path
from typing import Dict, Any, List, Optional

# Kiểm tra thư viện cơ bản
try:
    import requests
    from PIL import Image
    import numpy as np
except ImportError as e:
    print(f"❌ Thiếu thư viện: {e}")
    print("Vui lòng cài đặt: python3 -m pip install requests pillow numpy")
    sys.exit(1)

# Thư mục gốc dự án
REPO_ROOT = Path(__file__).resolve().parent.parent
ENV_FILE = REPO_ROOT / ".env"
PUBLIC_DIR = REPO_ROOT / "apps" / "game" / "public"
SHARED_MANIFEST = PUBLIC_DIR / "assets" / "shared" / "asset-manifest.json"
PHASE1_MANIFEST = PUBLIC_DIR / "assets" / "phase1" / "asset-manifest.json"

# ==============================================================================
# 🔑 1. ĐỌC VÀ GHI FILE .ENV
# ==============================================================================
def load_env_file():
    """Tự động nạp các biến từ file .env nếu có."""
    if not ENV_FILE.exists():
        return
    try:
        with open(ENV_FILE, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, val = line.split("=", 1)
                    key = key.strip()
                    val = val.strip().strip('"').strip("'")
                    if key and key not in os.environ:
                        os.environ[key] = val
    except Exception as e:
        print(f"⚠️ Không thể đọc file .env: {e}")

def save_key_to_env(key_name: str, key_value: str):
    """Lưu API Key vào file .env để lần sau tự động nhận diện."""
    lines = []
    found = False
    if ENV_FILE.exists():
        with open(ENV_FILE, "r", encoding="utf-8") as f:
            for line in f:
                if line.strip().startswith(f"{key_name}="):
                    lines.append(f'{key_name}="{key_value}"\n')
                    found = True
                else:
                    lines.append(line)
    if not found:
        lines.append(f'\n# Free API Key for AI Asset Generator\n{key_name}="{key_value}"\n')
    
    with open(ENV_FILE, "w", encoding="utf-8") as f:
        f.writelines(lines)
    os.environ[key_name] = key_value
    print(f"💾 Đã lưu thành công {key_name} vào file: {ENV_FILE.name}")

# Nạp .env ngay khi khởi động
load_env_file()

# ==============================================================================
# 🎨 2. ART BIBLE STYLE ENFORCEMENT & PROMPT TEMPLATES
# ==============================================================================
GLOBAL_STYLE_ANCHOR = (
    "2D Chibi Storybook style, cute hand-drawn fairytale illustration, "
    "soft warm dark chocolate brown outline #5C3D2E (3-4px width), "
    "warm pastel gouache watercolor palette, rich honey wood and soft foliage colors, "
    "completely isolated on a clean pure solid white background #FFFFFF, "
    "clean silhouette for alpha extraction, no background scene, no shadows on background, "
    "zero text, no words, no letters, no numbers, diegetic game UI element for kids age 5-7."
)

GLOBAL_NEGATIVE_PROMPT = (
    "photorealistic, 3D CGI render, shiny plastic, glossy gradient, neon colors, "
    "text, typography, watermark, logo, numbers, blurry edges, harsh black shadows, "
    "messy background, cut-off borders, complex environment."
)

# ==============================================================================
# 📋 3. DANH MỤC ASSETS ĐẶC TẢ TỪNG MÀN HÌNH (Phase 1 & Phase 3)
# ==============================================================================
ASSET_CATALOG: Dict[str, Dict[str, Any]] = {
    # --------------------------------------------------------------------------
    # Màn 00C — Loading đầu game (Initial Loading)
    # --------------------------------------------------------------------------
    "00C": {
        "screen_name": "Loading đầu game",
        "doc_ref": "docs/phases/phase-01-mvp-client/02-asset-generation.md §8",
        "mockup_ref": "docs/ui-mockups/00C_loading.png",
        "items": [
            {
                "id": "loading_ribbon_sign",
                "scope": "shared",
                "category": "props/ui",
                "filename": "loading-ribbon-sign.png",
                "aspect_ratio": "16:9",
                "prompt": (
                    "A single curved wooden ribbon banner sign, shaped like an elegant flowing ribbon, "
                    "honey wood grain texture, soft dark chocolate brown outlines #5C3D2E. "
                    "Fresh green leafy vines wrapped gently around edges and ribbon tails. "
                    "Central face is completely blank, clean, smooth wood for dynamic text rendering."
                )
            },
            {
                "id": "loading_wood_track",
                "scope": "shared",
                "category": "props/ui",
                "filename": "loading-wood-track.png",
                "aspect_ratio": "16:9",
                "prompt": (
                    "A horizontal diegetic wooden progress bar frame for 2D game. "
                    "Long rounded wooden plank with two cute wooden pegs nailed on top left and right. "
                    "Deep hollowed-out carved groove inside with rounded pill shape, empty inner slot. "
                    "Chocolate brown outline #5C3D2E, honey wood texture, empty center slot for progress fill."
                )
            },
            {
                "id": "mossy_rock",
                "scope": "shared",
                "category": "props/environment",
                "filename": "mossy-rock.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A smooth storybook forest boulder stone rock covered with soft green moss patches on top. "
                    "Flat top surface ideal as a character standing pedestal, warm gentle gray stone texture, "
                    "soft chocolate brown outline #5C3D2E, isolated on pure white background."
                )
            },
            {
                "id": "star_particle",
                "scope": "shared",
                "category": "fx",
                "filename": "star-particle.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A single cute chibi 5-pointed golden star, glowing soft butter yellow pastel, "
                    "chubby rounded points, soft chocolate brown outline #5C3D2E, "
                    "sparkle twinkle glint, isolated on pure white background."
                )
            },
            {
                "id": "acorn_particle",
                "scope": "shared",
                "category": "fx",
                "filename": "acorn-particle.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A single cute chibi oak acorn with textured cap, warm chestnut brown polished nut, "
                    "soft chocolate brown outline #5C3D2E, isolated on pure white background."
                )
            },
            {
                "id": "nene_celebrate_acorn",
                "scope": "shared",
                "category": "characters/nene",
                "filename": "nene-celebrate-acorn.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "Chibi squirrel mascot Nene standing happily, wearing a tiny brown leather crossbody satchel, "
                    "holding up a glowing golden acorn high in one hand with joy. Big curious dark eyes, "
                    "fluffy curled tail, soft warm brown and cream fur, chocolate brown outline #5C3D2E."
                )
            }
        ]
    },

    # --------------------------------------------------------------------------
    # Màn 00B — Google Auth 1-chạm
    # --------------------------------------------------------------------------
    "00B": {
        "screen_name": "Đăng nhập Google 1-chạm",
        "doc_ref": "docs/phases/phase-01-mvp-client/02-asset-generation.md §8 (00B)",
        "mockup_ref": "docs/ui-mockups/00B_google_auth.png",
        "items": [
            {
                "id": "nene_magic_key",
                "scope": "shared",
                "category": "props/auth",
                "filename": "nene-key.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A small magical fairytale wooden key, head shaped like an acorn or cute leaf, "
                    "warm golden brass shine highlights on warm wood, chocolate brown outline #5C3D2E."
                )
            },
            {
                "id": "parchment_modal_frame",
                "scope": "shared",
                "category": "props/ui",
                "filename": "parchment-modal.png",
                "aspect_ratio": "4:3",
                "prompt": (
                    "A diegetic storybook parchment scroll paper window dialog frame, "
                    "warm aged ivory parchment texture, rolled wooden rod edges at top and bottom, "
                    "completely blank center area for text, chocolate brown outline #5C3D2E."
                )
            }
        ]
    },

    # --------------------------------------------------------------------------
    # Màn 01 — Chọn Nhân Vật (Character Select)
    # --------------------------------------------------------------------------
    "01": {
        "screen_name": "Tạo hồ sơ bé & Chọn nhân vật Chibi",
        "doc_ref": "docs/phases/phase-01-mvp-client/02-asset-generation.md §5 & §8",
        "mockup_ref": "docs/ui-mockups/01_character_select.png",
        "items": [
            {
                "id": "ui_avatar_frame_default",
                "scope": "shared",
                "category": "props/ui",
                "filename": "avatar-frame-default.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A circular diegetic wooden avatar picture frame badge for game UI, "
                    "honey oak wood carved ring, leafy green sprig on top, inner circular transparent opening, "
                    "chocolate brown outline #5C3D2E, isolated on pure white background."
                )
            },
            {
                "id": "ui_avatar_frame_selected",
                "scope": "shared",
                "category": "props/ui",
                "filename": "avatar-frame-selected.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A circular diegetic wooden avatar frame with a radiant golden glow halo and golden star badge on top, "
                    "representing selected active state, chocolate brown outline #5C3D2E."
                )
            }
        ]
    },

    # --------------------------------------------------------------------------
    # Màn 03 — Cơ Chế Chạm & Đếm (Tap & Count Táo Đỏ)
    # --------------------------------------------------------------------------
    "03": {
        "screen_name": "Mini-game Đếm Táo (Tap and Count)",
        "doc_ref": "docs/phases/phase-01-mvp-client/02-asset-generation.md §8 (03)",
        "mockup_ref": "docs/ui-mockups/03_tap_and_count.png",
        "items": [
            {
                "id": "apple_red",
                "scope": "shared",
                "category": "props/fruit",
                "filename": "apple-red.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A single ripe plump storybook red apple, glossy round body, cute brown stem with one fresh green leaf, "
                    "chocolate brown outline #5C3D2E, delicious vibrant ruby and coral red tones."
                )
            },
            {
                "id": "apple_counted",
                "scope": "shared",
                "category": "props/fruit",
                "filename": "apple-counted.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "The same ripe plump red apple, but with a glowing golden sparkle halo around it, "
                    "representing counted status, chocolate brown outline #5C3D2E."
                )
            }
        ]
    },

    # --------------------------------------------------------------------------
    # Màn 03A — Kéo Thả Vào Giỏ (Drag & Drop)
    # --------------------------------------------------------------------------
    "03A": {
        "screen_name": "Mini-game Kéo Thả Vào Giỏ",
        "doc_ref": "docs/phases/phase-01-mvp-client/02-asset-generation.md §8 (03A)",
        "mockup_ref": "docs/ui-mockups/03A_drag_and_drop.png",
        "items": [
            {
                "id": "wicker_basket",
                "scope": "shared",
                "category": "props/game",
                "filename": "basket.png",
                "aspect_ratio": "1:1",
                "prompt": (
                    "A wide woven wicker basket with sturdy arched handle, warm golden straw woven texture, "
                    "wide open top ready to receive items, chocolate brown outline #5C3D2E."
                )
            }
        ]
    }
}

# ==============================================================================
# ✂️ 4. THUẬT TOÁN BÓC TÁCH NỀN ALPHA & FEATHERING VIỀN NÂU #5C3D2E
# ==============================================================================
def remove_white_background(img: Image.Image, tolerance: int = 240) -> Image.Image:
    """
    Bóc tách nền trắng #FFFFFF thành kênh Alpha trong suốt.
    Bảo toàn sắc nét viền sô-cô-la #5C3D2E, không để lại halo viền trắng.
    """
    img = img.convert("RGBA")
    arr = np.array(img)

    r = arr[:, :, 0].astype(np.int32)
    g = arr[:, :, 1].astype(np.int32)
    b = arr[:, :, 2].astype(np.int32)

    # Điểm ảnh nền trắng: R, G, B đều lớn hơn ngưỡng tolerance và độ lệch màu nhỏ
    is_white = (r >= tolerance) & (g >= tolerance) & (b >= tolerance) & (np.abs(r - g) < 20) & (np.abs(g - b) < 20)

    # Đặt alpha = 0 cho nền trắng
    arr[:, :, 3] = np.where(is_white, 0, arr[:, :, 3])

    # Khử viền trắng nhẹ quanh mép (soft fringe suppression)
    semi_edge = (r > 200) & (g > 200) & (b > 200) & (arr[:, :, 3] > 0)
    arr[:, :, 3] = np.where(semi_edge, (arr[:, :, 3] * 0.5).astype(np.uint8), arr[:, :, 3])

    return Image.fromarray(arr, "RGBA")

# ==============================================================================
# 🌐 5. CÁC ENGINE TẠO ẢNH (GEMINI FREE / FLUX FREE / OPENAI)
# ==============================================================================
def generate_with_gemini(prompt: str, aspect_ratio: str, api_key: str) -> bytes:
    """Gọi Google Gemini Imagen 3 (imagen-3.0-generate-002) qua Free API Key."""
    url = f"https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key={api_key}"
    
    ar_map = {"1:1": "1:1", "16:9": "16:9", "4:3": "4:3", "9:16": "9:16"}
    ar_val = ar_map.get(aspect_ratio, "1:1")

    payload = {
        "instances": [{"prompt": prompt}],
        "parameters": {
            "sampleCount": 1,
            "aspectRatio": ar_val,
            "outputMimeType": "image/png"
        }
    }

    headers = {"Content-Type": "application/json"}
    print(f"   📡 [Google Gemini Free] Đang gửi yêu cầu (tỉ lệ {ar_val})...")
    resp = requests.post(url, headers=headers, json=payload, timeout=60)
    
    if resp.status_code != 200:
        raise RuntimeError(f"Gemini API Error {resp.status_code}: {resp.text}")

    data = resp.json()
    b64_str = data["predictions"][0]["bytesBase64Encoded"]
    return base64.b64decode(b64_str)


def generate_with_flux(prompt: str, aspect_ratio: str) -> bytes:
    """Gọi Hugging Face FLUX.1 qua gradio_client (HOÀN TOÀN MIỄN PHÍ, KHÔNG CẦN KEY)."""
    try:
        from gradio_client import Client
    except ImportError:
        raise RuntimeError("Vui lòng cài đặt: python3 -m pip install gradio_client")

    print("   📡 [Hugging Face FLUX] Kết nối đến Free Space (black-forest-labs/FLUX.1-schnell)...")
    client = Client("black-forest-labs/FLUX.1-schnell")

    # Xác định kích thước theo aspect ratio
    width, height = 1024, 1024
    if aspect_ratio == "16:9":
        width, height = 1280, 720
    elif aspect_ratio == "4:3":
        width, height = 1024, 768
    elif aspect_ratio == "9:16":
        width, height = 720, 1280

    print(f"   ⏳ [Hugging Face FLUX] Đang xử lý tạo ảnh ({width}x{height})...")
    result = client.predict(
        prompt=prompt,
        seed=0,
        randomize_seed=True,
        width=width,
        height=height,
        num_inference_steps=4,
        api_name="/infer"
    )

    # result có thể trả về filepath string hoặc (filepath, seed) hoặc dict
    if isinstance(result, (tuple, list)):
        img_info = result[0]
    else:
        img_info = result

    if isinstance(img_info, str) and os.path.exists(img_info):
        with open(img_info, "rb") as f:
            return f.read()
    elif isinstance(img_info, dict) and img_info.get("path") and os.path.exists(img_info["path"]):
        with open(img_info["path"], "rb") as f:
            return f.read()
    elif isinstance(img_info, dict) and img_info.get("url"):
        resp = requests.get(img_info["url"], timeout=30)
        return resp.content
    else:
        raise RuntimeError(f"Không tìm thấy đường dẫn ảnh kết quả từ FLUX: {result}")


def generate_with_openai(prompt: str, aspect_ratio: str, api_key: str) -> bytes:
    """Gọi OpenAI DALL-E 3 qua REST API."""
    url = "https://api.openai.com/v1/images/generations"
    
    if aspect_ratio == "16:9":
        size = "1792x1024"
    elif aspect_ratio == "9:16":
        size = "1024x1792"
    else:
        size = "1024x1024"

    payload = {
        "model": "dall-e-3",
        "prompt": prompt,
        "n": 1,
        "size": size,
        "response_format": "b64_json"
    }

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    print(f"   📡 [OpenAI DALL-E 3] Đang gửi yêu cầu ({size})...")
    resp = requests.post(url, headers=headers, json=payload, timeout=60)

    if resp.status_code != 200:
        raise RuntimeError(f"OpenAI API Error {resp.status_code}: {resp.text}")

    data = resp.json()
    b64_str = data["data"][0]["b64_json"]
    return base64.b64decode(b64_str)

# ==============================================================================
# 💾 6. ĐỒNG BỘ ASSET VÀO MANIFEST
# ==============================================================================
def update_manifest(item: Dict[str, Any], target_rel_path: str):
    """Cập nhật bản ghi asset mới vào asset-manifest.json tương ứng."""
    manifest_file = SHARED_MANIFEST if item["scope"] == "shared" else PHASE1_MANIFEST
    if not manifest_file.exists():
        manifest_data = {"canonical_assets": {}}
    else:
        try:
            with open(manifest_file, "r", encoding="utf-8") as f:
                manifest_data = json.load(f)
        except Exception:
            manifest_data = {"canonical_assets": {}}

    key = item["id"]
    manifest_data.setdefault("canonical_assets", {})[key] = {
        "file": target_rel_path,
        "scope": item["scope"],
        "category": item["category"],
        "style": "Chibi Storybook #5C3D2E",
        "status": "ready"
    }

    with open(manifest_file, "w", encoding="utf-8") as f:
        json.dump(manifest_data, f, indent=2, ensure_ascii=False)
    print(f"   📝 Đã ghi nhận '{key}' vào {manifest_file.name}")

# ==============================================================================
# 🚀 7. XỬ LÝ SINH MỘT ASSET
# ==============================================================================
def process_item(item: Dict[str, Any], provider: str, gemini_key: Optional[str], openai_key: Optional[str], dry_run: bool = False):
    """Xử lý sinh, tách nền và lưu 1 asset."""
    item_id = item["id"]
    scope = item["scope"]
    category = item["category"]
    filename = item["filename"]
    aspect_ratio = item.get("aspect_ratio", "1:1")

    target_dir = PUBLIC_DIR / "assets" / scope / category
    target_dir.mkdir(parents=True, exist_ok=True)
    target_file = target_dir / filename
    rel_path = f"assets/{scope}/{category}/{filename}"

    full_prompt = f"{item['prompt']} {GLOBAL_STYLE_ANCHOR}"

    print(f"\n📦 [{item_id}] -> {rel_path}")
    print(f"   💡 Prompt: {full_prompt[:110]}...")

    if dry_run:
        print("   🔍 [DRY RUN] Đã kiểm tra cấu hình thành công.")
        return

    image_bytes = None
    try:
        if provider == "gemini":
            if not gemini_key:
                print("   ❌ Lỗi: Thiếu GEMINI_API_KEY")
                return
            image_bytes = generate_with_gemini(full_prompt, aspect_ratio, gemini_key)
        elif provider == "flux":
            image_bytes = generate_with_flux(full_prompt, aspect_ratio)
        elif provider == "openai":
            if not openai_key:
                print("   ❌ Lỗi: Thiếu OPENAI_API_KEY")
                return
            image_bytes = generate_with_openai(full_prompt, aspect_ratio, openai_key)
        else:
            print(f"   ❌ Provider không hợp lệ: {provider}")
            return
    except Exception as err:
        print(f"   ❌ Lỗi khi sinh ảnh: {err}")
        return

    # Tách nền Alpha
    raw_img = Image.open(BytesIO(image_bytes))
    print("   ✂️ Đang bóc tách nền Alpha trong suốt bảo toàn nét sô-cô-la #5C3D2E...")
    clean_img = remove_white_background(raw_img)

    clean_img.save(target_file, "PNG", optimize=True)
    print(f"   ✅ Đã lưu: {target_file} ({clean_img.width}x{clean_img.height})")

    # Lưu sidecar prompt
    sidecar_file = target_dir / f"{Path(filename).stem}.prompt.md"
    sidecar_content = (
        f"# Sidecar Prompt — {item_id}\n\n"
        f"- File: `{rel_path}`\n"
        f"- Provider: `{provider}`\n"
        f"- Aspect Ratio: `{aspect_ratio}`\n"
        f"- Prompt:\n```text\n{full_prompt}\n```\n"
        f"- Negative Prompt:\n```text\n{GLOBAL_NEGATIVE_PROMPT}\n```\n"
    )
    with open(sidecar_file, "w", encoding="utf-8") as f:
        f.write(sidecar_content)

    update_manifest(item, rel_path)

# ==============================================================================
# 🖥️ 8. GIAO DIỆN TƯƠNG TÁC CONSOLE (INTERACTIVE PROMPT)
# ==============================================================================
def interactive_menu() -> tuple[str, Optional[str], Optional[str], List[Dict[str, Any]]]:
    """Hiển thị menu tương tác trực quan ngay trên terminal."""
    print("\n" + "=" * 70)
    print("🎨 BATCH GAME ASSET GENERATOR — MATH FOR KIDS (100% FREE ASSET PIPELINE)")
    print("=" * 70)
    print("Chọn giải pháp tạo ảnh miễn phí:")
    print("  [1] 🌟 Google Gemini Imagen 3 (Chất lượng cao, nhanh — Dùng Free API Key)")
    print("  [2] 🚀 Hugging Face FLUX.1    (100% Miễn phí — KHÔNG CẦN BẤT KỲ API KEY NÀO)")
    print("  [3] 💼 OpenAI DALL-E 3        (Trả phí — Cần OPENAI_API_KEY)")
    print("=" * 70)

    choice = input("👉 Nhập lựa chọn của bạn [1, 2 hoặc 3] (Mặc định 1): ").strip()
    if choice == "2":
        provider = "flux"
        gemini_key = None
        openai_key = None
        print("✅ Bạn đã chọn: Hugging Face FLUX.1 (100% Free, No API Key needed)")
    elif choice == "3":
        provider = "openai"
        gemini_key = None
        openai_key = os.environ.get("OPENAI_API_KEY")
        if not openai_key:
            print("\n👉 Chưa tìm thấy OPENAI_API_KEY trong môi trường.")
            openai_key = input("Vui lòng nhập OPENAI_API_KEY (sk-...): ").strip()
            if openai_key:
                save_key_to_env("OPENAI_API_KEY", openai_key)
    else:
        provider = "gemini"
        openai_key = None
        gemini_key = os.environ.get("GEMINI_API_KEY")
        if gemini_key:
            print(f"✅ Đã tìm thấy GEMINI_API_KEY sẵn trong môi trường / .env ({gemini_key[:8]}...)")
        else:
            print("\n👉 Chưa tìm thấy GEMINI_API_KEY trong file .env.")
            print("📌 Lấy Free Key 0đ (không cần thẻ tín dụng) tại: https://aistudio.google.com/")
            user_input_key = input("Vui lòng dán GEMINI_API_KEY vào đây: ").strip()
            if user_input_key:
                gemini_key = user_input_key
                save_choice = input("💾 Bạn có muốn lưu key này vào file .env để lần sau không cần hỏi lại? (Y/n): ").strip().lower()
                if save_choice != "n":
                    save_key_to_env("GEMINI_API_KEY", user_input_key)

    # Chọn màn hình cần tạo
    print("\n" + "-" * 70)
    print("📋 CHỌN MÀN HÌNH CẦN TẠO ASSETS:")
    screen_keys = list(ASSET_CATALOG.keys())
    for idx, sk in enumerate(screen_keys, 1):
        sdata = ASSET_CATALOG[sk]
        print(f"  [{idx}] Màn {sk:<4} — {sdata['screen_name']} ({len(sdata['items'])} assets)")
    print(f"  [A] Tất cả các màn trên ({sum(len(v['items']) for v in ASSET_CATALOG.values())} assets)")
    print("-" * 70)

    s_choice = input(f"👉 Chọn số màn hình [1-{len(screen_keys)}] hoặc [A] để chọn tất cả (Mặc định 1): ").strip()
    
    selected_items = []
    if s_choice.upper() == "A":
        for sk in screen_keys:
            selected_items.extend(ASSET_CATALOG[sk]["items"])
        print(f"🎯 Đã chọn toàn bộ: {len(selected_items)} assets.")
    else:
        try:
            sel_idx = int(s_choice) - 1
            if 0 <= sel_idx < len(screen_keys):
                chosen_key = screen_keys[sel_idx]
            else:
                chosen_key = screen_keys[0]
        except ValueError:
            chosen_key = screen_keys[0]

        selected_items = ASSET_CATALOG[chosen_key]["items"]
        print(f"🎯 Đã chọn: Màn [{chosen_key}] — {ASSET_CATALOG[chosen_key]['screen_name']} ({len(selected_items)} assets).")

    return provider, gemini_key, openai_key, selected_items

# ==============================================================================
# 🎯 9. MAIN FUNCTION
# ==============================================================================
def main():
    parser = argparse.ArgumentParser(description="Batch Game Asset Generator — Math for Kids")
    parser.add_argument("--screen", type=str, help="Mã màn hình cần sinh (00C, 00B, 01, 03)")
    parser.add_argument("--all", action="store_true", help="Sinh toàn bộ catalog")
    parser.add_argument("--list", action="store_true", help="Xem danh mục catalog")
    parser.add_argument("--provider", type=str, choices=["gemini", "flux", "openai"], help="Chọn AI Provider")
    parser.add_argument("--gemini-key", type=str, help="Truyền GEMINI_API_KEY")
    parser.add_argument("--dry-run", action="store_true", help="Kiểm tra prompt mà không gọi API")

    args = parser.parse_args()

    if args.list:
        print("\n========================================================")
        print("📋 DANH MỤC GAME ASSETS THEO MÀN HÌNH (Math for Kids)")
        print("========================================================")
        for screen_id, data in ASSET_CATALOG.items():
            print(f"\n🎮 Màn [{screen_id}] — {data['screen_name']}")
            for it in data["items"]:
                print(f"      • {it['id']:<24} -> {it['scope']}/{it['category']}/{it['filename']}")
        return

    # Nếu có cờ lệnh cụ thể (CLI mode)
    if args.screen or args.all:
        provider = args.provider or ("gemini" if os.environ.get("GEMINI_API_KEY") else "flux")
        gemini_key = args.gemini_key or os.environ.get("GEMINI_API_KEY")
        openai_key = os.environ.get("OPENAI_API_KEY")

        items_to_process = []
        if args.screen:
            sid = args.screen.upper()
            if sid not in ASSET_CATALOG:
                print(f"❌ Không tìm thấy màn '{sid}'!")
                return
            items_to_process = ASSET_CATALOG[sid]["items"]
        else:
            for sdata in ASSET_CATALOG.values():
                items_to_process.extend(sdata["items"])

        for it in items_to_process:
            process_item(it, provider, gemini_key, openai_key, args.dry_run)
        print("\n🎉 Hoàn thành xử lý batch assets!")
        return

    # Chế độ tương tác Console nếu không truyền cờ lệnh
    provider, gemini_key, openai_key, items_to_process = interactive_menu()

    print(f"\n🚀 Bắt đầu quá trình tạo asset qua Provider: [{provider.upper()}]...")
    for it in items_to_process:
        process_item(it, provider, gemini_key, openai_key, args.dry_run)

    print("\n🎉 Toàn bộ assets đã được xử lý xong và đồng bộ vào manifest!")

if __name__ == "__main__":
    main()
