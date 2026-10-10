"""Register independently generated DL02 art; inspect PNGs without modifying pixels."""
import json, hashlib
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]
public=root/'apps/game/public'
prompts=json.loads((root/'reports/measurement-mountain-dl02-prompts.json').read_text())
generator='/Users/trunglk/.codex/generated_images/01a11d92-fc04-79a1-be30-1a38f801a790/'
items={
 'mountain_garden_bg':('backgrounds/measurement-mountain/mountain-garden-bg-v1.png','exec-54567e12-54d7-416d-b7a4-3f78ec7ed8d6.png','bg',{},{}),
 'mountain_pole':('props/measurement-mountain/mountain-pole-v2.png','exec-2c4f2bfa-6037-495a-b524-df574625bf71.png','poleEdit',
  {'cap':dict(x=463,y=14,width=98,height=108),'body':dict(x=480,y=300,width=64,height=256),'base':dict(x=365,y=1334,width=294,height=155)},
  {'capTop':[49,0],'bodyCenter':[32,128],'baseSocket':[147,0]}),
 'mountain_flag':('props/measurement-mountain/mountain-flag-v1.png','exec-de56bcd3-a71c-4a1d-950f-181a65371faf.png','flag',{}, {'attachment':[120,410]}),
 'npc_mountain_alpaca_flag_actions':('characters/island-npcs/npc-mountain-alpaca-flag-actions-v1.png','exec-12ba759e-cea6-4c1c-9c9a-883b20429b5b.png','actor',
  {'offer':dict(x=148,y=6,width=626,height=983),'happy':dict(x=875,y=6,width=583,height=983)},
  {'offerFeet':[356,983],'offerHand':[48,564],'happyFeet':[290,983]}),
}
sharedPath=public/'assets/shared/asset-manifest.json'
shared=json.loads(sharedPath.read_text());phasePath=root/'docs/phases/phase-03-grade1-expansion/asset-manifest.json';phase=json.loads(phasePath.read_text())
assets={};audit={}
for key,(relative,source,promptId,frames,anchors) in items.items():
 path='assets/shared/'+relative;file=public/path;im=Image.open(file);w,h=im.size
 alpha=im.mode=='RGBA';a=im.getchannel('A') if alpha else None
 bbox=a.point(lambda v:255 if v>=32 else 0).getbbox() if alpha else (0,0,w,h)
 frames={'content':dict(zip(('x','y','width','height'),(bbox[0],bbox[1],bbox[2]-bbox[0],bbox[3]-bbox[1]))),**frames}
 sidecar=file.with_suffix('.prompt.md');sidecarPath=str(sidecar.relative_to(public))
 reference='Canonical npc_mountain_alpaca-v2.png (identity only; inspected before generation).' if promptId=='actor' else 'No mockup pixels; independent production generation.'
 extra='\n\nInitial independent pole prompt:\n\n'+prompts['pole']+'\n\nEdit input: exec-612bbbc2-ae1b-4265-96e1-cd3ff2a1c717.png, original preserved.' if promptId=='poleEdit' else ''
 sidecar.write_text('# '+key+' — production prompt\n\nGenerator: built-in image_gen; transparent_background='+str(alpha).lower()+'.\n\nSource: `'+generator+source+'`\n\n'+reference+'\n\n'+prompts[promptId]+extra+'\n\nFrames/anchors: shared asset-manifest.json; no pixel postprocessing.\n')
 asset=dict(assetId=key,path=path,version='2.0.0' if key=='mountain_pole' else '1.0.0',dimensions=f'{w}x{h}',alpha=alpha,frames=frames,anchors=anchors,consumers=['03I','DL02'],phases=[3],status='agent-inspected-awaiting-Founder-QA',generator='built-in image_gen',source=generator+source,sha256=hashlib.sha256(file.read_bytes()).hexdigest(),promptSidecar=sidecarPath)
 if promptId=='actor':asset['lineage']='npc_mountain_alpaca v2; new empty-handed offer/happy poses'
 assets[key]=asset
 phase['assets'][key]=dict(canonicalAssetId=key,path=path,dimensions=asset['dimensions'],format='transparent-rgba-png' if alpha else 'opaque-rgb-png',consumers=asset['consumers'],promptSidecar='apps/game/public/'+sidecarPath,provenance='built-in image_gen; independent production, not mockup crop',status=asset['status'])
 audit[key]=dict(dimensions=asset['dimensions'],mode=im.mode,alphaExtrema=a.getextrema() if a else None,alpha32BoundingBox=bbox,frames=frames,sha256=asset['sha256'],pixelEdits=False)
shared['families']['measurement_mountain_garden']=dict(familyId='measurement_mountain_garden',description='DL02 garden, exact-height repeatable poles, separate flag and canonical Alpaca actions.',consumers=['03I','DL02'],assets=assets)
sharedPath.write_text(json.dumps(shared,ensure_ascii=False,indent=2)+'\n');phasePath.write_text(json.dumps(phase,ensure_ascii=False,indent=2)+'\n')
(root/'reports/measurement-mountain-dl02-art-audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n')
print('Registered four DL02 assets; PNGs preserved; alpha/frame audit saved.')
