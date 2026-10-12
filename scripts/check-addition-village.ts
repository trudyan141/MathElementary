import assert from 'node:assert/strict';
import {ADDITION_DRAFT_V3_LEVELS,ADDITION_CATALOG,LEGACY_ADDITION_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS,additionBlueprintForVersion,additionActivityFamily,selectAdditionBossLevels,validAdditionBossSelection} from '../packages/shared-types/src/addition-island';
import {validAttempt} from '../apps/web/src/lib/learning-validation';
import {compileContent} from '../packages/shared-types/src/content-runtime';
import {compileArithmeticAdventure,randomArithmeticAdventure} from '../packages/shared-types/src/arithmetic-adventure';
const expected=['av_001','av_002','av_005','av_009','av_010','av_012','av_008','av_014','av_015','av_016','av_018','av_019'];
assert.deepEqual(ADDITION_DRAFT_V3_LEVELS.map(l=>l.levelId),expected);
const rng=(seed:number)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(const level of ADDITION_DRAFT_V3_LEVELS){
 assert.equal(additionBlueprintForVersion(level.levelId,level.contentVersionId),level);
 assert.equal(additionBlueprintForVersion(level.levelId),LEGACY_ADDITION_LEVELS.find(l=>l.levelId===level.levelId));
 const v2=ILLUSTRATED_V2_ADDITION_LEVELS.find(l=>l.levelId===level.levelId)!;
 assert.equal(additionBlueprintForVersion(level.levelId,v2.contentVersionId),v2);
 assert.equal(additionBlueprintForVersion(level.levelId,'unknown'),undefined);
 for(let seed=0;seed<500;seed++){
  const random=rng(seed),d=randomArithmeticAdventure(level.gameplayData,(min,max)=>min+Math.floor(random()*(max-min+1))),q=compileArithmeticAdventure(level.levelId,d);
  const result=Number(q.at(-1)!.data.result);
  assert(result>=Number(d.resultMin)&&result<=Number(d.resultMax));
  assert(q.every(question=>question.options.includes(question.expected)));
  if(d.journeyVersion===3){assert.equal(q.length,2);assert.equal(q[1].data.a,q[0].expected);assert.equal(q[1].data.stage,1);}
  if(d.activity==='delivery'){assert.equal(q.length,2);assert.notEqual(q[0].expected,q[1].expected);}
 }
}
assert.equal(compileArithmeticAdventure('legacy',ILLUSTRATED_V2_ADDITION_LEVELS.find(l=>l.levelId==='av_015')!.gameplayData).length,1);
const pool=ADDITION_DRAFT_V3_LEVELS.filter(l=>!l.isBoss),families=new Set(pool.map(l=>additionActivityFamily(l.gameplayData)));
assert.equal(families.size,7);
for(let seed=0;seed<500;seed++){
 const selected=selectAdditionBossLevels(pool,10,rng(seed));
 assert(validAdditionBossSelection(selected));
 assert(!validAdditionBossSelection([...selected.slice(1),selected[1]]));
 assert.equal(selected.length,10);assert.equal(new Set(selected.map(l=>l.levelId)).size,10);
 assert.deepEqual(new Set(selected.map(l=>additionActivityFamily(l.gameplayData))),families);
 for(let i=1;i<selected.length;i++)assert.notEqual(additionActivityFamily(selected[i].gameplayData),additionActivityFamily(selected[i-1].gameplayData));
}
console.log('Addition Village: 12 placements; legacy/v2 revisions; 6,000 replay cases; 500 boss runs passed.');

for(const levels of [LEGACY_ADDITION_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS,ADDITION_DRAFT_V3_LEVELS])for(const level of levels){
 const q=compileContent(level.levelId,level.mechanicType,level.gameplayData).questions[0];
 const event={eventId:'test',runId:'test-run',childId:'test-child',levelId:level.levelId,contentVersionId:level.contentVersionId,questionId:q.id,answer:q.expected,isCorrect:true,interactionType:level.mechanicType,skillId:level.targetSkillId,cognitiveLevel:level.cognitiveLevel,attemptNumber:1,timestamp:1,timeSpentMs:1,hintsUsed:0};
 assert(validAttempt(event as any,'test-child',level));
 if(level.contentVersionId)assert(!validAttempt({...event,contentVersionId:'other'} as any,'test-child',level));
}
console.log('Attempt validation: all legacy, illustrated v2, staged v3 revisions passed.');

