"""Register generated production PNGs. Never changes image pixels."""
import json,hashlib,sys,shutil
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1];public=root/'apps/game/public'
config=json.loads(Path(sys.argv[1]).read_text())
sharedPath=public/'assets/shared/asset-manifest.json';shared=json.loads(sharedPath.read_text())
phasePath=root/'docs/phases/phase-03-grade1-expansion/asset-manifest.json';phase=json.loads(phasePath.read_text())
family=shared['families'].setdefault('measurement_mountain_activities',dict(familyId='measurement_mountain_activities',description='Independent production art for remaining mountain measuring activities.',consumers=['03I','DL03–DL15'],assets={}))
for item in config:
 key=item['assetId'];source=Path(item['source']);target=public/item['path'];target.parent.mkdir(parents=True,exist_ok=True)
 version=item.get('version','1.0.0');old=family['assets'].get(key)
 if old and tuple(map(int,old.get('version','1.0.0').split('.')))>tuple(map(int,version.split('.'))):
  print(key,'kept newer canonical version',old['version']);continue
 if not target.exists():shutil.copyfile(source,target)
 im=Image.open(target);w,h=im.size;alpha=im.mode=='RGBA';a=im.getchannel('A') if alpha else None
 bbox=a.point(lambda v:255 if v>=32 else 0).getbbox() if alpha else (0,0,w,h)
 frames=item.get('frames',{});frames.setdefault('content',dict(x=bbox[0],y=bbox[1],width=bbox[2]-bbox[0],height=bbox[3]-bbox[1]))
 for f in frames.values():assert f['x']>=0 and f['y']>=0 and f['width']>0 and f['height']>0 and f['x']+f['width']<=w and f['y']+f['height']<=h
 side=target.with_suffix('.prompt.md');side.write_text('# '+key+' — production\n\nBuilt-in image_gen; source `'+str(source)+'`. No mockup source pixels or pixel postprocessing.\n\n'+item['prompt']+'\n\nFrames and anchors: shared registry. Founder art QA pending.\n')
 asset=dict(assetId=key,path=item['path'],dimensions=f'{w}x{h}',version=version,alpha=alpha,frames=frames,anchors=item.get('anchors',{}),consumers=item['consumers'],phases=[3],status='agent-inspected-awaiting-Founder-QA',generator='built-in image_gen',source=str(source),sha256=hashlib.sha256(target.read_bytes()).hexdigest(),promptSidecar=str(side.relative_to(public)))
 for field in ['lineage','supersedes']:
  if field in item:asset[field]=item[field]
 family['assets'][key]=asset;phase['assets'][key]=dict(canonicalAssetId=key,path=item['path'],dimensions=asset['dimensions'],format='transparent-rgba-png' if alpha else 'opaque-rgb-png',consumers=item['consumers'],promptSidecar='apps/game/public/'+asset['promptSidecar'],provenance='built-in image_gen; independent production',status=asset['status'])
 print(key,im.size,'alpha',a.getextrema() if a else None,'bbox',bbox)
sharedPath.write_text(json.dumps(shared,ensure_ascii=False,indent=2)+'\n');phasePath.write_text(json.dumps(phase,ensure_ascii=False,indent=2)+'\n')
