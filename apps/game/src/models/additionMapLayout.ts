/** Physical display pixels determine readable type; wide mobile routes preserve full names. */
export function additionMapLayout(displayRatio:number){
 const ratio=Math.max(.15,displayRatio),compact=ratio<.45,fontSize=Math.max(24,Math.ceil(14/ratio));
 const discSize=compact?Math.ceil(84/ratio):115,labelWidth=compact?Math.max(360,fontSize*5):240;
 return {ratio,compact,fontSize,discSize,labelWidth,labelContentWidth:labelWidth-50,
  labelX:compact?discSize/2+labelWidth/2+32:0,labelY:compact?0:125,
  spacing:compact?discSize+labelWidth+80:260,firstX:compact?Math.max(260,discSize/2+70):260,
  tail:compact?discSize/2+labelWidth+80:280,iconHeight:compact?Math.ceil(36/ratio):54,
  glyphHeight:compact?Math.ceil(14/ratio):30};
}