// Exercise actual lesson/remediation models without loading Phaser, network or ENV.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {practiceBlueprint} from '../packages/shared-types/src/practice';
import {remediationGroups} from '../packages/shared-types/src/remediation';
const root=process.cwd().endsWith('/apps/web')?path.resolve('../..'):process.cwd();
const gameRequire=createRequire(path.join(root,'apps/game/package.json')),ts=gameRequire('typescript');
const resolver=(id:string,_practice?:unknown,revision?:string|null)=>{const level=revision===undefined?ADDITION_DRAFT_V3_LEVELS.find(level=>level.levelId===id):additionBlueprintForVersion(id,revision??undefined);return level?{blueprint:level,screenId:'03EPlus'}:undefined;};
function model(relative:string,extra:Record<string,unknown>={}){
 if(relative.endsWith('/Phase3GamesScene.ts'))extra={...Object.fromEntries(['../ui/timeCastleGame','../ui/mountainActivityGame','../ui/mountainPoleGame','../ui/mountainPlankGame','../ui/shapeCityGames','../ui/completionControl','../services/api','../services/pinnedRuntime'].map(id=>[id,{}])),...extra};
 const filename=path.join(root,relative),module={exports:{}},localRequire=createRequire(filename);
 const code=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,require:(id:string)=>extra[id]||(id==='./regionPath'?{blueprintForLevel:resolver,getActiveCatalog:()=>ADDITION_CATALOG}:localRequire(id)),console},{filename});return module.exports as any;
}
const {LessonSession}=model('apps/game/src/models/lessonSession.ts');
for(const id of ['av_015','av_016','av_018']){
 const level=ADDITION_DRAFT_V3_LEVELS.find(level=>level.levelId===id)!,session=new LessonSession(id,undefined,undefined,true,17,level),first=session.current;
 assert(session.answer(first.options.find((value:unknown)=>value!==first.expected)).accepted);
 assert.equal(session.index,0);assert.equal(session.current,first);
 assert(session.answer(first.expected).correct);assert.equal(session.current.data.a,first.expected);
 const second=session.current;session.answer(second.options.find((value:unknown)=>value!==second.expected));assert.equal(session.index,1);assert.equal(session.current.data.a,first.expected);
 assert(session.answer(second.expected).finished);
}
const delivery=ADDITION_DRAFT_V3_LEVELS.find(level=>level.levelId==='av_010')!,session=new LessonSession(delivery.levelId,undefined,undefined,true,77,delivery);
assert.equal(JSON.stringify(session.active[0].options),JSON.stringify(session.active[1].options),'Both delivery orders retain one stable basket layout');
[session.active[0],session.active[1]]=[session.active[1],session.active[0]];
assert.equal(session.current.data.orderIndex,1);assert(session.answer(session.current.expected).correct);assert.equal(session.current.data.orderIndex,0);assert(session.answer(session.current.expected).finished);
const old=LEGACY_ADDITION_LEVELS.find(level=>level.levelId==='av_003')!,oldSession=new LessonSession(old.levelId,undefined,undefined,true,0,old);
assert(oldSession.questions.length>0);assert.equal(new LessonSession(old.levelId,[oldSession.current.id],undefined,true,0,old).active.length,1);
for(const level of ADDITION_DRAFT_V3_LEVELS)for(let seed=0;seed<20;seed++){
 const descriptor={version:2 as const,seed,levelId:level.levelId,contentVersionId:level.contentVersionId},variant=practiceBlueprint(level.levelId,descriptor),run=new LessonSession(level.levelId,undefined,descriptor,true,0,variant);
 assert.equal(JSON.stringify(run.questions),JSON.stringify(new LessonSession(level.levelId,undefined,descriptor,true,0,variant).questions));
}
const v2=ILLUSTRATED_V2_ADDITION_LEVELS.find(level=>level.levelId==='av_015')!,v3=ADDITION_DRAFT_V3_LEVELS.find(level=>level.levelId==='av_015')!;
const events=[v2,v3,old].map((level,index)=>({eventId:'wrong-'+index,runId:'old-run-'+index,childId:'test-child',levelId:level.levelId,contentVersionId:level.contentVersionId,questionId:compileContent(level.levelId,level.mechanicType,level.gameplayData).questions[0].id,answer:0,isCorrect:false,interactionType:level.mechanicType,skillId:level.targetSkillId,cognitiveLevel:level.cognitiveLevel,attemptNumber:1,timestamp:index+1,timeSpentMs:1,hintsUsed:0}));
assert.equal(remediationGroups(events as any).length,3);
const {journalSnapshot}=model('apps/game/src/models/journal.ts');assert.equal(journalSnapshot(events,10).retry.length,3);
// A renderer must allow stone answers after placing the destination; the old
// button-jump prerequisite must remain confined to boards without adventure art.
class BaseScene {session:any;accepted=0;constructor(..._args:unknown[]){}answer(value:unknown){this.accepted++;this.session.answer(value);}}
const {EnhancedTasksScene}=model('apps/game/src/scenes/Phase3GamesScene.ts',{'phaser':{},'./LessonScene':{LessonScene:BaseScene},'../ui/arithmeticAdventure':{},'../ui/riverGames':{},'../ui/gameplayArt':{},'../services/audio':{},'../ui/islandBoss':{}});
const scene=new EnhancedTasksScene(),stone=ADDITION_DRAFT_V3_LEVELS[0];scene.session=new LessonSession(stone.levelId,undefined,undefined,true,0,stone);scene.activeWork={jumps:0};scene.workingId=scene.session.current.id;scene.arithmeticBoard={canAnswer:()=>true};scene.board={list:[]};scene.answer(scene.session.current.expected);assert.equal(scene.accepted,1);assert(scene.session.finished);
console.log('Models: wrong-answer retention, carried quantities, delivery either order, historical retries, deterministic shuffle and stone scene gate passed.');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'apps/game/public/assets/shared/asset-manifest.json'),'utf8')),assets=Object.assign({},...Object.values(manifest.families).map((family:any)=>family.assets));
const required=['white_rabbit_carry_tray','orchard_cart_body','orchard_cart_wheel','orchard_supply_tray','orchard_ten_frame','orchard_picnic_table','white_rabbit_receive','orchard_party_arch','orchard_cookie_box','wooden_lock_pieces','addition_house_door','addition_delivery_wave','nene_carry_basket','arithmetic_market_bg','arithmetic_festival_bg'];
for(const id of required){const asset=assets[id];assert(asset,'Missing registry '+id);const bytes=fs.readFileSync(path.join(root,'apps/game/public',asset.path)),width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);assert.equal(asset.dimensions,`${width}x${height}`);for(const frame of Object.values(asset.frames) as any[])assert(frame.x>=0&&frame.y>=0&&frame.x+frame.width<=width&&frame.y+frame.height<=height,'Invalid atlas bounds '+id);}
console.log('Runtime assets: original PNG files and atlas bounds passed (visual/touch QA remains manual).');
// Draw-key audit of the real adventure renderer using a small scene adapter.
// This catches cold-cache omissions; it does not emulate Canvas pixels or touch.
class Node {
 x:number;y:number;width=100;height=100;scaleX=1;scaleY=1;active=true;visible=true;list:any[]=[];parentContainer?:Node;data:Record<string,any>={};handlers:Record<string,Function[]>={};
 constructor(x=0,y=0){this.x=x;this.y=y;}
 get displayWidth(){return this.width*this.scaleX;}
 add(items:any){for(const item of Array.isArray(items)?items:[items]){item.parentContainer=this;this.list.push(item);}return this;}
 addAt(item:any,index:number){item.parentContainer=this;this.list.splice(index,0,item);return this;}
 remove(item:any){this.list=this.list.filter(child=>child!==item);item.parentContainer=undefined;return this;}
 setScale(x:number,y=x){this.scaleX=x;this.scaleY=y;return this;}
 setDisplaySize(w:number,h:number){this.scaleX=w/this.width;this.scaleY=h/this.height;return this;}
 setSize(w:number,h:number){this.width=w;this.height=h;return this;}
 setDepth(){return this;}setOrigin(){return this;}setFlipX(){return this;}setAlpha(){return this;}setVisible(value:boolean){this.visible=value;return this;}setTint(){return this;}setInteractive(){return this;}disableInteractive(){return this;}setAngle(){return this;}
 setPosition(x:number,y:number){this.x=x;this.y=y;return this;}setY(y:number){this.y=y;return this;}
 setData(key:string,value:any){this.data[key]=value;return this;}getData(key:string){return this.data[key];}
 on(key:string,fn:Function){(this.handlers[key]??=[]).push(fn);return this;}
 once(key:string,fn:Function){return this.on(key,fn);}off(key:string,fn:Function){this.handlers[key]=(this.handlers[key]||[]).filter(f=>f!==fn);return this;}
 bringToTop(){return this;}sendToBack(){return this;}
 setTexture(key:string,frame:string){assert(assets[key]?.frames[frame]);return this;}
 getWorldTransformMatrix(){let tx=this.x,ty=this.y,sx=this.scaleX,sy=this.scaleY;for(let parent=this.parentContainer;parent;parent=parent.parentContainer){tx=parent.x+tx*parent.scaleX;ty=parent.y+ty*parent.scaleY;sx*=parent.scaleX;sy*=parent.scaleY;}return {tx,ty,transformPoint:(x:number,y:number)=>({x:tx+x*sx,y:ty+y*sy}),applyInverse:(x:number,y:number)=>({x:(x-tx)/sx,y:(y-ty)/sy})};}
 destroy(){this.active=false;this.parentContainer?.remove(this);}
}
class ImageNode extends Node{}
const PhaserAdapter={GameObjects:{Container:Node,Image:ImageNode},Math:{Linear:(a:number,b:number,t:number)=>a+(b-a)*t,Clamp:(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n)),RadToDeg:(n:number)=>n*180/Math.PI}};
let allowed=new Set<string>();
const draw=(x:number,y:number,key:string,height:number,frame?:string)=>{assert(allowed.has(key),'Cold-cache texture omitted: '+key);assert(assets[key],'Unknown asset '+key);const bounds=assets[key].frames?.[frame||'content'];if(frame)assert(bounds,'Missing frame '+key+':'+frame);const image=new ImageNode(x,y).setData('assetKey',key);if(bounds){image.width=bounds.width;image.height=bounds.height;}return image.setScale(height/image.height);};
const helpers={art:(_scene:any,x:number,y:number,key:string,h:number)=>draw(x,y,key,h),framedArt:(_scene:any,x:number,y:number,key:string,f:string,h:number)=>draw(x,y,key,h,f),numberDisplay:(_scene:any,x:number,y:number,value:number)=>new Node(x,y).setData('numberValue',value),mathSign:(_scene:any,x:number,y:number,value:string)=>new ImageNode(x,y).setData('signValue',value)};
const {ArithmeticAdventureBoard,arithmeticArtForData}=model('apps/game/src/ui/arithmeticAdventure.ts',{'phaser':PhaserAdapter,'./gameplayArt':helpers,'../services/audio':{soundService:{playPop(){},playMaterial(){},speakPrompt(){},playAdditionChime(){}}}});
for(const levels of [ADDITION_DRAFT_V3_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS])for(const level of levels.filter(level=>!level.isBoss))for(const question of compileArithmeticAdventure(level.levelId,level.gameplayData)){
 allowed=new Set(arithmeticArtForData(question.data));['number_socket','number_glyphs','math_signs','cta_play_plate'].forEach(key=>allowed.add(key));
 const tweenLog:any[]=[];
 const work={moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>()},board=new Node(),scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},events:{once(){},off(){}},time:{delayedCall(){return {remove(){}};}},input:{setDraggable(){}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(config:any){tweenLog.push(config);for(const target of Array.isArray(config.targets)?config.targets:[config.targets])for(const key of ['x','y','t','angle'])if(typeof config[key]==='number')target[key]=config[key];config.onUpdate?.();config.onComplete?.();return {};},killTweensOf(){}}};
 const cards:any[]=[];
 const adventure=new ArithmeticAdventureBoard({scene,board,data:question.data,work,choices:question.options,expected:question.expected,reduced:true,locked:()=>false,answer(){},redraw(){},manipulated(){},register(c:any){cards.push(c);}});
 adventure.render();
 if(['missing','balance'].includes(question.data.activity)&&question.data.op1!=='-'&&question.data.answerSlot!=='result'&&question.data.mode!=='two_ops'){
  assert((work as any).missingIllustrated,'Missing-number illustration finishes and unlocks answers');
  assert.equal((adventure as any).main.getData('illustratedCount'),question.data.result);
  assert(!(adventure as any).goal,'Before/after uses one basket, not a second result basket');
  assert(!allowed.has('orchard_ten_frame')&&!allowed.has('balance_beam'),'Basket illustration omits ten frames and scales');
  const fruit=(adventure as any).main.list.find((node:any)=>node instanceof Node&&node.list.length);
  assert.equal(fruit.list.length,question.data.result,'All fruit remains countable, including totals over ten');
  if(levels===ADDITION_DRAFT_V3_LEVELS){
   const queue:any[]=[],normalWork:any={moves:new Set(),extra:new Set(),delivered:new Set()},normalBoard=new Node();
   const normalScene={...scene,tweens:{...scene.tweens,add(config:any){queue.push(config);return {};}}};
   const normal=new ArithmeticAdventureBoard({scene:normalScene,board:normalBoard,data:question.data,work:normalWork,choices:question.options,expected:question.expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});
   normal.render();const basket=(normal as any).main,initial=question.data.answerSlot==='a'?question.data.b:question.data.a;
   assert.equal(basket.getData('illustratedCount'),initial,'Show initial quantity before animation');
   assert(!normal.canAnswer(question.expected),'Do not accept an answer mid-illustration');
   let limit=30;while(queue.length&&limit--){const tween=queue.shift();for(const key of ['x','y'])if(typeof tween[key]==='number')tween.targets[key]=tween[key];tween.onComplete?.();}
   assert(limit>0);assert.equal(basket.getData('illustratedCount'),question.data.result);assert(normal.canAnswer(question.expected));
   const resumed=new ArithmeticAdventureBoard({scene:normalScene,board:new Node(),data:question.data,work:normalWork,choices:question.options,expected:question.expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});
   resumed.render();assert.equal(queue.length,0,'Wrong answer or resize keeps final scene without repeating intro');
   basket.handlers.pointerup.forEach((fn:Function)=>fn());assert.equal(basket.getData('illustratedCount'),initial,'Touch basket replays from initial count');
  }

  assert(adventure.canAnswer(question.expected),'Correct missing number is playable after illustration');
  assert(adventure.canAnswer(question.options.find((value:any)=>value!==question.expected)),'Wrong choice reaches normal scoring rather than silently blocking');
 }
 if(question.data.journeyVersion===3){
  assert(!allowed.has('number_stone'),'Two-stop markers do not load river stones');
  const marker=board.list.find((node:any)=>node.y===410);
  assert.equal(marker.list.filter((node:any)=>node.getData('assetKey')==='number_tile').length,2,'Two stops reuse canonical wood number plates');
 }
 if(level.levelId==='av_015'&&levels===ILLUSTRATED_V2_ADDITION_LEVELS){
  for(const [op1,op2] of [['+','+'],['-','-'],['+','-'],['-','+']]){
   const data={...question.data,a:5,b:2,c:1,op1,op2,journeyVersion:2,result:op2==='+'?(op1==='+'?7:3)+1:(op1==='+'?7:3)-1};
   const compiled=compileArithmeticAdventure('two-op-test',data);assert.equal(compiled.length,1);assert.equal(compiled[0].expected,data.result);
   for(const profile of ['A06','S05']){const admin=compileContent('admin-two-op','task_variant',{...data,profile});assert.equal(admin.questions.length,1);assert.equal(admin.questions[0].expected,data.result,'Admin profile accepts both operator selections');}
   allowed=new Set(arithmeticArtForData(data));['number_socket','number_glyphs','math_signs','cta_play_plate'].forEach(key=>allowed.add(key));
   const work={moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>()};let game:any,load:any;
   const render=()=>{const root=new Node();game=new ArithmeticAdventureBoard({scene,board:root,data,work,choices:compiled[0].options,expected:compiled[0].expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});game.render();load=game.main;assert(!root.list.some((node:any)=>node.list.some((image:any)=>image.getData('assetKey')==='wicker_basket')),'Two-operation cart has no right basket');return root;};
   for(let step=0;step<3;step++){
    const root=render();assert(!game.canAnswer(compiled[0].expected));
    const state=model('apps/game/src/ui/arithmeticJourney.ts').arithmeticJourneyState(data,work.moves);
    const activeFruit=root.list.flatMap((node:any)=>node.list).filter((node:any)=>node.getData('journeyFruit')&&node.getData('destinations'));
    assert.equal(activeFruit.length,state.op==='+'?state.supply:state.current,'Every fruit in the source prop can be picked');
    const cue=root.list.find((node:any)=>node.getData('transferDirection'));
    assert.equal(cue.getData('transferDirection'),state.op==='+'?'right':'left');
    assert(cue.list.some((node:any)=>node.getData('assetKey')==='fruit_transfer_arrow'),'Cue uses canonical arrow');
    assert(cue.list.some((node:any)=>node.getData('assetKey')===(data.tokenAsset||'tree_apple')),'Cue shows actual transfer object');
    assert.equal(cue.getData('transferAmount'),state.amount,'Cue shows current operand, not step index or remaining count');
    assert(cue.list.some((node:any)=>node.getData('numberValue')===state.amount),'Quantity appears before fruit');
    const token=activeFruit[step%activeFruit.length];
    assert(token,'Each addition/subtraction exposes a playable fruit');
    const destination=token.getData('destinations')[0].target,world=destination.getWorldTransformMatrix().transformPoint(0,0),local=token.parentContainer.getWorldTransformMatrix().applyInverse(world.x,world.y);
    token.handlers.dragstart[0]();token.handlers.drag[0]({},local.x,local.y);token.handlers.dragend[0]();
    assert.equal(work.moves.size,step+1,'Child coordinates support drag across both operations');
    const fades=tweenLog.filter((t:any)=>t.targets===cue&&t.alpha===0);
    assert.equal(fades.length,state.completed+1===state.amount?1:0,'Cue fades only after the required final fruit lands');
   }
   render();assert(game.canAnswer(compiled[0].expected));
   const fruit=load.list.filter((node:any)=>node.getData('journeyFruit'));assert.equal(fruit.length,data.result,'Final fruit quantity agrees with two-operation result');
   const before=fruit.map((node:any)=>node.getWorldTransformMatrix().tx),start=load.x;
   game.feedback(true,{delay(){},tween(config:any){scene.tweens.add(config);}} as any,new ImageNode(),new ImageNode());
   assert(load.x>start,'Cart departs after correct final result');
   fruit.forEach((node:any,i:number)=>assert.equal(node.getWorldTransformMatrix().tx-before[i],load.x-start,'Every apple travels with its parent cart'));
   assert(game.slot.list.some((node:any)=>node.getData('numberValue')===data.result),'Full expression displays accepted result');
  }
  allowed=new Set(arithmeticArtForData(question.data));['number_socket','number_glyphs','math_signs','cta_play_plate'].forEach(key=>allowed.add(key));
 }
 if(levels===ADDITION_DRAFT_V3_LEVELS&&['picnic','festival'].includes(question.data.activity)){
  const data=question.data,source=board.list.find((node:any)=>node.getData('sourceBasket'));
  assert(source,'Picnic/festival exposes a large draggable basket');
  assert.equal(source.list.filter((node:any)=>node.list.length>0).length,data.b,'Source basket shows exactly the added quantity');
  assert(!source.list.some((node:any)=>['orchard_ten_frame','nene_carry_basket','white_rabbit_receive'].includes(node.getData('assetKey'))),'Source has no extra trays or carrying NPC');
  const animatedRoot=new Node(),animatedWork={moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>()};
  const animated=new ArithmeticAdventureBoard({scene,board:animatedRoot,data,work:animatedWork,choices:question.options,expected:question.expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});
  animated.render();const moving=animatedRoot.list.find((node:any)=>node.getData('sourceBasket')),received=(animated as any).main;
  const landing=received.getWorldTransformMatrix().transformPoint(0,0);
  moving.handlers.dragstart[0]();moving.handlers.drag[0]({},landing.x,landing.y);moving.handlers.dragend[0]();
  assert.equal(animatedWork.moves.size,data.b);assert.equal(moving.list.filter((node:any)=>node.list.length>0).length,0,'Animated pour removes apples from basket');assert.equal(moving.x,-435);assert.equal(moving.y,605,'Empty basket animates home');
  const transferred=received.list.filter((node:any)=>node.list.length>0);assert.equal(transferred.length,data.b,'Every poured apple belongs to the table');
  for(const [i,apple] of transferred.entries()){const cell=(animated as any).cartFruitPoint(i,data.b,1);assert.equal(apple.x,cell.x);assert.equal(apple.y,cell.y);}
  const target=(adventure as any).main,point=target.getWorldTransformMatrix().transformPoint(0,0);
  source.handlers.dragstart[0]();source.handlers.drag[0]({},point.x,point.y);source.handlers.dragend[0]();
  assert.equal(work.moves.size,data.b,'Dragging basket transfers the whole group');
  const finishedRoot=new Node(),finished=new ArithmeticAdventureBoard({scene,board:finishedRoot,data,work,choices:question.options,expected:question.expected,reduced:true,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});
  finished.render();const empty=finishedRoot.list.find((node:any)=>node.getData('sourceBasket'));
  assert(empty&&empty.list.length===1,'Empty wicker basket stays visible after transfer');
  const trays=(finished as any).main;
  assert.deepEqual([...trays.getData('operandCounts')],[data.a,data.b],'Table preserves operands rather than regrouping into 10 plus remainder');
  for(const group of [0,1])assert.equal(trays.list.filter((node:any)=>node.getData('operandGroup')===group).length,group===0?data.a:data.b);
 }
 if(question.data.activity==='stones')for(const card of cards){
  assert(card.list.some((node:any)=>node.getData('assetKey')==='number_stone'),'Stone answer keeps canonical stone artwork');
  assert(!card.list.some((node:any)=>node.getData('assetKey')==='number_tile'),'Stone answer never becomes a wooden tile');
 }
 if(!['delivery','stones'].includes(question.data.activity))for(const card of cards){
  const tile=card.list.find((node:any)=>node.getData('assetKey')==='number_tile');
  assert(tile,'Dragged answer uses canonical wooden tile');
  assert(Math.abs(tile.width*tile.scaleX-tile.height*tile.scaleY)<.01,'Dragged answer tile remains square');
 }
 if(levels===ADDITION_DRAFT_V3_LEVELS&&question.data.activity==='stones'){
  assert(!allowed.has('wicker_basket'),'Stone gameplay no longer loads or draws the decorative basket');
  const stones=(adventure as any).stonesList;assert((adventure as any).stoneEndpoint);
  assert(!((adventure as any).stoneEndpoint.list as any[]).some(node=>node.getData('numberValue')===question.expected),'Final stone does not reveal the answer early');
  assert(((adventure as any).stoneEndpoint.list as any[]).some(node=>node.getData('text')==='?'),'Unfilled destination displays a question mark');
  adventure.feedback(false,undefined,new ImageNode(),new ImageNode());assert(cards.every(card=>card.visible),'Wrong answer keeps all choices');
  assert(board.list.some((node:any)=>node.y===230),'Stone equation occupies its own upper row');
  assert(Math.min(...stones.map((stone:any)=>stone.point.y))-60-200>=230+32+24,'Jumping avatar keeps clear of equation');
  for(const height of [480,540,720,1080]){
   const resized=new Node();new ArithmeticAdventureBoard({scene:{...scene,scale:{width:1920,height}},board:resized,data:question.data,work,choices:question.options,expected:question.expected,reduced:true,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});
   assert(resized.y+174*resized.scaleY>=190-.01,'Equation socket clears header after resize');
   assert(resized.y+958*resized.scaleY<=height-20,'Stone choices remain within short canvas');
  }
 }
 if(question.data.activity==='recipe'){adventure.feedback(false,undefined,new ImageNode(),new ImageNode());assert(!((adventure as any).slot.list as any[]).some(node=>node.y===-30),'Wrong drop does not fill recipe socket');}
 const gates=(adventure as any).partyGates.map((gate:any)=>gate.scaleX);adventure.feedback(true,undefined,new ImageNode(),new ImageNode());
 if(['missing','balance'].includes(question.data.activity)&&question.data.op1!=='-'&&question.data.answerSlot!=='result'&&question.data.mode!=='two_ops')assert((adventure as any).main.visible,'Correct answer preserves one-basket final illustration');
 if(question.data.activity==='compare'){
  assert((adventure as any).slot.list.some((node:any)=>node.getData('signValue')===question.expected),'Accepted comparison sign remains in answer socket');
  (adventure as any).pans.forEach((pan:any,index:number)=>{const groups=pan.list.filter((node:any)=>node instanceof Node&&!(node instanceof ImageNode));assert.equal(groups.length,2);const expected=index===0?[question.data.a,question.data.b]:[question.data.secondA,question.data.secondB];groups.forEach((group:any,side:number)=>{assert.equal(group.list.length,expected[side]);group.list.forEach((fruit:any)=>{assert(group.y+fruit.y>145,'Fruit belongs on lower pan surface, not beam');assert(Math.abs(group.x+fruit.x)+18<118,'Two groups stay inside enlarged pan');});});});
 }
 if(question.data.activity==='stones'){
  assert(((adventure as any).stoneEndpoint.list as any[]).some(node=>node.getData('numberValue')===question.expected),'Correct answer remains on final stone during feedback');
  assert(!((adventure as any).stoneEndpoint.list as any[]).some(node=>node.getData('text')==='?'),'Correct answer replaces the question mark');
  cards.forEach(card=>{const value=card.list.find((node:any)=>node.getData('numberValue')!==undefined)?.getData('numberValue');assert.equal(card.visible,value!==question.expected,'Only the accepted stone disappears from the tray');});
 }
 if(question.data.activity==='delivery')for(const reduced of [true,false]){
  const deliveryWork:any={moves:new Set(),extra:new Set(),delivered:new Set()},deliveryBoard=new Node(),queue:any[]=[];
  const delivering=new ArithmeticAdventureBoard({scene,board:deliveryBoard,data:question.data,work:deliveryWork,choices:question.options,expected:question.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});delivering.render();
  const index=question.data.orderIndex,result=(delivering as any).deliveryResults.get(index),target=(delivering as any).deliveryTargets.get(index),total=question.data.orders[index].total;
  assert(result.list.some((node:any)=>node.getData('text')==='?'),'Delivery order starts with equals/question mark');
  const basket=deliveryBoard.list.find((node:any)=>node.getData('deliveryValue')===total);(delivering as any).orderIndex=index;
  delivering.feedback(false,undefined,new ImageNode(),new ImageNode());assert(!deliveryWork.delivered.has(index));
  delivering.feedback(true,{delay(_ms:number,fn:Function){fn();},tween(config:any){queue.push(config);}} as any,new ImageNode(),new ImageNode());
  let limit=40;while(queue.length&&limit--){const tween=queue.shift();for(const key of ['x','y','scale','alpha'])if(typeof tween[key]==='number'){if(key==='scale')tween.targets.setScale(tween[key]);else tween.targets[key]=tween[key];}tween.onComplete?.();}
  assert(limit>0);assert(!basket.active,'Delivered basket disappears after fade');
  assert(result.list.some((node:any)=>node.getData('numberValue')===total));assert(!result.list.some((node:any)=>node.getData('text')==='?'));
  const fruit=target.list.filter((node:any)=>node instanceof Node&&!(node instanceof ImageNode));assert.equal(fruit.length,total,'All delivered apples remain on tray');assert(fruit.every((node:any)=>node.y>=-40&&node.y<=60),'Apples settle onto tray surface');
  const restored=new ArithmeticAdventureBoard({scene,board:new Node(),data:question.data,work:deliveryWork,choices:question.options,expected:question.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});restored.render();
  assert((restored as any).deliveryResults.get(index).list.some((node:any)=>node.getData('numberValue')===total),'Completed equation survives redraw');
  const restoredTray=(restored as any).deliveryTargets.get(index);assert.equal(restoredTray.list.filter((node:any)=>node.getData('assetKey')===question.data.tokenAsset).length,total,'Redraw retains apples directly on tray');
 }
 if(levels===ADDITION_DRAFT_V3_LEVELS&&level.levelId==='av_002')for(const reduced of [true,false]){
  const sourceWork={moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>()},sourceBoard=new Node();
  const harvest=new ArithmeticAdventureBoard({scene,board:sourceBoard,data:question.data,work:sourceWork,choices:question.options,expected:question.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});harvest.render();
  const fruit=sourceBoard.list.filter((node:any)=>node.getData('destinations')&&node.x<0&&node.y<700);assert.equal(fruit.length,question.data.b,'Every source fruit supports drag');
  fruit[0].handlers.dragstart[0]();fruit[0].handlers.drag[0]({},-850,540);fruit[0].handlers.dragend[0]();assert.equal(sourceWork.moves.size,0,'Outside drop changes no quantity');
  for(const node of [...fruit].reverse()){node.handlers.dragstart[0]();node.handlers.drag[0]({},245,610);node.handlers.dragend[0]();}
  assert.equal(sourceWork.moves.size,question.data.b,'Rightmost-first drag moves all fruit');assert(harvest.canAnswer(question.expected),'Harvest accepts answer after all drops');
 }
 if(levels===ADDITION_DRAFT_V3_LEVELS&&question.data.activity==='festival'){
  assert.equal(gates.length,2);(adventure as any).partyGates.forEach((gate:any,index:number)=>assert(Math.abs(gate.scaleX-gates[index]*(question.data.stage===1?.1:1))<.0001,'Only final festival stop opens gate'));
 }
 if(question.data.activity==='recipe'){
  const slot=(adventure as any).slot,socket=slot.list.find((node:any)=>node.getData('assetKey')==='number_socket');
  assert.equal(socket.height*socket.scaleY,220,'Only cookie recipe receives the compact socket');
  assert((adventure as any).slot.y+110<=410,'Recipe socket leaves the cookie-box lid visible');
  for(const card of cards){const tile=card.list.find((node:any)=>node.getData('assetKey')==='number_tile');assert.equal(tile.height*tile.scaleY,typeof question.expected==='string'?200:145,'Recipe choices use compact square tiles');}
  if(typeof question.expected==='string'){
   assert(slot.list.some((node:any)=>node.y===-30&&node.list.length===3),'Correct expression stays in recipe socket');
   assert(slot.list.some((node:any)=>node.y===36&&node.getData('numberValue')===question.data.result),'Recipe socket also shows numeric result');
  }
 }else if((adventure as any).slot){
  const socket=(adventure as any).slot.list.find((node:any)=>node.getData('assetKey')==='number_socket');
  assert.equal(socket.height*socket.scaleY,112,'Other screens keep their original socket size');
 }
 if(levels===ADDITION_DRAFT_V3_LEVELS&&question.data.activity==='recipe'){
  const intro:any[]=[];const add=scene.tweens.add;scene.tweens.add=(config:any)=>{intro.push(config);return add(config);};
  const recipeWork={moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>(),recipePresented:false};
  const options={scene,board:new Node(),data:question.data,work:recipeWork,choices:question.options,expected:question.expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}};
  const recipe=new ArithmeticAdventureBoard(options);recipe.render();assert(recipeWork.recipePresented);assert(recipe.canAnswer(question.expected),'Tray intro releases input');assert(intro.some(config=>config.duration===900),'Second cookie tray is carried separately');
  const count=intro.length;new ArithmeticAdventureBoard({...options,board:new Node()}).render();assert.equal(intro.length,count,'Wrong/resize redraw does not restart presented trays');
 }
 if(levels===ADDITION_DRAFT_V3_LEVELS&&(question.data.journeyVersion===3||question.data.mode!=='two_ops')&&(question.data.prop==='cart'||question.data.activity==='cart')){
  const dragWork={moves:new Set<number>(),extra:new Set<number>(),delivered:new Set<number>()},dragBoard=new Node(),snaps:any[]=[];
  const dragScene={...scene,tweens:{...scene.tweens,add(config:any){snaps.push(config);return scene.tweens.add(config);}}};
  const dragCart=new ArithmeticAdventureBoard({scene:dragScene,board:dragBoard,data:question.data,work:dragWork,choices:question.options,expected:question.expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});dragCart.render();
  const initialCart=(dragCart as any).main;
  const fruit=dragBoard.list.filter((node:any)=>node.getData('destinations')&&node.x<0&&node.y<700);
  for(const token of [...fruit].reverse()){token.handlers.dragstart[0]();token.handlers.drag[0]({},initialCart.x-165,initialCart.y-60);token.handlers.dragend[0]();}
  assert.equal(dragWork.moves.size,question.data.b,'Drop on first cart tray accepts every added fruit');
  assert(snaps.filter(config=>config.duration===210).every(config=>config.x>initialCart.x),'All added fruit snaps onto second tray');
  const restored=new ArithmeticAdventureBoard({scene,board:new Node(),data:question.data,work:dragWork,choices:question.options,expected:question.expected,reduced:true,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});restored.render();
  const cart=(restored as any).main;
  assert.deepEqual([...cart.getData('operandCounts')],[question.data.a,question.data.b],'Cart preserves operand groups rather than filling first tray to ten');
  for(const group of [0,1])assert.equal(cart.list.filter((node:any)=>node.getData('operandGroup')===group).length,group===0?question.data.a:question.data.b);
  // Regression: a later round's 11–18 initial apples must retain the same
  // cell centres and physical size as added apples; never squeeze a third row.
  for(const initial of [11,14,18]){
   const overflow=new ArithmeticAdventureBoard({scene,board:new Node(),data:{...question.data,a:initial,b:2,result:initial+2},work:{moves:new Set([0,1]),extra:new Set(),delivered:new Set()},choices:[],expected:initial+2,reduced:true,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});overflow.render();
   const load=(overflow as any).main,fruits=load.list.filter((node:any)=>node.getData('operandGroup')!==undefined),trays=load.list.filter((node:any)=>node.getData('operandTray')!==undefined);
   assert.equal(trays.filter((node:any)=>node.getData('operandTray')===0).length,2,'Initial quantity over ten receives a second ten-cell tray within its operand group');
   assert.equal(fruits.filter((node:any)=>node.getData('operandGroup')===0).length,initial);
   for(const group of [0,1])for(const [i,fruit] of fruits.filter((node:any)=>node.getData('operandGroup')===group).entries()){
    const tray=trays.find((node:any)=>node.getData('operandTray')===group&&node.getData('trayIndex')===Math.floor(i/10));
    assert.equal(fruit.y-tray.y,-20+Math.floor(i%10/5)*40,'Apple centre matches its tray row');
    assert.equal(fruit.x-tray.x,(i%5-2)*52,'Apple centre matches its tray column');
    assert(Math.abs(fruit.height*fruit.scaleY-35)<.001,'Both operand groups use identical apple size');
   }
  }


  const animation:any[]=[];
  const normal=new ArithmeticAdventureBoard({scene,board:new Node(),data:question.data,work:{moves:new Set(),extra:new Set(),delivered:new Set()},choices:question.options,expected:question.expected,reduced:false,locked:()=>false,answer(){},redraw(){},manipulated(){},register(){}});
  normal.render();normal.feedback(true,{delay(_ms:number,fn:Function){fn();},tween(config:any){animation.push(config);}} as any,new ImageNode(),new ImageNode());
  const rotate=animation.find(config=>config.angle===360);assert(rotate&&rotate.targets.length===2,'Both cart wheels rotate after each stop');
  assert(animation.some(config=>config.duration===750&&config.alpha===0&&config.x!==undefined),'Cart departs after each stop');
  const still:any[]=[];adventure.feedback(true,{delay(_ms:number,fn:Function){fn();},tween(config:any){still.push(config);}} as any,new ImageNode(),new ImageNode());assert(!still.some(config=>config.angle===360),'Reduced motion omits wheel rotation');
 }
}
console.log('Cold-cache draw-key coverage: current 11 scenes/14 questions and historical illustrated boards; stone equation clearance/answer persistence, arbitrary-order fruit drag/outside drop, cart wheel/departure, cookie-tray intro persistence, final-only gate and reduced-motion guards passed.');

