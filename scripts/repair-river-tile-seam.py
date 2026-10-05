"""Founder-authorized 05/10/2026: repair AI runtime tile margins, never mockup pixels.
Run with bundled Python (Pillow + numpy). Input/output are deliberately scoped;
originals are immutable and a differing existing output is never overwritten.
"""
from pathlib import Path
import hashlib
import json
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'apps/game/public/assets/phase-03/subtraction-river-path-tile-v4.png'
TARGET = ROOT / 'apps/game/public/assets/phase-03/subtraction-river-path-tile-v5.png'
EVIDENCE = ROOT / 'docs/phases/phase-03-grade1-expansion/reports/subtraction-river-native-seam-v5.png'
MARGIN, CLONE_CORE = 128, 24

def repair():
    source_hash = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    if source_hash != 'bc1506cd9cdd73d7bab3f8e9d9993f4b7864df8cfbfa922bece458fc0d600077':
        raise ValueError('Source does not match the authorized image_gen runtime v4')
    image = Image.open(SOURCE)
    if image.mode != 'RGB' or image.size != (2079, 756):
        raise ValueError('Expected exact opaque RGB runtime v4, 2079x756')
    original = np.asarray(image)
    result = original.copy()
    width = original.shape[1]
    # The left edge is retained. Reconstruct only the right margin from this
    # SAME runtime artwork. A narrow reflected boundary strip has equal native
    # edge values; smoothstep blends into the untouched original interior.
    for distance in range(MARGIN):
        t = min(1.0, max(0.0, (distance - CLONE_CORE) / (MARGIN - 1 - CLONE_CORE)))
        weight = 1.0 - t*t*(3.0 - 2.0*t)
        x = width - 1 - distance
        result[:, x] = np.rint(original[:, x].astype(float)*(1-weight) + original[:, distance].astype(float)*weight).astype(np.uint8)
    assert np.array_equal(result[:, 0], result[:, -1]), 'Native edges must match exactly'
    assert np.array_equal(result[:, :width-MARGIN], original[:, :width-MARGIN]), 'Interior must remain byte-identical'
    if TARGET.exists():
        if not np.array_equal(np.asarray(Image.open(TARGET)), result):
            raise FileExistsError('Refusing to replace an existing different runtime version')
    else:
        Image.fromarray(result).save(TARGET, optimize=True)
    assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == source_hash, 'Original changed'
    # A native, unflipped two-panel sample centered on the seam for manual art QA.
    # This diagnostic never supplies runtime pixels or game/gallery snapshots.
    span = 400
    strip = np.concatenate([result[:, -span:], result[:, :span]], axis=1)
    EVIDENCE.parent.mkdir(parents=True, exist_ok=True)
    if not EVIDENCE.exists():
        Image.fromarray(strip).save(EVIDENCE, optimize=True)
    report = dict(source=str(SOURCE.relative_to(ROOT)), sourceSha256=source_hash,
                  output=str(TARGET.relative_to(ROOT)), outputSha256=hashlib.sha256(TARGET.read_bytes()).hexdigest(),
                  dimensions=list(image.size), changedMarginPixels=MARGIN,
                  unchangedColumns=width-MARGIN, unchangedPercent=round(100*(width-MARGIN)/width, 2),
                  nativeEdgeMean=0, nativeEdgeMax=0, method='right-margin-local-reflection-smoothstep; no runtime panel reflection',
                  evidence=str(EVIDENCE.relative_to(ROOT)), founderAuthorization='2026-10-05: cho phep lam di')
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return report

if __name__ == '__main__':
    repair()
