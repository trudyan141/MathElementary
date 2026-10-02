import {validateExtremeData,extremePrompt,type ExtremeData} from '../../../../packages/shared-types/src/select-extreme';
export const defaultExtreme=():ExtremeData=>({target:'max',presentation:'groups',options:[{optionId:'option_1',value:2},{optionId:'option_2',value:5},{optionId:'option_3',value:3}],objectAssetId:'carrot',tiePolicy:'unique',range:{min:1,max:10}});
export function extremePayload(values:ExtremeData):Record<string,unknown>{return validateExtremeData(values) as unknown as Record<string,unknown>;}
export function extractExtreme(payload:Record<string,unknown>):ExtremeData{return validateExtremeData(payload);}
export function extremeBuilderPrompt(values:ExtremeData){return extremePrompt(values);}

export const isExtremeTemplate=(id:string)=>id==='largest'||id==='smallest';
export const extremeForTemplate=(id:string):ExtremeData=>({...defaultExtreme(),target:id==='smallest'?'min':'max'});