import forestSeed from '../docs/seed-levels-phase1.json';
for(const source of forestSeed.levels)for(let seed=0;seed<32;seed++){
 const variant=practiceBlueprint(source.levelId,{version:1,levelId:source.levelId,seed},source as any);
 assert.equal(variant.levelId,source.levelId);assert.equal(variant.targetSkillId,source.targetSkillId);
 assert(compileContent(variant.levelId,variant.mechanicType,variant.gameplayData,variant.questionPromptVi,variant.nameVi).questions.length>0);
}
const future={...forestSeed.levels[0],levelId:'future-test',mechanicType:'future-mechanic',gameplayData:{untouched:true},deterministicValidation:{expectedAnswer:1}};
assert.equal(JSON.stringify(practiceBlueprint(future.levelId,{version:2,levelId:future.levelId,seed:19},future as any)),JSON.stringify(future));
console.log('Forest: all 18 blueprints compile across 576 replay cases; unknown future mechanic falls back safely.');
let reduce=false;
const {additionReveal}=model('apps/game/src/ui/additionReveal.ts',{'phaser':PhaserAdapter,'./gameplayArt':helpers,'../services/audio':{soundService:{stopVoice(){},playMaterial(){},playAdditionChime(){},speakPrompt(){}}},'../services/preferences':{prefersReducedMotion:()=>reduce}});
allowed=new Set(['wooden_lock_pieces','addition_house_door','chibi_soft_glow']);
function revealFixture(reduced=false,river=false){let acknowledgements=0;const imageKeys:string[]=[];const listeners=new Map<string,Set<Function>>(),timers:any[]=[];const revealScene={add:{image:(_x:number,_y:number,key:string)=>{imageKeys.push(key);return new ImageNode();}},events:{on(key:string,fn:Function){if(!listeners.has(key))listeners.set(key,new Set());listeners.get(key)!.add(fn);},once(key:string,fn:Function){this.on(key,fn);},off(key:string,fn:Function){listeners.get(key)?.delete(fn);}},time:{delayedCall(ms:number,fn:Function){const timer={ms,fn,removed:false,remove(){this.removed=true;}};timers.push(timer);return timer;}},tweens:{add(){return {stop(){}};}}};
 const finish=additionReveal(revealScene,new Node(),new ImageNode(),380,320,reduced,()=>acknowledgements++,river?{grayKey:'island_subtraction_river_gray',nameVi:'Sông Phép Trừ'}:undefined);
 return {finish,listeners,timers,imageKeys,get acknowledgements(){return acknowledgements;}};
}
const opening=revealFixture();assert.equal(opening.acknowledgements,0);opening.finish();assert.equal(opening.acknowledgements,1);opening.finish();assert.equal(opening.acknowledgements,1);
const interrupted=revealFixture();interrupted.listeners.get('shutdown')!.forEach(fn=>fn());assert.equal(interrupted.acknowledgements,0);
const normal=revealFixture();assert.equal(normal.acknowledgements,0);normal.timers.find(timer=>timer.ms===3000).fn();assert.equal(normal.acknowledgements,1);
assert.equal(revealFixture(true).acknowledgements,1);
const changing=revealFixture();reduce=true;changing.listeners.get('update')!.forEach(fn=>fn());assert.equal(changing.acknowledgements,1);
reduce=false;
const riverOpening=revealFixture(false,true);assert(riverOpening.imageKeys.includes('island_subtraction_river_gray'));assert(!riverOpening.imageKeys.includes('island_addition_village_gray'));assert.equal(riverOpening.acknowledgements,0);riverOpening.timers.find(timer=>timer.ms===3000).fn();assert.equal(riverOpening.acknowledgements,1);riverOpening.finish();assert.equal(riverOpening.acknowledgements,1);
const riverInterrupted=revealFixture(false,true);riverInterrupted.listeners.get('shutdown')!.forEach(fn=>fn());assert.equal(riverInterrupted.acknowledgements,0);
assert.equal(revealFixture(true,true).acknowledgements,1);
console.log('Reveal lifecycle: completion/explicit skip/reduced motion acknowledge once; shutdown does not acknowledge.');

