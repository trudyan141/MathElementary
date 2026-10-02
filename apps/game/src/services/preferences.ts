import { isPreviewWindow } from './pinnedRuntime';
export function prefersReducedMotion(){
 const system=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(isPreviewWindow())return system;
 try{return system||JSON.parse(localStorage.getItem('math_kids_audio_settings')||'{}').reducedMotion===true;}catch{return system;}
}

export type GamePreference='autoHints'|'showLevelRequirements';
const preferenceListeners=new Set<(key:GamePreference)=>void>();
export function gamePreference(key:GamePreference){
 if(isPreviewWindow())return key==='showLevelRequirements';
 try{const value=JSON.parse(localStorage.getItem('math_kids_game_preferences')||'{}')[key];return typeof value==='boolean'?value:key==='showLevelRequirements';}catch{return key==='showLevelRequirements';}
}
export function setGamePreference(key:GamePreference,value:boolean){
 let data:Record<string,boolean>={};try{data=JSON.parse(localStorage.getItem('math_kids_game_preferences')||'{}');}catch{}
 !isPreviewWindow() && localStorage.setItem('math_kids_game_preferences',JSON.stringify({...data,[key]:value}));preferenceListeners.forEach(listener=>listener(key));
}
export function observeGamePreferences(listener:(key:GamePreference)=>void){preferenceListeners.add(listener);return ()=>{preferenceListeners.delete(listener);};}
