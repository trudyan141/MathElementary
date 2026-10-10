import {PATH_TRAIL_STYLE} from '../ui/pathTrailStyle';
import {drawRiverMapTrail} from '../ui/riverMapTrail';
import Phaser from 'phaser';
import { MAP_PREVIEW_ASSETS, MAP_GROUND_BANDS, isMapAuthoringRegion, authoredMapPoints, mapPathScrollLimit, type RegionMapConfig, type MapPlacement } from '../../../../packages/shared-types/src/region-map';
import {mapPreviewStates,type MapPreviewProgress} from '../../../../packages/shared-types/src/region-map-preview';
import { createPathNode, footAnchoredMapActor } from '../ui/pathNode';

export interface MapPreviewInput {config:RegionMapConfig;placements:MapPlacement[];heroId:string;repeatMode:'native'|'mirror';progress:MapPreviewProgress;layoutGuide?:boolean}
/** Authoring only: no game API, child profile writes, gameplay launch or rewards. */
export class RegionMapPreviewScene extends Phaser.Scene {
  private trail?:Phaser.GameObjects.Graphics;
  private usesAuthoredPath(){return isMapAuthoringRegion(this.authoring.config.regionId);}
  private trailPoints:{x:number;y:number}[]=[];
  private panels:Phaser.GameObjects.Image[]=[];
  private nodes:Phaser.GameObjects.Container[]=[];
  private actors?:Phaser.GameObjects.Container;
  private panelWidth=0;
  private scroll=0;
  private maxScroll=0;
  private dragStart?:{x:number;scroll:number};
  private failed=false;
  constructor(private authoring:MapPreviewInput,private report:(type:string,message?:string)=>void){super('RegionMapPreviewScene');}
  preload(){
    this.load.on('loaderror',()=>{this.failed=true;this.report('MAP_PREVIEW_ERROR','Không tải được asset bản đồ.');});
    this.load.image('river_map_tile',MAP_PREVIEW_ASSETS[this.authoring.config.backgroundAssetId].path);
    const assets:Record<string,string>={
      path_step_node:'props/ui/path-step-node.png',wooden_sign:'props/ui/wooden-sign.png',wooden_lock_small:'props/ui/wooden-lock-small.png',
      boss_flag_marker:'props/ui/boss-flag-marker.png',icon_star:'props/ui/icon-star.png',chibi_soft_glow:'fx/chibi-soft-glow.png',
      nene_idle:'characters/nene/nene-idle.png',chibi_bo_superman:'characters/heroes/bo/bo-idle.png',chibi_miu_cat:'characters/heroes/miu/miu-idle.png',chibi_dino:'characters/heroes/dino/dino-idle.png',
    };
    for(const [key,path] of Object.entries(assets))if(!key.startsWith('chibi_')||key==='chibi_soft_glow'||key===this.authoring.heroId)this.load.image(key,'assets/shared/'+path);
  }
  create(){
    if(this.failed)return;
    const {width,height}=this.scale;
    const source=this.textures.get('river_map_tile').getSourceImage();
    this.panelWidth=source.width*height/source.height;
    // Three panels are enough even when the path contains hundreds of authored placements.
    for(let i=0;i<3;i++)this.panels.push(this.add.image(0,height/2,'river_map_tile').setOrigin(0,.5).setScale(height/source.height));
    const states=mapPreviewStates(this.authoring.placements,this.authoring.progress);
    const byId=new Map(states.map(s=>[s.placementId,s]));
    const points=authoredMapPoints(this.authoring.config,states,height);
    this.trailPoints=points;this.trail=this.add.graphics();
    // Recycled background panels are rendering capacity, not extra playable distance.
    this.maxScroll=mapPathScrollLimit(points,width,this.authoring.config.layout.tailBuffer);
    let unsafe=false;
    const regionId=this.authoring.config.regionId;
    const ground=isMapAuthoringRegion(regionId)?MAP_GROUND_BANDS[regionId]:undefined;
    for(const point of points){
      const node=createPathNode(this,{...point,isBoss:Boolean(point.isBoss)});
      const state=byId.get(point.placementId)!;
      node.glow.setVisible(state.current);node.badge.setVisible(state.completed);node.lock.setVisible(state.locked);
      if(ground&&(point.y-58<height*ground.top||point.y+80+node.plate.displayHeight/2>height*ground.bottom))unsafe=true;
      node.hit.setInteractive({useHandCursor:true});node.hit.on('pointerup',(pointer:Phaser.Input.Pointer)=>{
        if(Math.abs(pointer.x-pointer.downX)>12)return;
        this.actors?.setData('worldX',point.x).setPosition(point.x-this.scroll,point.y+14);
        this.report('MAP_PREVIEW_FOCUS',`${point.nameVi} · ${point.contentVersionId}`);
      });
      this.nodes.push(node.container);
    }
    const current=points.find(p=>byId.get(p.placementId)?.current);
    if(current){
      this.actors=this.add.container(current.x,current.y+14);
      const hero=footAnchoredMapActor(this,this.authoring.heroId,130).setX(-16);
      const nene=footAnchoredMapActor(this,'nene_idle',58).setX(31);this.actors.add([hero,nene]);
    }
    this.input.on('pointerdown',(p:Phaser.Input.Pointer)=>{this.dragStart={x:p.x,scroll:this.scroll};});
    this.input.on('pointermove',(p:Phaser.Input.Pointer)=>{if(p.isDown&&this.dragStart)this.panTo(this.dragStart.scroll+this.dragStart.x-p.x);});
    this.input.on('pointerup',()=>{this.dragStart=undefined;});
    this.input.on('gameout',()=>{this.dragStart=undefined;});
    this.input.on('wheel',(_p:unknown,_targets:unknown,dx:number,dy:number)=>this.panTo(this.scroll+(dx||dy)));
    this.scale.on('resize',this.resizeViewport,this);
    this.events.once('shutdown',()=>{this.scale.off('resize',this.resizeViewport,this);this.panels=[];this.nodes=[];this.trail=undefined;this.trailPoints=[];this.dragStart=undefined;});
    this.panTo(current?Math.max(0,current.x-width/2):0);
    this.reportViewport();
    const message=unsafe?'Một số node/bảng tên vượt mặt đất hợp lệ; chỉnh cao độ/tên trạm trước xuất bản.':points.length?'Kéo ngang để xem đường nối và bảng tên. Chạm trạm chỉ đặt nhân vật tại đó, không chơi hoặc ghi thưởng.':'Chưa có trạm Admin đã xuất bản. Preview chỉ hiện nền và không kéo vượt tuyến rỗng.';
    this.report('MAP_PREVIEW_RUNNING',(this.authoring.layoutGuide?'Minh họa bố cục, không phải game Admin. ':'')+message);
  }
  private reportViewport(){this.report('MAP_PREVIEW_VIEWPORT',`${this.scale.width} × ${this.scale.height}`);}
  private resizeViewport(){
    // The shared client helper retains height1080. Native panels and node sizes stay unchanged.
    this.dragStart=undefined;
    this.cameras.main.setSize(this.scale.width,this.scale.height);
    this.maxScroll=mapPathScrollLimit(this.trailPoints,this.scale.width,this.authoring.config.layout.tailBuffer);
    this.panTo(this.scroll);
    this.reportViewport();
  }
  nextSeam(){
    const boundary=(Math.floor((this.scroll+this.scale.width/2)/this.panelWidth)+1)*this.panelWidth;
    const target=boundary-this.scale.width/2;
    this.panTo(target>this.maxScroll?Math.max(0,this.panelWidth-this.scale.width/2):target);
    this.report('MAP_PREVIEW_FOCUS','Đang xem mép nối nền trong giới hạn tuyến.');
  }
  panTo(value:number){
    this.scroll=Phaser.Math.Clamp(value,0,this.maxScroll);
    if(this.trail){
      if(this.usesAuthoredPath())drawRiverMapTrail(this.trail,this.trailPoints,this.scroll,this.scale.width);
      else {this.trail.clear();this.trail.lineStyle(PATH_TRAIL_STYLE.width,PATH_TRAIL_STYLE.color,PATH_TRAIL_STYLE.alpha);for(let i=1;i<this.trailPoints.length;i++){const a=this.trailPoints[i-1],b=this.trailPoints[i];this.trail.strokeLineShape(new Phaser.Geom.Line(a.x-this.scroll,a.y,b.x-this.scroll,b.y));}}
    }
    const first=Math.floor(this.scroll/this.panelWidth);
    this.panels.forEach((panel,i)=>{const index=first+i;panel.setX(index*this.panelWidth-this.scroll).setFlipX(!this.usesAuthoredPath()&&index%2===1);});
    this.nodes.forEach(node=>{const x=node.getData('worldX')??node.x;node.setData('worldX',x).setX(x-this.scroll).setVisible(x-this.scroll>-220&&x-this.scroll<this.scale.width+220);});
    if(this.actors){const x=this.actors.getData('worldX')??this.actors.x;this.actors.setData('worldX',x).setX(x-this.scroll).setVisible(x-this.scroll>-220&&x-this.scroll<this.scale.width+220);}
  }
}