const {createBossRun}=model('apps/game/src/models/bossRun.ts');
const context=createBossRun('test-child',ADDITION_DRAFT_V3_LEVELS.at(-1)!.campaignConfig,ADDITION_CATALOG,'av_019');assert(validAdditionBossSelection(context.blueprints));assert.equal(context.bossBlueprint.contentVersionId,'addition-illustrated-v3:av_019');
assert(!validAdditionBossSelection(context.blueprints.map((level:any,index:number)=>index===0?{...level,contentVersionId:'addition-illustrated-v2:'+level.levelId}:level)));
const repeated=context.blueprints.find((level:any,index:number)=>context.blueprints.some((other:any,j:number)=>j!==index&&additionActivityFamily(other.gameplayData)===additionActivityFamily(level.gameplayData)))!,same=context.blueprints.find((level:any)=>level.levelId!==repeated.levelId&&additionActivityFamily(level.gameplayData)===additionActivityFamily(repeated.gameplayData))!;
assert(!validAdditionBossSelection([repeated,same,...context.blueprints.filter((level:any)=>level!==repeated&&level!==same)]));
console.log('Actual boss model and shared server contract agree; reject mixed revisions and adjacent repeats.');

import {additionMapLayout} from '../apps/game/src/models/additionMapLayout';
for(const ratio of [.15,.195,.25,.44,.5,.75,1]){const layout=additionMapLayout(ratio);assert.equal(layout.compact,false);assert.equal(layout.labelX,0);assert.equal(layout.labelY,80);assert.equal(layout.labelWidth,188);assert.equal(layout.discSize,115);assert(layout.labelContentWidth>0);}
console.log('Addition map: shared node presentation, independent route spacing.');

