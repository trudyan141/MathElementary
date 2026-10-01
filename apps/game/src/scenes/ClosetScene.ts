import Phaser from 'phaser';
import { CLOSET_ITEMS } from '../../../../packages/shared-types/src/closet';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS,art,framedArt,loadShared,numberDisplay,gameButton } from '../ui/gameplayArt';
const KEYS=['closet_attic','closet_pedestal','wooden_sign','close_button','avatar_card_default','avatar_card_selected','cta_play_plate','icon_star','icon_acorn','number_glyphs','wooden_lock_small','chibi_star_sparkle',...CLOSET_ITEMS.map(item=>item.assetId)];
const ANGLES=['front','right','back','left'];
export class ClosetScene extends Phaser.Scene {
 private heroId='';private reduced=false;private angle=0;private selected=0;private preview=false;private error=false;private turning?:{id:number;x:number};
 constructor(){super('ClosetScene');}
 init(){this.heroId=gameApi.getChosenAvatarId();this.error=!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number]);this.reduced=prefersReducedMotion();this.angle=0;this.selected=0;this.preview=false;this.turning=undefined;}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:[this.heroId+'_closet_turn'])]);}
 create(){if(this.error){gameButton(this,this.scale.width/2,500,'Chọn nhân vật',()=>this.scene.start('CharacterSelectScene'),true);return;}if([...KEYS,this.heroId+'_closet_turn'].some(key=>!this.textures.exists(key))){gameButton(this,this.scale.width/2,500,'Thử tải lại',()=>this.scene.restart(),true);return;}
  this.draw();this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown',this.key,this);this.input.on('pointerup',this.release,this);this.input.on('gameout',this.cancel,this);
  this.events.once('shutdown',()=>{this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown',this.key,this);this.input.off('pointerup',this.release,this);this.input.off('gameout',this.cancel,this);soundService.stopVoice();});
 }
 private draw(){const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'closet_attic');bg.setScale(Math.max(width/bg.width,height/bg.height));
  art(this,cx,110,'wooden_sign',130).setDisplaySize(720,130);this.add.text(cx,110,'TỦ ĐỒ CỦA CON',{fontFamily:'Nunito',fontSize:'38px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);
  const profile=gameApi.getProfile();art(this,cx-245,230,'icon_star',45);numberDisplay(this,cx-155,230,profile.totalStars,45);art(this,cx+60,230,'icon_acorn',45);numberDisplay(this,cx+170,230,profile.totalAcorns,45);
  const actor=this.add.container(cx-510,785);actor.add(art(this,0,45,'closet_pedestal',160).setDisplaySize(530,160));
  const equipped=[...(profile.equippedItems||[])];if(this.preview){const item=CLOSET_ITEMS[this.selected];for(let i=equipped.length-1;i>=0;i--)if(CLOSET_ITEMS.find(old=>old.id===equipped[i])?.slot===item.slot)equipped.splice(i,1);equipped.push(item.id);}
  const wearable=(id:string,behind:boolean)=>{const item=CLOSET_ITEMS.find(item=>item.id===id);if(!item)return;const back=item.slot==='back',onBack=this.angle===2;if(back&&(behind===!onBack)){actor.add(framedArt(this,0,-145,item.assetId,ANGLES[this.angle],item.assetId==='angel_wings'?235:155));}else if(!back&&!behind){const hat=item.assetId==='hat_straw';actor.add(framedArt(this,0,hat?-427:-350,item.assetId,ANGLES[this.angle],hat?170:230));}};
  equipped.forEach(id=>wearable(id,true));actor.add(framedArt(this,0,0,this.heroId+'_closet_turn',ANGLES[this.angle],450).setOrigin(.5,1));equipped.forEach(id=>wearable(id,false));
  actor.setSize(560,650).setInteractive({useHandCursor:true}).on('pointerdown',(p:Phaser.Input.Pointer)=>{if(!this.turning)this.turning={id:p.id,x:p.x};});
  gameButton(this,cx-655,940,'Xoay trái',()=>this.turn(-1),this.reduced,220);gameButton(this,cx-355,940,'Xoay phải',()=>this.turn(1),this.reduced,220);
  CLOSET_ITEMS.forEach((item,index)=>{const x=cx+150+(index%2)*370,y=440+Math.floor(index/2)*290,owned=profile.inventory.includes(item.id),selected=this.selected===index,card=this.add.container(x,y);
   card.add(art(this,0,0,selected?'avatar_card_selected':'avatar_card_default',260).setDisplaySize(300,260));card.add(framedArt(this,0,-25,item.assetId,'front',135));card.add(art(this,-75,85,item.currency==='acorns'?'icon_acorn':'icon_star',35));card.add(numberDisplay(this,10,85,item.price,35));if(!owned)card.add(art(this,105,80,'wooden_lock_small',40));
   card.setSize(310,270).setInteractive({useHandCursor:true});let down:number|undefined;card.on('pointerdown',(p:Phaser.Input.Pointer)=>down=p.id).on('pointerup',(p:Phaser.Input.Pointer)=>{if(down===p.id){this.selected=index;this.preview=true;soundService.playPop();this.redraw();}down=undefined;});
  });
  const item=CLOSET_ITEMS[this.selected],owned=profile.inventory.includes(item.id),affordable=profile[item.currency==='acorns'?'totalAcorns':'totalStars']>=item.price;
  const apply=gameButton(this,cx+120,970,owned?'Mặc vào':'Mở khóa',()=>this.confirm(),this.reduced,250);if(!owned&&!affordable)apply.setAlpha(.55).disableInteractive();gameButton(this,cx+505,970,'Hoàn tác',()=>{this.preview=false;this.redraw();},this.reduced,240);
  this.add.text(cx+320,875,item.name,{fontFamily:'Nunito',fontSize:'30px',color:'#5C3D2E'}).setOrigin(.5);
  const close=this.add.container(110,110);close.add(art(this,0,0,'close_button',76));close.setSize(100,110).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
 }
 private confirm(){const item=CLOSET_ITEMS[this.selected];if(!gameApi.purchaseItem(item.id)){soundService.speakPrompt('Mình khám phá thêm để có quà nhé.');return;}if(!gameApi.equipItem(item.id))return;this.preview=false;soundService.playCorrectChime();this.redraw();if(!this.reduced){const fx=art(this,this.scale.width/2-510,470,'chibi_star_sparkle',90);this.tweens.add({targets:fx,y:340,alpha:0,duration:500,onComplete:()=>fx.destroy()});}}
 private turn(delta:number){this.angle=(this.angle+delta+4)%4;soundService.playPop();this.redraw();}
 private release(p:Phaser.Input.Pointer){if(!this.turning||this.turning.id!==p.id)return;const delta=p.x-this.turning.x;this.turning=undefined;if(Math.abs(delta)>60)this.turn(delta>0?1:-1);}
 private cancel(){this.turning=undefined;}
 private key(event:KeyboardEvent){if(event.key==='Escape')this.back();else if(event.key==='ArrowRight')this.turn(1);else if(event.key==='ArrowLeft')this.turn(-1);else if(event.key==='Enter')this.confirm();else if(Number(event.key)>=1&&Number(event.key)<=4){this.selected=Number(event.key)-1;this.preview=true;this.redraw();}}
 private redraw(){this.turning=undefined;this.tweens.killAll();this.children.removeAll(true);this.draw();}
 private back(){this.scene.start('WorldMapScene',{view:'region-level-path'});}
}
