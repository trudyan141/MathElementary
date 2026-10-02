import {validateComposite,type CompositeData} from '../../../../packages/shared-types/src/composite-shapes';
export {defaultComposite,validateComposite,compositePrompt} from '../../../../packages/shared-types/src/composite-shapes';
export const compositePayload=(data:CompositeData)=>validateComposite(data) as unknown as Record<string,unknown>;