// River station 1 reuses S02. Check the full introductory subtraction domain
// against arithmetic, ordered movement and feedback, without publishing content.
for(let a=0;a<=10;a++)for(let b=0;b<=a;b++)for(const reduced of [false,true]){
 const raw={schemaVersion:1,profile:'S02',adventureVersion:2,mode:'jump_sub',activity:'stones',a,b,op1:'-',answerSlot:'result',resultMin:0,resultMax:10,operandMax:10};
 const compiled=compileContent('river-s02-contract','task_variant',raw);
 const question=compileArithmeticAdventure('river-s02-contract',compiled.blueprint.gameplayData)[0];
 assert.equal(compiled.questions[0].expected,question.expected,'Server and visual compiler agree');
 assert.equal(question.expected,a-b);assert(question.options.includes(a-b));
 assert(question.prompt.includes(`lùi ${b} bước`));
 allowed=new Set(arithmeticArtForData(question.data));allowed.add('number_socket');
 const board=new Node(),cards:any[]=[],queue:any[]=[];
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},events:{once(){},off(){}},input:{setDraggable(){}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(){return {};},killTweensOf(){}}};
 const game=new ArithmeticAdventureBoard({scene,board,data:question.data,work:{moves:new Set(),extra:new Set(),delivered:new Set()},choices:question.options,expected:question.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(card:any){cards.push(card);}});
 game.render();const stones=(game as any).stonesList;
 assert.equal(stones.length,b+1,'One start and exactly b backward steps');
 for(let i=1;i<stones.length;i++)assert(stones[i].point.x<stones[i-1].point.x,'Subtraction travels left');
 for(let i=0;i<b;i++)assert(stones[i].image.parentContainer.list.some((node:any)=>node.getData('numberValue')===a-i),'Stone number follows subtraction');
 const hero=new ImageNode(),nene=new ImageNode();game.positionActors(hero,nene);
 const transform=board.getWorldTransformMatrix(),start=transform.transformPoint(stones[0].point.x,stones[0].point.y),end=transform.transformPoint(stones.at(-1).point.x,stones.at(-1).point.y);
 assert.equal(hero.x,start.x);assert.equal(hero.y,start.y);
 game.feedback(false,undefined,hero,nene);assert.equal(hero.x,start.x);assert(cards.every(card=>card.visible),'Wrong answer keeps the tray');
 game.feedback(true,{tween(config:any){queue.push(config);},delay(_ms:number,fn:Function){queue.push({onComplete:fn});}} as any,hero,nene);
 let remaining=100,hops=0,lastX=start.x;
 while(queue.length&&remaining--){const config=queue.shift();if(config.targets&&'t' in config.targets){config.targets.t=1;config.onUpdate?.();assert(hero.x<lastX,'Every animated hop moves backward');lastX=hero.x;hops++;}config.onComplete?.();}
 assert(remaining>0,'Feedback completes in finite steps');assert.equal(hops,reduced?0:b);
 assert.equal(hero.x,end.x);assert.equal(hero.y,end.y);
 assert((game as any).stoneEndpoint.list.some((node:any)=>node.getData('numberValue')===a-b),'Endpoint shows the accepted remainder including zero');
 assert(!(game as any).stoneEndpoint.list.some((node:any)=>node.getData('text')==='?'));
 for(const card of cards){const value=card.list.find((node:any)=>node.getData('numberValue')!==undefined)?.getData('numberValue');assert.equal(card.visible,value!==a-b);}
}
assert.throws(()=>compileContent('river-s02-invalid','task_variant',{schemaVersion:1,profile:'S02',adventureVersion:2,mode:'jump_sub',activity:'stones',a:2,b:3,op1:'-',answerSlot:'result'}),'Negative remainder must be rejected');
console.log('River S02 prerequisite: all 66 introductory expressions, normal/reduced feedback, backward steps, zero, wrong retention and negative rejection passed. No Admin content published.');

// Exercise shared Phase 3 socket feedback on the real scene handler.
const harborAudioLog:string[]=[];
const {EnhancedTasksScene:SocketFeedbackScene}=model('apps/game/src/scenes/Phase3GamesScene.ts',{
 'phaser':PhaserAdapter,'./LessonScene':{LessonScene:class{}},
 '../ui/arithmeticAdventure':{ArithmeticAdventureBoard,arithmeticArtForData},'../ui/riverGames':{},'../ui/gameplayArt':helpers,
 '../services/audio':{soundService:{playBoatDeparture(){harborAudioLog.push('boat');return {stop(){harborAudioLog.push('stop');}};}}},'../ui/islandBoss':{},
 '../../../../packages/shared-types/src/phase3-games':{WEEK_NAMES:['Thứ hai'],SHAPE_NAMES:{},SOLID_ASSETS:{}},
 '../../../../packages/shared-types/src/island-cast':{BUS_PASSENGER_ASSETS:[],CLOCK_FOOD_ASSETS:[]}
});
allowed=new Set(['number_socket','icon_star']);
for(const expected of [7,'<','+']){
 const scene=new SocketFeedbackScene(),holds:number[]=[];
 Object.assign(scene,{board:new Node(),currentData:{mode:'missing_operand'},activeWork:{},level:{mechanicType:'missing_operand'},reduced:true,session:{active:[{expected}],index:1},feedback:{delay(ms:number){holds.push(ms);}}});
 const socket=scene.token('number_socket',230,425,95);
 scene.afterAnswer(false);assert(!scene.board.list.some((node:any)=>node.getData('numberValue')===expected||node.getData('signValue')===expected));
 scene.afterAnswer(true);
 assert(scene.board.list.some((node:any)=>node.x===socket.x&&node.y===socket.y&&(node.getData('numberValue')===expected||node.getData('signValue')===expected)),'Shared socket retains accepted number/operator/comparison sign');
 assert(holds.includes(1100),'Shared socket keeps result visible before advancing');
}
console.log('Accepted socket number/sign and observation hold checks passed.');

// Actual harbor movement/feedback methods, normal and reduced motion; no browser.
allowed=new Set(['phase3_water_splash']);
for(const reduced of [false,true]){
 const scene:any=new SocketFeedbackScene(),queue:any[]=[],delays:any[]=[],actor:any=new Node(0,555),boat:any=new Node(280,610);actor.scene=true;boat.scene=true;
 let redraws=0,removed=0;boat.setData('floatTween',{remove(){removed++;}});
 Object.assign(scene,{reduced,board:new Node(),scale:{width:1920},rerender(){redraws++;},tweens:{add(config:any){queue.push(config);}},feedback:{tween(config:any){queue.push(config);},delay(ms:number,fn:Function){delays.push({ms,fn});}}});
 scene.walkGangway(actor,-765,610,true);let guard=8,walks=0;
 while(queue.length&&guard--){const t=queue.shift();Object.assign(t.targets,{x:t.x,y:t.y});walks++;assert.equal(t.duration,210);t.onComplete?.();}
 assert.equal(redraws,1);assert.equal(walks,reduced?0:3);assert.equal(scene.manipulationLocked,false);
 const before=harborAudioLog.length;scene.departBoat(boat);assert.equal(removed,1);
 if(reduced){assert.equal(delays.length,0);assert.equal(queue[0].alpha,0);assert.equal(harborAudioLog.length,before);}
 else{
  delays.sort((a,b)=>a.ms-b.ms).forEach(t=>t.fn());assert.equal(harborAudioLog[before],'boat');assert.equal(scene.board.list.length,5,'Five bounded water wakes, no dust');
  assert(scene.board.list.every((n:any)=>n.getData('assetKey')==='phase3_water_splash'));
  assert(queue.some(t=>t.targets===boat&&t.x>1000&&t.duration===1150));
  queue.forEach(t=>t.onComplete?.());assert.equal(scene.busSound,undefined,'Departure sound released');
 }
}
console.log('Harbor: actual three-step gangway, bounded water departure, sound ownership and reduced motion passed.');

