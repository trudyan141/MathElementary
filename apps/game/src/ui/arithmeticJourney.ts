/** Quantities for the illustrated two-operation game, independent of rendering. */
export function arithmeticJourneyState(d:Record<string,any>,moves:ReadonlySet<number>){
 const first=[...moves].filter(id=>id<100).length,second=[...moves].filter(id=>id>=100).length;
 const phase=first<d.b?0:1,amount=phase===0?d.b:d.c,completed=phase===0?first:second,op=phase===0?d.op1:d.op2;
 const current=d.a+(d.op1==='+'?first:-first)+(d.op2==='+'?second:-second);
 const gifted=(d.op1==='-'?first:0)+(d.op2==='-'?second:0);
 return {first,second,phase,amount,completed,op,current,gifted,supply:op==='+'?Math.max(0,amount-completed):0,done:first===d.b&&second===d.c};
}
export const JOURNEY_LAYOUT={supplyX:-480,mainX:0,giftX:480,y:620,maxPropWidth:400} as const;
