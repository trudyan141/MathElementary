import Phaser from 'phaser';
import { CLOSET_ITEMS } from '../../../../packages/shared-types/src/closet';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS,art,framedArt,loadShared,numberDisplay,gameButton } from '../ui/gameplayArt';
import { CLOSET_ANGLES, cosmeticPlacement, previewEquipment, closetAssetKeys, closetHeroTexture } from '../models/closetFit';
const KEYS=['closet_attic','closet_pedestal','wooden_sign','close_button','closet_item_tray','settings_toggle_track','settings_toggle_knob','cta_play_plate','icon_star','icon_acorn','number_glyphs','wooden_lock_small','chibi_star_sparkle',...CLOSET_ITEMS.map(item=>item.assetId)];
const ANGLES=CLOSET_ANGLES;
export class ClosetScene extends Phaser.Scene {
 private actor?:Phaser.GameObjects.Container;private sparkle?:Phaser.GameObjects.Image;
 private heroId='';private reduced=false;private angle=0;private selected=0;private preview=false;private error=false;private turning?:{id:number;x:number};
 constructor(){super('ClosetScene');}
 init(){this.actor=undefined;this.sparkle=undefined;this.heroId=gameApi.getChosenAvatarId();this.error=!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number]);this.reduced=prefersReducedMotion();this.angle=0;this.selected=0;this.preview=false;this.turning=undefined;}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:closetAssetKeys(this.heroId))]);}
 create(){if(this.error){gameButton(this,this.scale.width/2,500,'Chọn nhân vật',()=>this.scene.start('CharacterSelectScene'),true);return;}if([...KEYS,...closetAssetKeys(this.heroId)].some(key=>!this.textures.exists(key))){gameButton(this,this.scale.width/2,500,'Thử tải lại',()=>this.scene.restart(),true);return;}
  if(ANGLES.some(angle=>CLOSET_ITEMS.some(item=>!cosmeticPlacement(this.heroId,angle,item.id,450)||!cosmeticPlacement(this.heroId,angle,item.id,450,closetHeroTexture(this.heroId,['hat_straw_01']))))){this.add.text(this.scale.width/2,400,'Phụ kiện của bạn này đang được chuẩn bị.',{fontFamily:'Nunito',fontSize:'32px',color:'#5C3D2E'}).setOrigin(.5);gameButton(this,this.scale.width/2,520,'Quay lại',()=>this.back(),true);return;}
  this.draw();this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown',this.key,this);this.input.on('pointerup',this.release,this);this.input.on('gameout',this.cancel,this);
  this.events.once('shutdown',()=>{this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown',this.key,this);this.input.off('pointerup',this.release,this);this.input.off('gameout',this.cancel,this);soundService.stopVoice();});
 }
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'closet_attic');bg.setScale(Math.max(width/bg.width,height/bg.height));
  art(this,cx,110,'wooden_sign',130).setDisplaySize(720,130);this.add.text(cx,110,'TỦ ĐỒ CỦA CON',{fontFamily:'Nunito',fontSize:'38px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);
  const profile=gameApi.getProfile();art(this,cx-245,230,'icon_star',45);numberDisplay(this,cx-155,230,profile.totalStars,45);art(this,cx+60,230,'icon_acorn',45);numberDisplay(this,cx+170,230,profile.totalAcorns,45);
  this.drawActor(cx);
  gameButton(this,cx-655,940,'Xoay trái',()=>this.turn(-1),this.reduced,220);gameButton(this,cx-355,940,'Xoay phải',()=>this.turn(1),this.reduced,220);
  CLOSET_ITEMS.forEach((item,index)=>{const x=cx+150+(index%2)*370,y=440+Math.floor(index/2)*290,owned=profile.inventory.includes(item.id),selected=this.selected===index,card=this.add.container(x,y);
   const worn=profile.equippedItems?.includes(item.id)||false;
   card.add(framedArt(this,0,0,'closet_item_tray',selected?'selected':'normal',230));
   const icon=framedArt(this,0,-15,item.assetId,'front',125);
   icon.setScale(Math.min(125/icon.height,210/icon.width));card.add(icon);
   if(!owned){card.add(art(this,-70,76,item.currency==='acorns'?'icon_acorn':'icon_star',30));card.add(numberDisplay(this,0,76,item.price,30));card.add(art(this,100,76,'wooden_lock_small',32));}
   else{
    const toggle=this.add.container(110,72);
    toggle.add(framedArt(this,0,0,'settings_toggle_track',worn?'on':'off',36).setDisplaySize(82,36));
    toggle.add(art(this,worn?20:-20,0,'settings_toggle_knob',30));
    toggle.setSize(92,88).setInteractive({useHandCursor:true});let toggleDown:number|undefined;
    toggle.on('pointerdown',(p:Phaser.Input.Pointer)=>{toggleDown=p.id;if(!this.reduced)toggle.setScale(1.06,.94);});
    toggle.on('pointerout',()=>{toggleDown=undefined;toggle.setScale(1);});
    toggle.on('pointerup',(p:Phaser.Input.Pointer)=>{if(toggleDown===p.id)this.toggleItem(index);toggleDown=undefined;});
    card.add(toggle);
   }
   card.add(this.add.text(owned?-30:0,owned?76:140,owned?(worn?'Đang mặc':'Đã có'):'Chạm để thử',{fontFamily:'Nunito',fontSize:'23px',color:'#5C3D2E'}).setOrigin(.5));
   card.setSize(350,250).setInteractive({useHandCursor:true});let down:number|undefined;card.on('pointerdown',(p:Phaser.Input.Pointer)=>{down=p.id;if(!this.reduced)card.setScale(1.025,.975);}).on('pointerout',()=>{down=undefined;card.setScale(1);}).on('pointerup',(p:Phaser.Input.Pointer)=>{card.setScale(1);if(down===p.id)this.selectItem(index);down=undefined;});
  });
  const item=CLOSET_ITEMS[this.selected],owned=profile.inventory.includes(item.id),affordable=profile[item.currency==='acorns'?'totalAcorns':'totalStars']>=item.price;
  const worn=profile.equippedItems?.includes(item.id)||false;
  const apply=gameButton(this,cx+120,970,owned?(worn?'Tháo ra':'Mặc vào'):'Mở khóa',()=>this.confirm(),this.reduced,250);if(!owned&&!affordable)apply.setAlpha(.55).disableInteractive();gameButton(this,cx+505,970,'Hoàn tác',()=>{this.preview=false;this.redraw();},this.reduced,240);
  this.add.text(cx-510,255,item.name+(this.preview?' · Đang thử':(worn?' · Đang mặc':'')),{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'32px',fontStyle:'bold',color:'#5C3D2E',stroke:'#FFF8EE',strokeThickness:4}).setOrigin(.5);
  const safeX=Math.round(Math.max(90,Math.min(220,(width-1920)*.15+90)));
  const close=this.add.container(safeX,110);close.add(art(this,0,0,'close_button',76));close.setSize(100,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
 }
 private drawActor(cx:number){const profile=gameApi.getProfile();
  const actor=this.actor||(this.actor=this.add.container(cx-510,785).setSize(560,650).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>{if(!this.turning)this.turning={id:p.id,x:p.x};}));actor.removeAll(true);actor.add(art(this,0,45,'closet_pedestal',160).setDisplaySize(530,160));
  const equipped=previewEquipment(profile.equippedItems||[],CLOSET_ITEMS[this.selected].id,this.preview);
  const heroTexture=closetHeroTexture(this.heroId,equipped);
  const wearable=(id:string,behind:boolean)=>{
   const fit=cosmeticPlacement(this.heroId,ANGLES[this.angle],id,450,heroTexture);
   if(!fit||(fit.layer==='behind')!==behind)return;
   actor.add(framedArt(this,fit.x,fit.y,fit.assetId,fit.frame,fit.height).setOrigin(fit.origin.x,fit.origin.y));
  };
  equipped.forEach(id=>wearable(id,true));actor.add(framedArt(this,0,0,heroTexture,ANGLES[this.angle],450).setOrigin(.5,1));equipped.forEach(id=>wearable(id,false));
 }
 private selectItem(index:number){this.selected=index;this.preview=!gameApi.getProfile().equippedItems?.includes(CLOSET_ITEMS[index].id);soundService.playPop();this.redraw();}
 private toggleItem(index:number){const item=CLOSET_ITEMS[index];if(!gameApi.getProfile().inventory.includes(item.id))return;this.selected=index;this.confirm();}
 private confirm(){const item=CLOSET_ITEMS[this.selected];const worn=gameApi.getProfile().equippedItems?.includes(item.id);if(worn){if(!gameApi.unequipItem(item.id))return;this.preview=false;soundService.playPop();this.redraw();return;}if(!gameApi.purchaseItem(item.id)){soundService.speakPrompt('Mình khám phá thêm để có quà nhé.');return;}if(!gameApi.equipItem(item.id))return;this.preview=false;soundService.playCorrectChime();this.redraw();if(!this.reduced){const fx=this.sparkle=art(this,this.scale.width/2-510,470,'chibi_star_sparkle',90);this.tweens.add({targets:fx,y:340,alpha:0,duration:500,onComplete:()=>fx.destroy()});}}
 private turn(delta:number){this.angle=(this.angle+delta+4)%4;soundService.playPop();this.turning=undefined;this.tweens.killAll();this.sparkle?.destroy();this.sparkle=undefined;this.drawActor(this.scale.width/2);}
 private release(p:Phaser.Input.Pointer){if(!this.turning||this.turning.id!==p.id)return;const delta=p.x-this.turning.x;this.turning=undefined;if(Math.abs(delta)>60)this.turn(delta>0?1:-1);}
 private cancel(){this.turning=undefined;}
 private key(event:KeyboardEvent){if(event.repeat)return;if(event.key==='Escape')this.back();else if(event.key==='ArrowRight')this.turn(1);else if(event.key==='ArrowLeft')this.turn(-1);else if(event.key==='Enter')this.confirm();else if(Number(event.key)>=1&&Number(event.key)<=4)this.selectItem(Number(event.key)-1);}
 private redraw(){this.turning=undefined;this.tweens.killAll();this.children.removeAll(true);this.actor=undefined;this.sparkle=undefined;this.draw();}
 private back(){this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