// Authored two-step missing-number boards use one basket and one answer socket.
for(const profile of ['A03','S03'])for(const [op1,op2] of [['+','+'],['-','-'],['+','-'],['-','+']])for(const answerSlot of ['a','b','c','result'])for(const reduced of [false,true]){
 const data={schemaVersion:1,profile,adventureVersion:2,mode:'two_ops',activity:'missing',journeyVersion:2,a:9,b:4,c:2,op1,op2,answerSlot,tokenAsset:'tree_apple',resultMin:0,resultMax:20};
 const compiled=compileContent('two-step-missing','task_variant',data),q=compileArithmeticAdventure('two-step-missing',data)[0];
 assert.equal(compiled.questions[0].expected,q.expected);
 assert.equal(compiled.questions.length,1);
 allowed=new Set(arithmeticArtForData(q.data));['number_socket','number_glyphs','math_signs','cta_play_plate'].forEach(key=>allowed.add(key));
 const board=new Node(),work:any={moves:new Set(),extra:new Set(),delivered:new Set()},queue:any[]=[],counts:number[]=[];
 const scene:any={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},events:{once(){},off(){}},time:{delayedCall(){return {remove(){}};}},input:{setDraggable(){}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(c:any){queue.push(c);return {};},killTweensOf(){}}};
 const submitted:any[]=[];
 const make=()=>new ArithmeticAdventureBoard({scene,board,data:q.data,work,choices:q.options,expected:q.expected,reduced,locked:()=>false,answer(v:any){submitted.push(v);},redraw(){},manipulated(){},register(){}});
 const game:any=make();game.render();
 const basket=game.main;assert.equal(board.list.filter((n:any)=>n.list.some((c:any)=>c.getData('assetKey')==='wicker_basket')).length,1);
 assert.equal(board.list.filter((n:any)=>n.list.some((c:any)=>c.getData('assetKey')==='number_socket')).length,1);
 if(!reduced){assert.equal(basket.getData('illustratedCount'),9);assert(!game.canAnswer(q.expected));}
 let guard=60;
 while(queue.length&&guard--){const c=queue.shift();assert(!game.canAnswer(q.expected),'Answers wait until both steps settle');c.onComplete?.();counts.push(basket.getData('illustratedCount'));}
 assert(guard>0,'Animation terminates');assert.equal(basket.getData('illustratedCount'),q.data.result);assert(game.canAnswer(q.expected));
 assert(game.canAnswer(q.options.find((v:any)=>v!==q.expected)),'Wrong choices reach scoring after illustration');
 const card=board.list.find((n:any)=>n.list.some((c:any)=>c.getData('numberValue')===q.expected)&&n.getData('destinations'));
 card.handlers.pointerdown[0]({id:7});card.handlers.pointerup[0]({id:7});
 if(!reduced){const flight=queue.shift();assert(flight&&flight.duration===260,'Tap flies before submitting');flight.onComplete();}
 assert.deepEqual(submitted,[q.expected],'A single answer-card tap submits without tapping socket');
 card.handlers.pointerup[0]({id:7});assert.equal(submitted.length,1,'Release without a fresh press does not submit twice');
 card.handlers.pointerdown[0]({id:7});card.handlers.pointerout[0]();card.handlers.pointerup[0]({id:7});assert.equal(submitted.length,1,'Leaving card cancels tap');
 const intermediate=op1==='+'?13:5;
 if(!reduced){assert(counts.includes(intermediate),'First step settles before second step');assert(counts.every(n=>n>=0&&n<=20));}
 const restored:any=make();restored.render();assert.equal(queue.length,0,'Completed illustration survives resize/wrong answer');assert.equal(restored.main.getData('illustratedCount'),q.data.result);
 restored.main.handlers.pointerup[0]();if(!reduced){assert(!restored.canAnswer(q.expected));assert(queue.length>0,'Basket tap replays both steps');}
 const rand=rng(71);for(let i=0;i<20;i++){const practice=randomArithmeticAdventure(data,(min,max)=>min+Math.floor(rand()*(max-min+1)));const next=compileContent('practice-missing','task_variant',practice);assert.equal(next.questions.length,1);assert.equal(next.blueprint.gameplayData.answerSlot,answerSlot);}
}
assert.throws(()=>compileContent('negative-step','task_variant',{schemaVersion:1,profile:'A03',adventureVersion:2,mode:'two_ops',activity:'missing',a:1,b:2,c:3,op1:'-',op2:'+',answerSlot:'b'}));
console.log('PASS: two-step missing basket ++/--/+-/-+, all four blank positions, one socket, animation/gates/replay/resize/reduced motion, practice and negative intermediate validation.');

// Real river scene input handlers, finite motion, resize reconstruction and cold-cache assets.
const completionControls=model('apps/game/src/ui/completionControl.ts',{'../ui/gameplayArt':helpers,'./gameplayArt':helpers,'../services/preferences':{prefersReducedMotion:()=>false},'../services/audio':{soundService:{playDeliveryBell:()=>({stop(){},pause(){},resume(){}})}}});
const {DragDropScene}=model('apps/game/src/scenes/DragDropScene.ts',{'./LessonScene':{LessonScene:BaseScene},'../ui/gameplayArt':helpers,'../ui/placeGesture':{},'../ui/completionControl':completionControls,'../services/audio':{soundService:{playPop(){}}}});
allowed=new Set(['npc_river_duck','npc_river_otter','wicker_basket','tree_apple','completion_button','cta_play_plate']);
for(const key of allowed){const asset=assets[key];assert(asset&&fs.existsSync(path.join(root,'apps/game/public',asset.path)));}
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(const reduced of [false,true]){
 const level=compileContent('gift-input','drag_drop',{initialCount:a,removeCount:b,deliveryContext:'river_gift'}).blueprint,scene=new DragDropScene(),nodes:Node[]=[],input=new Node(),events=new Node();
 const make=(x:number,y:number)=>{const n=new Node(x,y);nodes.push(n);return n;};
 Object.assign(scene,{level,session:new LessonSession(level.levelId,undefined,undefined,true,0,level),reduced,busy:false,game:{canvas:{clientWidth:960}},scale:{width:1920,height:1080,displaySize:{width:960}},stage:new Node(960,0),options:[],input,events,time:{delayedCall(){return {remove(){}};}},children:{moveBelow(){}},add:{container:make},tweens:{add(config:any){assert(config.duration<=(Array.isArray(config.angle)?450:220));Object.assign(config.targets,{x:config.x??config.targets.x,y:config.y??config.targets.y});config.onComplete?.();return {remove(){}};}},resetHint(){},choice(value:any,x:number,y:number){this.options.push(new Node(x,y));}});
 scene.renderQuestion();assert.deepEqual(Array.from(scene.extraArt()),['npc_river_duck','npc_river_otter']);
 const source=nodes[0],target=nodes[1],token=nodes[2],confirm=nodes.find(n=>n.getData('action')==='complete')!;
 const emit=(node:Node,event:string,p:any)=>{for(const fn of node.handlers[event]||[])fn(p);};
 const pointer={id:1,x:token.x,y:token.y};emit(token,'pointerdown',pointer);emit(input,'pointermove',{id:1,x:20,y:20});emit(input,'pointerup',{id:1,x:20,y:20});assert.equal(scene.session.moved.size,0,'Outside drop is not a math attempt');assert.equal(scene.accepted,0);
 emit(token,'pointerdown',pointer);emit(input,'pointerup',pointer);emit(target,'pointerup',pointer);assert.equal(scene.session.moved.size,1,'Tap token then whole receiving basket transfers');
 if(a>1){emit(token,'pointerdown',{id:1,x:token.x,y:token.y});emit(input,'pointermove',{id:1,x:source.x,y:source.y});emit(input,'pointerup',{id:1,x:source.x,y:source.y});assert.equal(scene.session.moved.size,0,'Transferred fruit can return to the source');scene.moveActions.get(0)();}
 for(let id=1;id<b;id++)scene.moveActions.get(id)();
 emit(confirm,'pointerup',pointer);assert.equal(scene.session.current.kind,'river-gift','Release without press must not confirm');emit(confirm,'pointerdown',pointer);emit(confirm,'pointerup',pointer);assert.equal(scene.session.current.kind,'river-remainder');assert.equal(scene.session.moved.size,b);
 for(const fn of source.handlers.destroy||[])fn();assert.equal((input.handlers.pointermove||[]).length,0);assert.equal((input.handlers.pointerup||[]).length,0);
 scene.renderQuestion();assert.equal(scene.session.moved.size,b);assert.equal(scene.options.length,scene.session.current.options.length);assert.equal(scene.moveActions.size,0,'Confirmed phase disables transfer after resize/redraw');
}
console.log('River gift scene: 110 normal/reduced renders; tap/drop/undo/outside/confirm, cleanup/redraw and real canonical files passed; Canvas art QA remains manual.');

