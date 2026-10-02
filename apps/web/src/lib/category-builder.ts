import {validateCategories,type CategoryData} from '../../../../packages/shared-types/src/count-category';
export {defaultCategories,validateCategories,categoryPrompt} from '../../../../packages/shared-types/src/count-category';
export const categoryPayload=(data:CategoryData)=>validateCategories(data) as unknown as Record<string,unknown>;
