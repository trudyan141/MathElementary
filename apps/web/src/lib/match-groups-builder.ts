import {defaultMatchGroups,matchGroupsPrompt,validateMatchGroups,type MatchGroupsData} from '../../../../packages/shared-types/src/match-groups';
export const defaultMatch=defaultMatchGroups;
export const validateMatch=validateMatchGroups;
export const matchPayload=(data:MatchGroupsData)=>validateMatchGroups(data) as unknown as Record<string,unknown>;
export const matchBuilderPrompt=(data:MatchGroupsData)=>matchGroupsPrompt(data);