// Simplified v2 uses the actual tap/drag helper and one answer only.
const simpleGesture=model('apps/game/src/ui/placeGesture.ts',{'./flyToTarget':{flyToTarget:(_scene:any,_token:any,_target:any,_reduced:any,done:Function)=>done()}});
const {DragDropScene:SimpleGiftScene}=model('apps/game/src/scenes/DragDropScene.ts',{'./LessonScene':{LessonScene:BaseScene},'../ui/gameplayArt':helpers,'../ui/placeGesture':simpleGesture,'../services/audio':{soundService:{playPop(){}}}});
allowed=new Set(['npc_river_duck_hold_apple_basket','wicker_basket','tree_apple']);
for(const key of allowed)assert(assets[key]&&fs.existsSync(path.join(root,'apps/game/public',assets[key].path)));
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(const reduced of [false,true]){
 const level=compileContent('simple-input','drag_drop',{initialCount:a,removeCount:b,deliveryContext:'river_gift',deliveryVersion:2}).blueprint,scene=new SimpleGiftScene(),nodes:Node[]=[],input=new Node(),events=new Node();
 const make=(x:number,y:number)=>{const n=new Node(x,y);nodes.push(n);return n;};
 Object.assign(scene,{level,session:new LessonSession(level.levelId,undefined,undefined,true,0,level),reduced,busy:false,game:{canvas:{clientWidth:960}},scale:{width:1920,height:1080,displaySize:{width:960}},stage:new Node(960,0),options:[],input,events,add:{container:make},tweens:{killTweensOf(){},add(config:any){assert(config.duration<=220);config.onComplete?.();return {};}},refreshQuestionPrompt(){},resetHint(){},choice(value:any,x:number,y:number){this.options.push(new Node(x,y).setData('answer',value));}});
 scene.renderQuestion();assert.equal(scene.options.length,0);assert.equal(scene.session.questions.length,1);
 assert.deepEqual(Array.from(scene.extraArt()),['npc_river_duck_hold_apple_basket']);
 const target=nodes[2],token=nodes[3],emit=(node:Node,event:string,p:any)=>{for(const fn of node.handlers[event]||[])fn(p);};
 const pointer={id:1,x:token.x,y:token.y};emit(token,'pointerdown',pointer);emit(input,'pointermove',{id:1,x:10,y:10});emit(input,'pointerup',{id:1,x:10,y:10});assert.equal(scene.session.moved.size,0);assert.equal(scene.accepted,0);
 emit(token,'pointerdown',pointer);emit(input,'pointerup',pointer);assert.equal(scene.session.moved.size,1,'A tap auto-delivers without selecting the target');
 for(let i=1;i<b;i++)scene.moveActions.get(i)();
 assert.equal(scene.session.moved.size,b);assert.equal(scene.options.length,scene.session.current.options.length);assert.equal(scene.moveActions.size,0);
 assert.equal(scene.session.current.prompt,'Còn lại mấy quả táo?');
 const wrong=scene.session.current.options.find((v:any)=>v!==a-b);scene.session.answer(wrong);assert.equal(scene.session.moved.size,b);
 for(const fn of events.handlers.shutdown||[])fn();assert.equal((input.handlers.pointerup||[]).length,0);
 scene.options=[];scene.renderQuestion();assert.equal(scene.session.moved.size,b);assert.equal(scene.options.length,scene.session.current.options.length);
 assert(scene.session.answer(a-b).correct);
 assert(target.y>500,'Held basket target remains below the duck face');
}
console.log('Simple gift v2: 110 normal/reduced cases; tap auto-delivery, outside cancel, b limit, one answer, wrong/redraw retention and cleanup passed.');
// Current S03: each tap commits one apple; redraw preserves the exact transferred set.
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(const reduced of [false,true]){
 const data={adventureVersion:2,profile:'S03',mode:'missing_sub',illustrationContext:'river_take',activity:'missing',answerSlot:'b',op1:'-',operandMax:10,a,b,tokenAsset:'tree_apple',resultMin:0,resultMax:10},q=compileArithmeticAdventure('take-check',data)[0];
 allowed=new Set([...arithmeticArtForData(q.data),'number_socket','number_glyphs','math_signs','cta_play_plate']);assert(allowed.has('npc_river_otter_hold_apple_basket'));
 const timers:any[]=[],tweens:any[]=[],board=new Node(),work:any={moves:new Set(),extra:new Set(),delivered:new Set()},cards:any[]=[];
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},input:{setDraggable(){}},events:{once(){},off(){}},time:{delayedCall(ms:number,fn:Function){const t={ms,fn,remove(){}};timers.push(t);return t;}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(c:any){tweens.push(c);return {};},killTweensOf(){}}};
 const render=()=>{board.list=[];cards.length=0;const game=new ArithmeticAdventureBoard({scene,board,data:q.data,work,choices:q.options,expected:q.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(c:any){cards.push(c);}});game.render();return game;};
 let game=render();assert.equal(timers.length,0,'Apples wait for the child, never auto-transfer');
 for(let i=0;i<b;i++){
  assert(!game.canAnswer(b));assert.equal(cards.length,0);
  const token=board.list.find((n:any)=>n.getData('destinations'))!;token.handlers.pointerdown[0]({id:7});token.handlers.pointerup[0]({id:7});
  if(!reduced){const rise=tweens.shift();assert.equal(rise.duration,240);rise.onComplete();const land=tweens.shift();assert.equal(land.duration,240);land.onComplete();}
  assert.equal(work.moves.size,i+1);game=render();
  const recipient=board.list.find((n:any)=>n.getData('riverRecipient'));assert.equal((game as any).main.getData('illustratedCount'),a-i-1);assert.equal(recipient.getData('illustratedCount'),i+1);
 }
 assert(work.missingIllustrated);assert(game.canAnswer(b));assert.equal(cards.length,q.options.length);const before=timers.length;render();assert.equal(timers.length,before);
}
console.log('S03: 110 normal/reduced interactive scenes, finite two-part flights, exact transfers/count conservation, answer gating and redraw retention passed.');

// River story reuses the finite observation, full formula cards and existing gestures.
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(const reduced of [false,true]){
 const data={adventureVersion:2,profile:'S04',mode:'expression_sub',illustrationContext:'river_story',activity:'recipe',answerSlot:'result',op1:'-',operandMax:10,a,b,tokenAsset:'life_square_cookie',resultMin:0,resultMax:10},q=compileArithmeticAdventure('take-check',data)[0];
 allowed=new Set([...arithmeticArtForData(q.data),'number_socket','number_glyphs','math_signs','cta_play_plate']);assert(allowed.has('npc_river_duck'));assert(!allowed.has('white_rabbit_npc'));assert(!allowed.has('fruit_transfer_arrow'));
 const timers:any[]=[],tweens:any[]=[],board=new Node(),work:any={moves:new Set(),extra:new Set(),delivered:new Set()},cards:any[]=[];
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},input:{setDraggable(){}},events:{once(){},off(){}},time:{delayedCall(ms:number,fn:Function){const t={ms,fn,removed:false,remove(){this.removed=true;}};timers.push(t);return t;}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(c:any){tweens.push(c);return {};},killTweensOf(){}}};
 const render=()=>new ArithmeticAdventureBoard({scene,board,data:q.data,work,choices:q.options,expected:q.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(c:any){cards.push(c);}});
 const adventure=render();adventure.render();const source=(adventure as any).main,recipient=board.list.find((n:any)=>n.getData('riverRecipient'));
 assert.equal(q.expected,`${a}-${b}=${a-b}`);assert.equal(q.data.result,a-b);
 if(!reduced){assert.equal(source.getData('illustratedCount'),a);assert.equal(cards.length,0);assert(!adventure.canAnswer(q.expected));timers.find(t=>t.ms===1000).fn();
  for(let i=0;i<b;i++){const flight=tweens.shift();assert(flight&&flight.duration===300);assert.equal(source.getData('illustratedCount')+recipient.getData('illustratedCount')+1,a);flight.onComplete();}
 }
 assert(work.missingIllustrated);assert.equal(source.getData('illustratedCount'),a-b);assert.equal(recipient.getData('illustratedCount'),b);assert(adventure.canAnswer(q.expected));assert.equal(cards.length,q.options.length);assert(cards.every(c=>c.width>=320&&c.height>=160));assert(cards.every(c=>c.list.length===7),'Card renders shadow, wood and all five formula symbols');
 const before=timers.length;const redrawn=render();redrawn.render();assert.equal(timers.length,before,'Wrong/redraw retains completed illustration instead of auto-replaying');
}
console.log('S04 river story: 110 normal/reduced scenes, conserved cookies, gated full-equation cards, zero/equal removed-remainder distractors and redraw retention passed.');

// Held basket v2 starts with the duck owning every cookie, not with a disconnected tray.
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(const reduced of [false,true]){
 const data={adventureVersion:2,profile:'S04',mode:'expression_sub',illustrationContext:'river_story',storyVersion:2,activity:'recipe',answerSlot:'result',op1:'-',operandMax:10,a,b,tokenAsset:'life_square_cookie',resultMin:0,resultMax:10},q=compileArithmeticAdventure('take-check',data)[0];
 allowed=new Set([...arithmeticArtForData(q.data),'number_socket','number_glyphs','math_signs','cta_play_plate']);assert(allowed.has('npc_river_duck_hold_basket'));assert(allowed.has('npc_river_otter'));assert(!allowed.has('orchard_supply_tray'));assert(!allowed.has('white_rabbit_npc'));assert(!allowed.has('fruit_transfer_arrow'));
 const timers:any[]=[],tweens:any[]=[],board=new Node(),work:any={moves:new Set(),extra:new Set(),delivered:new Set()},cards:any[]=[];
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},input:{setDraggable(){}},events:{once(){},off(){}},time:{delayedCall(ms:number,fn:Function){const t={ms,fn,removed:false,remove(){this.removed=true;}};timers.push(t);return t;}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(c:any){tweens.push(c);return {};},killTweensOf(){}}};
 const render=()=>new ArithmeticAdventureBoard({scene,board,data:q.data,work,choices:q.options,expected:q.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(c:any){cards.push(c);}});
 const adventure=render();adventure.render();const source=(adventure as any).main,recipient=board.list.find((n:any)=>n.getData('riverRecipient'));
 assert(board.list.indexOf(board.list.find((n:any)=>n.getData('riverOwner'))) < board.list.indexOf(source),'Cookies draw above the held basket owner');assert.equal(source.x,-430);assert(q.prompt.includes('Chạm rổ'));
 assert.equal(q.expected,`${a}-${b}=${a-b}`);assert.equal(q.data.result,a-b);
 if(!reduced){assert.equal(source.getData('illustratedCount'),a);assert.equal(cards.length,0);assert(!adventure.canAnswer(q.expected));timers.find(t=>t.ms===1000).fn();
  for(let i=0;i<b;i++){const flight=tweens.shift();assert(flight&&flight.duration===300);assert.equal(source.getData('illustratedCount')+recipient.getData('illustratedCount')+1,a);flight.onComplete();}
 }
 assert(work.missingIllustrated);assert.equal(source.getData('illustratedCount'),a-b);assert.equal(recipient.getData('illustratedCount'),b);assert(adventure.canAnswer(q.expected));assert.equal(cards.length,q.options.length);assert(cards.every(c=>c.width>=320&&c.height>=160));assert(cards.every(c=>c.list.length===7),'Card renders shadow, wood and all five formula symbols');
 const before=timers.length;const redrawn=render();redrawn.render();assert.equal(timers.length,before,'Wrong/redraw retains completed illustration instead of auto-replaying');
}
console.log('Held basket v2: 110 normal/reduced scenes, conserved cookies, gated full-equation cards, zero/equal removed-remainder distractors and redraw retention passed.');

