import type Phaser from 'phaser';
import {newPractice} from './practiceSession';

/** Automatically start the next generated play; return false when this cycle is ready for its chest. */
export function advanceCampaignPlay(scene:Phaser.Scene,levelId:string,screenId:string,playsDone:number,playsRequired:number){
 if(!Number.isInteger(playsDone)||!Number.isInteger(playsRequired)||playsRequired<1||playsDone<1||playsDone%playsRequired===0)return false;
 const target='Gameplay'+screenId+'Scene';
 if(!scene.scene.manager.keys[target])return false;
 try{const practice=newPractice(levelId);scene.scene.start(target,{practice,levelId,campaignReplay:true});return true;}catch{return false;}
}
