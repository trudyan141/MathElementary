"""Scoped Mountain V1 -> V2 edge repair, authorized by Founder 09/10/2026.

Only for a visible seam (not a request to retouch minor color variation).
Never reads mockups; the AI runtime original and existing different outputs
are immutable. Run with bundled Python (Pillow + numpy).
"""
from pathlib import Path
import hashlib
import json
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'apps/game/public/assets/shared/backgrounds/measurement-mountain'
SOURCE = ASSETS / 'measurement-mountain-path-tile-v1.png'
TARGET = ASSETS / 'measurement-mountain-path-tile-v2.png'
EVIDENCE = ROOT / 'docs/phases/phase-03-grade1-expansion/reports/measurement-mountain-native-seam-v2.png'
SOURCE_SHA256 = 'ed8795cb233e417d9dfa1dfabefa4695e8e1282ab526d6ef4ff9c21cba38e0a4'
MARGIN, CLONE_CORE = 128, 24


def save_new_or_identical(path, pixels):
    if path.exists():
        with Image.open(path) as existing:
            if not np.array_equal(np.asarray(existing), pixels):
                raise FileExistsError(f'Refusing to overwrite a different version: {path}')
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.fromarray(pixels).save(path, optimize=True)


def repair():
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != SOURCE_SHA256:
        raise ValueError('Source must be the exact independent image_gen Mountain V1')
    with Image.open(SOURCE) as image:
        if image.mode != 'RGB' or image.size != (1672, 941):
            raise ValueError('Expected opaque RGB runtime V1, 1672x941')
        original = np.asarray(image).copy()
    result = original.copy()
    width = original.shape[1]
    # Reconstruct the right margin from this same runtime image's left margin.
    # Local reflection at the join, smoothly tapered into the untouched interior;
    # the runtime always repeats complete panels in their original direction.
    for distance in range(MARGIN):
        t = min(1.0, max(0.0, (distance - CLONE_CORE) / (MARGIN - 1 - CLONE_CORE)))
        weight = 1.0 - t * t * (3.0 - 2.0 * t)
        x = width - 1 - distance
        result[:, x] = np.rint(original[:, x].astype(float) * (1 - weight)
                               + original[:, distance].astype(float) * weight).astype(np.uint8)
    assert np.array_equal(result[:, 0], result[:, -1]), 'Native edges must match exactly'
    assert np.array_equal(result[:, :width-MARGIN], original[:, :width-MARGIN]), 'Interior changed'
    save_new_or_identical(TARGET, result)
    assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == SOURCE_SHA256, 'V1 changed'
    # Static native join for art review only; never a game/gallery screenshot.
    span = 320
    save_new_or_identical(EVIDENCE, np.concatenate((result[:, -span:], result[:, :span]), axis=1))
    print(json.dumps(dict(
        source=str(SOURCE.relative_to(ROOT)), sourceSha256=SOURCE_SHA256,
        output=str(TARGET.relative_to(ROOT)), outputSha256=hashlib.sha256(TARGET.read_bytes()).hexdigest(),
        dimensions=[width, original.shape[0]], changedMarginPixels=MARGIN,
        unchangedColumns=width-MARGIN, unchangedPercent=round(100*(width-MARGIN)/width, 2),
        nativeEdgeMean=0, nativeEdgeMax=0,
        method='right-margin-local-reflection-smoothstep; no runtime panel reflection',
        evidence=str(EVIDENCE.relative_to(ROOT)),
        founderAuthorization='2026-10-09: neu chi lech 1 ti thoi ko can sua lech nhieu thi dung python sua dai mep'
    ), ensure_ascii=False, indent=2))


if __name__ == '__main__':
    repair()
