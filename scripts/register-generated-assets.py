"""Register unchanged image_gen originals and exact prompt sidecars; no pixel editing."""
import json
import shutil
import sys
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
manifest_path = root / 'apps/game/public/assets/shared/asset-manifest.json'
manifest = json.loads(manifest_path.read_text())
for job in json.loads(Path(sys.argv[1]).read_text()):
    dest = root / 'apps/game/public' / job['path']
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(job['source'], dest)
    image = Image.open(dest)
    has_alpha = image.mode == 'RGBA' and image.getchannel('A').getextrema()[0] == 0
    assert has_alpha or job.get('opaque'), job['id']
    alpha = image.getchannel('A') if image.mode == 'RGBA' else Image.new('L', image.size, 255)
    columns, rows = job.get('grid', [1, 1])
    frames = {}
    names = job.get('names', ['content'])
    assert len(names) == columns * rows
    for index, name in enumerate(names):
        x0, x1 = round((index % columns) * image.width / columns), round((index % columns + 1) * image.width / columns)
        y0, y1 = round((index // columns) * image.height / rows), round((index // columns + 1) * image.height / rows)
        box = alpha.crop((x0, y0, x1, y1)).point(lambda value: 255 if value >= 128 else 0).getbbox()
        assert box, (job['id'], name)
        x, y, right, bottom = box
        frames[name] = dict(x=x0 + x, y=y0 + y, width=right-x, height=bottom-y)
    family = manifest['families'].setdefault(job['family'], dict(familyId=job['family'], description=job['family'].replace('_',' '), consumers=[], phases=[1,3], assets={}))
    family['consumers'] = list(dict.fromkeys(family['consumers'] + job['consumers']))
    family['assets'][job['id']] = dict(assetId=job['id'], path=job['path'], dimensions=f'{image.width}x{image.height}', alpha=has_alpha,
        status='agent-art-reviewed-awaiting-Founder-QA', version='2.0.0' if '-v2.' in job['path'] else '1.0.0', anchor=dict(x=.5,y=1 if 'heroes/' in job['path'] else .5), frames=frames, consumers=job['consumers'], phases=[1,3],
        generator='built-in image_gen', source=job['source'], promptSidecar=job['path'].replace('.png','.prompt.md'))
    dest.with_suffix('.prompt.md').write_text('# '+job['id']+'\n\nIndependent production original, copied unchanged; no mockup pixels. Built-in image_gen. Canonical reusable Phase 1/3. Named frames exclude alpha padding.\n\n## Exact prompt\n\n'+job['prompt']+'\n')
    print('Registered', job['id'], image.size, len(frames), 'frames')
manifest['updatedAt'] = '2026-10-01'
manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
