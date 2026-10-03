import Phaser from 'phaser';
import { LessonScene } from './LessonScene';
import { art, mathSign, numberDisplay } from '../ui/gameplayArt';
import { soundService } from '../services/audio';
import { pictureSumCards, validatePictureSums, type PictureSumCard, type PictureSumRow } from '../../../../packages/shared-types/src/picture-sums';

/** Count two picture groups and connect their sum to a number card. */
export class MatchPictureSumScene extends LessonScene {
  private rows: PictureSumRow[] = [];
  private cards: PictureSumCard[] = [];
  private activeRow = '';
  private answeredRow = '';
  private chosen?: string;
  private links = new Map<string, string>();
  private rowMarkers = new Map<string, Phaser.GameObjects.Image>();
  private cardMarkers = new Map<string, Phaser.GameObjects.Image>();
  private cardViews = new Map<string, Phaser.GameObjects.Container>();
  private linkViews = new Map<string, Phaser.GameObjects.GameObject[]>();
  private focusMarks: Phaser.GameObjects.Image[] = [];
  private focused = 0;

  constructor() { super('03S', 'mg_picture_sums', ['number_tile','wooden_sign','icon_star','math_rope_segment','math_rope_joint']); }
  init(data: Parameters<LessonScene['init']>[0] = {}) {
    super.init(data);
    this.rows = []; this.cards = []; this.activeRow = ''; this.answeredRow = ''; this.chosen = undefined;
    this.links.clear(); this.rowMarkers.clear(); this.cardMarkers.clear(); this.cardViews.clear(); this.linkViews.clear();
    this.focusMarks = []; this.focused = 0;
  }
  protected extraArt() { return [...new Set(validatePictureSums(this.level.gameplayData).rows.map(row => row.tokenAssetId))]; }

