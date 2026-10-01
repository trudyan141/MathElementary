const assert=require('node:assert/strict');const {load,fixture,root,gameApi}=require('./check-counting-loop.cjs');
const {buyCosmetic,equipCosmetic,unequipCosmetic,CLOSET_ITEMS}=load(root+'/packages/shared-types/src/closet.ts');
const {cosmeticPlacement,previewEquipment,CLOSET_ANGLES,closetHeroTexture,closetAssetKeys}=load(root+'/apps/game/src/models/closetFit.ts');
const {ClosetScene}=load(root+'/apps/game/src/scenes/ClosetScene.ts');
const original={...gameApi.getProfile(),inventory:[],equippedItems:[],totalAcorns:90,totalStars:9};
assert.equal(buyCosmetic({...original,totalAcorns:29},'hat_straw_01'),undefined);assert.equal(buyCosmetic(original,'unknown'),undefined);assert.equal(equipCosmetic(original,'hat_straw_01'),undefined);
const bought=buyCosmetic(original,'hat_straw_01');assert.equal(bought.totalAcorns,60);assert.equal(original.totalAcorns,90,'Pure purchase leaves the source balance intact');assert.equal(buyCosmetic(bought,'hat_straw_01').totalAcorns,60,'Owned purchase cannot debit twice');
const both=buyCosmetic(bought,'headband_cat_01'),hat=equipCosmetic(both,'hat_straw_01'),cat=equipCosmetic(hat,'headband_cat_01');assert.deepEqual(Array.from(cat.equippedItems),['headband_cat_01'],'One accessory per slot');
assert.equal(unequipCosmetic(original,'hat_straw_01'),undefined,'Cannot manipulate an unowned item');
const full=equipCosmetic(buyCosmetic(cat,'wings_angel_01'),'wings_angel_01');
const removed=unequipCosmetic(full,'headband_cat_01');
assert.deepEqual(Array.from(removed.equippedItems),['wings_angel_01'],'Removing headwear preserves back slot');
assert.deepEqual(Array.from(unequipCosmetic(removed,'headband_cat_01').equippedItems),['wings_angel_01'],'Offline retry removal is idempotent');
assert.equal(removed.totalAcorns,full.totalAcorns);assert.equal(removed.totalStars,full.totalStars);assert.deepEqual(removed.inventory,full.inventory);
assert.deepEqual(Array.from(previewEquipment(full.equippedItems,'hat_straw_01',true)),['wings_angel_01','hat_straw_01']);assert.deepEqual(Array.from(full.equippedItems),['headband_cat_01','wings_angel_01'],'Preview leaves persisted equipment untouched');
assert.equal(cosmeticPlacement('chibi_tho','front','hat_straw_01',450),undefined,'A future identity must supply its own rig');
assert.equal(closetHeroTexture('chibi_miu_cat',[]),'chibi_miu_cat_closet_turn','OFF keeps the original chosen model');
assert.equal(closetHeroTexture('chibi_miu_cat',['wings_angel_01']),'chibi_miu_cat_closet_turn','Backwear alone cannot replace head');
assert.equal(closetHeroTexture('chibi_miu_cat',['headband_cat_01']),'chibi_miu_cat_closet_headgear','Native baked ears must not double removable headgear');
assert.ok(closetAssetKeys('chibi_miu_cat').includes('chibi_miu_cat_closet_headgear'),'Cold load includes same-identity headgear variant');
for(const angle of CLOSET_ANGLES)for(const item of CLOSET_ITEMS)assert.ok(cosmeticPlacement('chibi_miu_cat',angle,item.id,450,'chibi_miu_cat_closet_headgear'));
const boFit=cosmeticPlacement('chibi_bo_superman','right','hat_straw_01',450),miuFit=cosmeticPlacement('chibi_miu_cat','right','hat_straw_01',450);assert.notEqual(boFit.x,miuFit.x,'Side views use identity-specific sockets');
for(const heroId of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']){gameApi.updateProfile({...original,chosenAvatarId:heroId});const f=fixture(ClosetScene,{});assert.equal(f.scene.heroId,heroId);f.scene.turn(-1);assert.equal(f.scene.angle,3);f.scene.turn(1);assert.equal(f.scene.angle,0);f.scene.selected=0;f.scene.preview=true;f.scene.confirm();assert.equal(gameApi.getProfile().totalAcorns,60);assert.ok(gameApi.getProfile().inventory.includes(CLOSET_ITEMS[0].id));assert.ok(gameApi.getProfile().equippedItems.includes(CLOSET_ITEMS[0].id));f.scene.confirm();assert.equal(gameApi.getProfile().totalAcorns,60);f.scene.selected=1;gameApi.updateProfile({totalAcorns:0});f.scene.confirm();assert.ok(!gameApi.getProfile().inventory.includes(CLOSET_ITEMS[1].id));f.scene.turning={id:1,x:100};f.scene.release({id:2,x:200});assert.equal(f.scene.angle,0,'Another pointer cannot rotate');f.scene.release({id:1,x:200});assert.equal(f.scene.angle,1);f.scene.preview=true;f.scene.redraw();assert.equal(f.scene.preview,true,'Resize keeps preview choice');}
for(const heroId of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']){
 gameApi.updateProfile({...original,chosenAvatarId:heroId,inventory:CLOSET_ITEMS.map(i=>i.id),equippedItems:['hat_straw_01','wings_angel_01']});
 const f=fixture(ClosetScene,{}, {}, true);
 if(heroId==='chibi_miu_cat'){
  const latestHero=()=>f.objects.filter(o=>o.key==='chibi_miu_cat_closet_turn'||o.key==='chibi_miu_cat_closet_headgear').at(-1).key;
  assert.equal(latestHero(),'chibi_miu_cat_closet_headgear');f.scene.toggleItem(0);assert.equal(latestHero(),'chibi_miu_cat_closet_turn','Removing headgear restores Miu original pose');f.scene.toggleItem(0);assert.equal(latestHero(),'chibi_miu_cat_closet_headgear');assert.equal(gameApi.getChosenAvatarId(),heroId);
 }
 assert.ok(!f.objects.some(o=>o.key==='avatar_card_selected'),'Closet never reuses the baked-star avatar card');
 f.scene.toggleItem(0);assert.deepEqual(Array.from(gameApi.getProfile().equippedItems),['wings_angel_01']);
 f.scene.toggleItem(0);assert.deepEqual(Array.from(gameApi.getProfile().equippedItems),['wings_angel_01','hat_straw_01']);
 f.scene.toggleItem(3);assert.deepEqual(Array.from(gameApi.getProfile().equippedItems),['wings_angel_01','headband_cat_01']);
 const before=gameApi.getProfile();f.scene.selectItem(1);assert.equal(gameApi.getProfile(),before,'Trying a card cannot buy/equip it');f.scene.preview=false;f.scene.redraw();
 const queuedBefore=gameApi.cosmetics.length;gameApi.unequipItem('headband_cat_01');gameApi.unequipItem('headband_cat_01');assert.equal(gameApi.cosmetics.length,queuedBefore+1,'Repeated OFF queues one explicit intent');assert.equal(gameApi.cosmetics.at(-1).action,'unequip');
 assert.equal(gameApi.getProfile().totalAcorns,original.totalAcorns);assert.equal(gameApi.getProfile().totalStars,original.totalStars,'Toggle never spends currency');
 for(const angle of CLOSET_ANGLES)for(const item of CLOSET_ITEMS){
  const fit=cosmeticPlacement(heroId,angle,item.id,450);assert.ok(fit&&Number.isFinite(fit.x)&&Number.isFinite(fit.y)&&fit.height>0);
  const doubled=cosmeticPlacement(heroId,angle,item.id,900);assert.equal(doubled.x,fit.x*2);assert.equal(doubled.y,fit.y*2);assert.equal(doubled.height,fit.height*2);
  if(item.slot==='back')assert.equal(fit.layer,angle==='back'?'front':'behind','Occlusion follows turn direction');
 }
 f.scene.angle=1;f.scene.turn(1);assert.equal(f.scene.angle,2);f.scene.key({key:'Enter',repeat:true});assert.equal(gameApi.getProfile().equippedItems.includes('backpack_dino_01'),false,'Held Enter never repeatedly toggles');
}
console.log('PASS: purchase/ownership, explicit ON/OFF and retry, independent slots and balances, preview/undo, cold-cache assets, no baked star, 48 identity/angle/item fits, layer ordering and scale, future-rig guard and single-pointer swipe.');

// Exercise real API queue transport, including a committed OFF with a lost response.
(async()=>{
 await gameApi.ready;
 const {setFetchHandler}=require('./check-counting-loop.cjs');
 gameApi.isOnline=false;
 gameApi.updateProfile({...original,parentId:'closet-owner',childId:'closet-sync',inventory:['hat_straw_01','wings_angel_01'],equippedItems:['wings_angel_01']});
 gameApi.equipItem('hat_straw_01');await gameApi.flushPendingAttempts();
 gameApi.unequipItem('hat_straw_01');await gameApi.flushPendingAttempts();
 gameApi.equipItem('hat_straw_01');await gameApi.flushPendingAttempts();
 let server={...gameApi.getProfile(),equippedItems:['wings_angel_01']},actions=[];
 setFetchHandler(async(url,init)=>{
  if(!url.endsWith('/cosmetics'))return {ok:true,json:async()=>({success:true})};
  const body=JSON.parse(init.body);assert.equal(body.childId,'closet-sync');actions.push(body.action);
  server=body.action==='equip'?equipCosmetic(server,body.itemId):unequipCosmetic(server,body.itemId);
  return {ok:true,json:async()=>({profile:server})};
 });
 gameApi.isOnline=true;await gameApi.flushPendingAttempts();
 assert.deepEqual(actions,['equip','unequip','equip']);assert.ok(gameApi.getProfile().equippedItems.includes('hat_straw_01'));
 let loseResponse=true;
 setFetchHandler(async(url,init)=>{
  if(!url.endsWith('/cosmetics'))return {ok:true,json:async()=>({success:true})};
  const body=JSON.parse(init.body);assert.equal(body.action,'unequip');server=unequipCosmetic(server,body.itemId);
  if(loseResponse){loseResponse=false;throw Error('Response lost after server commit');}
  return {ok:true,json:async()=>({profile:server})};
 });
 gameApi.unequipItem('hat_straw_01');await gameApi.flushPendingAttempts();
 assert.equal(gameApi.cosmetics.filter(i=>i.childId==='closet-sync').length,1,'Lost response retains OFF intent');
 await gameApi.flushPendingAttempts();
 assert.deepEqual(Array.from(gameApi.getProfile().equippedItems),['wings_angel_01']);assert.equal(gameApi.cosmetics.filter(i=>i.childId==='closet-sync').length,0);
 assert.equal(gameApi.getProfile().totalAcorns,original.totalAcorns);
 console.log('PASS: ordered offline ON/OFF sync, lost-response OFF retry remains removed, back slot and balance survive reconciliation.');
})().catch(error=>{console.error(error);process.exitCode=1;});

// Rotation retains all non-actor UI and one actor hitbox/listener.
for(const heroId of ['chibi_bo_superman','chibi_miu_cat','chibi_dino']){
 gameApi.updateProfile({...original,chosenAvatarId:heroId,inventory:CLOSET_ITEMS.map(i=>i.id),equippedItems:['hat_straw_01','wings_angel_01']});
 const f=fixture(ClosetScene,{}, {}, true),actor=f.scene.actor,bg=f.objects.find(o=>o.key==='closet_attic'),n=f.objects.length,profile=JSON.stringify(gameApi.getProfile());
 for(let i=0;i<20;i++)f.scene.turn(1);
 assert.equal(f.scene.actor,actor);assert.equal(bg.active,true);assert.equal(f.objects.filter(o=>o.key==='closet_attic').length,1);
 assert.equal(f.objects.length-n,80,'Only pedestal, hero and two wearables recreated per turn');
 assert.equal(actor.list.length,4);assert.equal(Object.keys(actor.handlers).length,1);assert.equal(JSON.stringify(gameApi.getProfile()),profile);
}
console.log('PASS: 20 closet rotations retain UI/hitbox, bound actor objects and preserve all three identities/equipment/wallets (80 allocations; measured two-owned baseline: 700).');
