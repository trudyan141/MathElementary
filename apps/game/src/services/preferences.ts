export function prefersReducedMotion(){
 const system=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{return system||JSON.parse(localStorage.getItem('math_kids_audio_settings')||'{}').reducedMotion===true;}catch{return system;}
}