// Paired v3 uses equal-height owners, each holding an empty canonical basket.
for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(const reduced of [false,true])for(const storyVersion of [3,4]){
 const data={adventureVersion:2,profile:'S04',mode:'expression_sub',illustrationContext:'river_story',storyVersion,activity:'recipe',answerSlot:'result',op1:'-',operandMax:10,a,b,tokenAsset:'life_square_cookie',resultMin:0,resultMax:10},q=compileArithmeticAdventure('take-check',data)[0];
 allowed=new Set([...arithmeticArtForData(q.data),'number_socket','number_glyphs','math_signs','cta_play_plate']);assert(allowed.has('npc_river_duck_hold_basket'));assert(allowed.has('npc_river_otter_hold_basket'));assert(!allowed.has('npc_river_otter'));assert(!allowed.has('orchard_supply_tray'));assert(!allowed.has('white_rabbit_npc'));assert(!allowed.has('fruit_transfer_arrow'));
 const timers:any[]=[],tweens:any[]=[],board=new Node(),work:any={moves:new Set(),extra:new Set(),delivered:new Set()},cards:any[]=[];
 const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},input:{setDraggable(){}},events:{once(){},off(){}},time:{delayedCall(ms:number,fn:Function){const t={ms,fn,removed:false,remove(){this.removed=true;}};timers.push(t);return t;}},add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},tweens:{add(c:any){tweens.push(c);return {};},killTweensOf(){}}};
 const render=()=>new ArithmeticAdventureBoard({scene,board,data:q.data,work,choices:q.options,expected:q.expected,reduced,locked:()=>false,answer(){},redraw(){},manipulated(){},register(c:any){cards.push(c);}});
 const adventure=render();adventure.render();const source=(adventure as any).main,recipient=board.list.find((n:any)=>n.getData('riverRecipient'));
 assert(board.list.indexOf(board.list.find((n:any)=>n.getData('riverOwner'))) < board.list.indexOf(source),'Cookies draw above the held basket owner');assert.equal(source.x,-430);const owner=board.list.find((n:any)=>n.getData('riverOwner')),receiver=board.list.find((n:any)=>n.getData('riverReceiver'));assert(Math.abs(owner.height*owner.scaleY-(storyVersion===4?220:560))<.001);assert(Math.abs(receiver.height*receiver.scaleY-(storyVersion===4?220:560))<.001);assert.equal(owner.y,receiver.y);assert.equal(recipient.x,receiver.x);assert(!recipient.list.some((n:any)=>n.getData('basketArt')),'No separate floor basket');assert(q.prompt.includes('Chạm rổ'));
 assert.equal(q.expected,`${a}-${b}=${a-b}`);assert.equal(q.data.result,a-b);
 if(!reduced){assert.equal(source.getData('illustratedCount'),a);assert.equal(cards.length,0);assert(!adventure.canAnswer(q.expected));timers.find(t=>t.ms===1000).fn();
  for(let i=0;i<b;i++){const flight=tweens.shift();assert(flight&&flight.duration===300);assert.equal(source.getData('illustratedCount')+recipient.getData('illustratedCount')+1,a);flight.onComplete();}
 }
 assert(work.missingIllustrated);assert.equal(source.getData('illustratedCount'),a-b);assert.equal(recipient.getData('illustratedCount'),b);assert(adventure.canAnswer(q.expected));assert.equal(cards.length,q.options.length);assert(cards.every(c=>c.width>=320&&c.height>=160));assert(cards.every(c=>c.list.length===7),'Card renders shadow, wood and all five formula symbols');
 const before=timers.length;const redrawn=render();redrawn.render();assert.equal(timers.length,before,'Wrong/redraw retains completed illustration instead of auto-replaying');
}
console.log('Paired held baskets v3/v4: 220 normal/reduced scenes, conserved cookies, gated full-equation cards, zero/equal removed-remainder distractors and redraw retention passed.');

// New river activities: real renderers with finite timers, undo/actual answers and shared math.
import {RIVER_PROFILES,riverDefault,compileRiver,riverDomain,groupTotals} from '../packages/shared-types/src/river-games';
import {compilePhase3} from '../packages/shared-types/src/phase3-games';
import {exactPracticeSpace,taskIdentity} from '../packages/shared-types/src/practice-space';
const riverMotion=model('apps/game/src/ui/riverMotion.ts',{'phaser':PhaserAdapter});
const {RiverBoard,RIVER_ART}=model('apps/game/src/ui/riverGames.ts',{'phaser':PhaserAdapter,'./gameplayArt':helpers,'./completionControl':completionControls,'./riverMotion':riverMotion,'../services/audio':{soundService:{playPop(){},playMaterial(){},settings:{effects:0}}}});
let riverCases=0;
for(const [profile] of RIVER_PROFILES){
 const data={...riverDefault(profile),...(profile==='R02'?{raftVersion:1}:{}),...(profile==='R01'?{leafVersion:1}:{}),...(profile==='R03'?{harvestVersion:1}:{}),...(['R04','R05','R06'].includes(profile)?{observationVersion:1}:{})},bp=compileContent('river-'+profile,'task_variant',data).blueprint,space=exactPracticeSpace(bp);
 assert(space.size>1n);
 for(let rank=0n;rank<space.size;rank++){
  const variant=space.at(rank),q=compileRiver(bp.levelId,variant.gameplayData)[0];assert.equal(space.rank(variant),rank);assert(q.options.includes(q.expected));
  const d=q.data,expected=profile==='R03'?d.b:profile==='R04'?(d.a-d.b>d.secondA-d.secondB?'>':d.a-d.b<d.secondA-d.secondB?'<':'='):profile==='R05'?d.operatorTarget:d.a-d.b;assert.equal(q.expected,expected);assert.equal(d.result,profile==='R05'&&d.operatorTarget==='+'?d.a+d.b:d.a-d.b);
 }
 for(const reduced of [false,true]){
  const q=compileRiver('river-render',data)[0],board=new Node(),timers:any[]=[],tweens:any[]=[],cards:any[]=[],work={selected:new Set<number>(),page:0,illustrated:false};let response:any;
  allowed=new Set([...RIVER_ART,'number_glyphs','math_signs']);
  const scene={scale:{width:1920,height:1080},game:{canvas:{clientWidth:960}},sys:{isActive:()=>true},events:new Node(),add:{container:(x:number,y:number)=>new Node(x,y),text:(x:number,y:number,text:string)=>new Node(x,y).setData('text',text)},time:{delayedCall(ms:number,fn:Function){const t={ms,fn,remove(){}};timers.push(t);return t;}},tweens:{killTweensOf(){},add(c:any){tweens.push(c);return {remove(){c.cancelled=true;}};}}};
  const game=new RiverBoard({scene,board,data:q.data,work,choices:q.options,expected:q.expected,reduced,locked:()=>false,answer:(v:any)=>{response=v;},redraw(){},manipulated(){},register:(c:any)=>cards.push(c)});game.render();
  if(profile==='R09'){assert(!game.canAnswer(q.expected));assert.equal(cards.length,0);timers.at(-1).fn();assert(work.illustrated);assert.equal(work.selected.size,data.b);assert(game.canAnswer(q.expected));assert.equal(cards.length,q.options.length);}
  else if(['R04','R05','R06','R07'].includes(profile)){
   if(!reduced){assert.equal(cards.length,0);assert(!game.canAnswer(q.expected));for(const t of [...timers].filter(t=>t.ms===900))t.fn();while(tweens.length)tweens.shift().onComplete();}
   assert(work.illustrated);assert(game.canAnswer(q.expected));assert.equal(cards.length,q.options.length);
  }else{
   const units=board.list.filter((n:any)=>n.getData('unitId')!==undefined||n.getData('groupId')!==undefined);
   assert(units.length>0);const first=units[0],key=first.getData('groupId')??first.getData('unitId');first.handlers.pointerup[0]();assert(work.selected.has(key));const leave=tweens.at(-1);if(profile==='R02'&&!reduced){assert.equal(leave.targets,first.getData('raftVisual'));assert.equal(leave.x,85);assert.equal(leave.duration,480);assert.equal(first.x,(0-(data.groups.length-1)/2)*250,'Hit stays at its original berth');}first.handlers.pointerup[0]();assert(!work.selected.has(key),'Second tap undoes exactly the same unit/group');if(profile==='R02'&&!reduced){assert(leave.cancelled,'Undo cancels the departing tween');assert.equal(tweens.at(-1).x,0);assert.equal(tweens.at(-1).duration,320);}if(profile==='R02'&&reduced)assert.equal(tweens.length,0);
   if(profile==='R08'){assert(!game.canAnswer(q.expected));for(let i=0;i<data.b;i++)work.selected.add(i);assert(game.canAnswer(q.expected));}
   else{cards[0].handlers.pointerdown[0]({id:1});cards[0].handlers.pointerup[0]({id:1});assert.equal(response,profile==='R03'?0:data.a,'Confirm reports actual manipulation, not the authored answer');}
  }
  for(const card of cards)assert(card.width*.5>=64&&card.height*.5>=88,'Physical answer hitbox minimum');riverCases++;
 }
}
assert.throws(()=>compileRiver('bad',{...riverDefault('R02'),raftVersion:1,groups:[2,2,2,2],b:3}));
assert.throws(()=>compileRiver('bad',{...riverDefault('R08'),a:11}));
assert.equal(compileRiver('valid20',{...riverDefault('R08'),maxQuantity:20,a:14,b:3})[0].expected,11);
assert.throws(()=>compileRiver('borrow20',{...riverDefault('R08'),maxQuantity:20,a:14,b:6}));
assert.throws(()=>compileRiver('bad',{...riverDefault('R05'),b:0}));
assert.throws(()=>compileRiver('bad',{...riverDefault('R06'),b:2}));
const cmp=compileContent('cmp','task_variant',riverDefault('R04')).blueprint,cmp2=compileContent('cmp','task_variant',{...riverDefault('R04'),secondA:8}).blueprint;assert.notDeepEqual(taskIdentity(cmp),taskIdentity(cmp2));
const bossData={schemaVersion:1,profile:'B10',mode:'review',questions:[...RIVER_PROFILES.slice(0,8).map(([profile])=>({profile,gameplayData:riverDefault(profile),questionIndex:0})),{profile:'M2',gameplayData:{schemaVersion:1,profile:'M2',mode:'exit',initial:7,stops:[{off:2,on:0}],maxPassengers:10},questionIndex:0},{profile:'S02',gameplayData:{adventureVersion:2,schemaVersion:1,profile:'S02',mode:'jump_sub',activity:'stones',a:7,b:3,op1:'-',answerSlot:'result',operandMax:10},questionIndex:0}]};assert.equal(compilePhase3('boss','review_manifest',bossData).questions.length,10);
console.log('River: '+RIVER_PROFILES.length+' finite exact domains, '+riverCases+' normal/reduced renderer fixtures (historical modes + current lotus), undo/actual confirmation/observation gates/ten-frame prerequisite/boss10 passed.');