  protected renderQuestion() {
    const d = validatePictureSums(this.session.current.data);
    this.rows = d.rows;
    this.cards = pictureSumCards(d);
    this.activeRow = String(this.session.current.data.rowId || this.rows[0].rowId);
    this.chosen = undefined; this.answeredRow = '';
    this.rowMarkers.clear(); this.cardMarkers.clear(); this.cardViews.clear(); this.linkViews.clear(); this.focusMarks = [];
    const { width, height } = this.scale, cx = width / 2;
    const boardWidth = Math.min(width * .86, 1550), left = cx - boardWidth * .12, cardX = cx + boardWidth * .34;
    art(this,cx,height*.49,'wooden_sign',boardWidth/1.8);
    const top = height*.30, step = Math.min(height*.17,142), rowW = Math.min(width*.54,850), rowH = Math.min(112,step-6);
    this.rows.forEach((row,index) => {
      const y=top+index*step, rowView=this.add.container(left,y);
      rowView.add(art(this,0,0,'number_tile',rowH).setDisplaySize(rowW,rowH).setAlpha(row.rowId===this.activeRow?.38:.2));
      const halves=[row.a,row.b], halfW=rowW*.39;
      halves.forEach((count,half)=>{
        const centerX=(half===0?-1:1)*rowW*.25;
        const cols=Math.min(5,Math.max(1,count)), countRows=Math.ceil(count/5), gapX=Math.min(44,halfW/4), gapY=Math.min(42,rowH*.43);
        for(let i=0;i<count;i++){
          const r=Math.floor(i/5), n=Math.min(5,count-r*5), x=centerX+(i%5-(n-1)/2)*gapX, yOff=(r-(countRows-1)/2)*gapY;
          rowView.add(art(this,x,yOff,row.tokenAssetId,Math.min(42,rowH*.4)));
        }
      });
      rowView.add(mathSign(this,0,0,'+',Math.min(43,rowH*.48)));
      const marker=art(this,rowW/2-5,0,'math_rope_joint',40).setVisible(row.rowId===this.activeRow);rowView.add(marker);this.rowMarkers.set(row.rowId,marker);
      rowView.setSize(rowW,rowH).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.selectRow(row.rowId));
    });
    let shuffled=[...this.cards],seed=d.layoutSeed>>>0;
    for(let i=shuffled.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    shuffled.forEach((card,index)=>{
      const y=top+index*step,view=this.add.container(cardX,y);view.add(art(this,0,0,'number_tile',rowH*1.5).setDisplaySize(rowH*1.5,rowH));view.add(numberDisplay(this,0,0,card.value,rowH*.55));
      const marker=art(this,-rowH*.72,0,'math_rope_joint',38).setVisible(false);view.add(marker);this.cardMarkers.set(card.cardId,marker);
      const focus=art(this,0,-rowH*.7,'icon_star',30).setVisible(false);view.add(focus);this.focusMarks.push(focus);
      view.setSize(rowH*1.6,rowH).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.pickCard(card.cardId));this.cardViews.set(card.cardId,view);this.options.push(view);
      if(d.reusePolicy==='unique_slot'&&[...this.links.values()].includes(card.cardId))view.setAlpha(.45).disableInteractive();
    });
    this.rows.forEach((row,index)=>{const id=this.links.get(row.rowId),card=id&&this.cardViews.get(id);if(card)this.drawLink(row.rowId,id!,left+rowW/2-4,top+index*step,cardX-rowH*.72,card.y,false);});
    this.focused=0;this.focusMarks[0]?.setVisible(true);
  }

  private selectRow(id:string){
    if(this.settled||this.session.current.data.rowId!==id)return;
    this.activeRow=id;this.rowMarkers.forEach((dot,key)=>dot.setVisible(key===id));this.cardMarkers.forEach(dot=>dot.setVisible(false));
  }
  private pickCard(id:string){
    if(this.settled||!this.session.current.options.includes(id))return;
    const rowId=String(this.session.current.data.rowId||this.rows[0].rowId);
    if(this.activeRow!==rowId)this.selectRow(rowId);
    const d=validatePictureSums(this.session.current.data);if(d.reusePolicy==='unique_slot'&&[...this.links.values()].includes(id))return;
    soundService.unlock();soundService.playPop();this.chosen=id;this.answeredRow=rowId;this.links.set(rowId,id);
    this.cardMarkers.get(id)?.setVisible(true);
    const rowIndex=this.rows.findIndex(row=>row.rowId===rowId),boardWidth=Math.min(this.scale.width*.86,1550),rowW=Math.min(this.scale.width*.54,850),rowH=Math.min(112,Math.min(this.scale.height*.17,142)-6),top=this.scale.height*.30,cx=this.scale.width/2,left=cx-boardWidth*.12,cardX=cx+boardWidth*.34;
    this.drawLink(rowId,id,left+rowW/2-4,top+rowIndex*Math.min(this.scale.height*.17,142),cardX-rowH*.72,this.cardViews.get(id)!.y,true);
    this.answer(id);
  }
  private drawLink(rowId:string,cardId:string,x1:number,y1:number,x2:number,y2:number,animate:boolean){
    this.linkViews.get(rowId)?.forEach(object=>object.destroy());
    const dx=x2-x1,curve=new Phaser.Curves.CubicBezier(new Phaser.Math.Vector2(x1,y1),new Phaser.Math.Vector2(x1+dx*.35,y1+48),new Phaser.Math.Vector2(x2-dx*.35,y2-48),new Phaser.Math.Vector2(x2,y2));
    const rope=this.add.graphics().setDepth(4),draw=(t:number)=>{rope.clear();rope.lineStyle(26,0x2b211c,.96);rope.beginPath();for(let i=0,n=Math.max(2,Math.ceil(36*t));i<=n;i++){const p=curve.getPoint(t*i/n);if(i===0)rope.moveTo(p.x,p.y);else rope.lineTo(p.x,p.y);}rope.strokePath();};draw(animate&&!this.reduced?0:1);
    const a=art(this,x1,y1,'math_rope_joint',38).setDepth(5),b=art(this,x2,y2,'math_rope_joint',38).setDepth(5);
    if(animate&&!this.reduced)this.tweens.add({targets:{progress:0},progress:1,duration:280,ease:'Cubic.easeOut',onUpdate:(_t,target:{progress:number})=>draw(target.progress)});
    rope.setData('cardId',cardId);a.setData('rowId',rowId);b.setData('cardId',cardId);this.linkViews.set(rowId,[rope,a,b]);
  }
  protected renderNextQuestion(){
    this.activeRow=String(this.session.current.data.rowId||this.rows[0].rowId);this.chosen=undefined;this.refreshQuestionPrompt();this.resetActorPoses();
    this.rowMarkers.forEach((dot,id)=>dot.setVisible(id===this.activeRow));this.cardMarkers.forEach(dot=>dot.setVisible(false));this.focusMarks.forEach(mark=>mark.setVisible(false));
    const d=validatePictureSums(this.session.current.data);this.cards=pictureSumCards(d);this.focused=0;this.focusMarks[0]?.setVisible(true);this.options=[];
    this.cards.forEach(card=>{const view=this.cardViews.get(card.cardId);if(!view)return;const used=d.reusePolicy==='unique_slot'&&[...this.links.values()].includes(card.cardId);if(used)view.disableInteractive().setAlpha(.45);else{view.setAlpha(1).setInteractive({useHandCursor:true});this.options.push(view);}});
  }
  protected interactionKey(e:KeyboardEvent){if(e.repeat||this.settled)return true;if(['ArrowRight','ArrowDown','Tab','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();this.focused=(this.focused+(['ArrowLeft','ArrowUp'].includes(e.key)?this.cards.length-1:1))%this.cards.length;this.focusMarks.forEach((m,i)=>m.setVisible(i===this.focused));return true;}if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.cards[this.focused])this.pickCard(this.cards[this.focused].cardId);return true;}return false;}
  protected afterAnswer(correct:boolean){if(!correct&&this.chosen){this.links.delete(this.answeredRow);this.linkViews.get(this.answeredRow)?.forEach(object=>object.destroy());this.linkViews.delete(this.answeredRow);this.cardMarkers.get(this.chosen)?.setVisible(false);}if(correct){const sparkle=art(this,this.scale.width/2,this.scale.height*.24,'chibi_star_sparkle',78);if(!this.reduced)this.feedback!.tween({targets:sparkle,y:sparkle.y-24,alpha:0,duration:420,onComplete:()=>sparkle.destroy()});else sparkle.destroy();}}
  protected hintPoint(){return{x:this.scale.width*.62,y:this.scale.height*.5};}
}
