import type Phaser from 'phaser';
/** Required art failure must not strand a paused game or render missing textures. */
export function retryMissingArt(scene:Phaser.Scene,keys:string[],data:object={},exit?:()=>void){
 if(keys.every(key=>scene.textures.exists(key)))return false;
 const cx=scene.scale.width/2,cy=scene.scale.height/2;
 scene.add.text(cx,cy-80,'Chưa tải đủ hình. Chạm để thử lại nhé.',{fontFamily:'Nunito',fontSize:'38px',color:'#5C3D2E',backgroundColor:'#FFF8EE',padding:{x:25,y:20}}).setOrigin(.5);
 scene.add.zone(cx,cy-80,1000,180).setInteractive({useHandCursor:true}).on('pointerup',()=>scene.scene.restart(data));
 if(exit){scene.add.text(cx,cy+150,'CHƠI TIẾP',{fontFamily:'Nunito',fontSize:'38px',color:'#FFF8EE',backgroundColor:'#5C3D2E',padding:{x:25,y:20}}).setOrigin(.5);scene.add.zone(cx,cy+150,650,170).setInteractive({useHandCursor:true}).on('pointerup',exit);}
 return true;
}
