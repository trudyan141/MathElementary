import {validateLife,type LifeData} from '../../../../packages/shared-types/src/count-life-shapes';
export {defaultLife,validateLife,lifePrompt} from '../../../../packages/shared-types/src/count-life-shapes';
export const lifePayload=(data:LifeData)=>validateLife(data) as unknown as Record<string,unknown>;
