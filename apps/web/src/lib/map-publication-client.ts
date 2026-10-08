import type {AuthoredMapRegionId,RegionMapConfig,RegionMapRevision} from '../../../../packages/shared-types/src/region-map';
type Request=(input:{url:string;init:RequestInit})=>Promise<Response>;
/** One explicit Admin action; each endpoint retains authentication and revision checks. */
export async function publishAndOpenMap(request:Request,input:{regionId:AuthoredMapRegionId;active:boolean;available:boolean;releaseRevision:number;draft:RegionMapRevision|null;config:RegionMapConfig;publishedRevisionId:string|null;catalogFingerprint:string}){
 const url='/api/admin/region-maps/'+input.regionId;
 const send=(url:string,method:string,body:unknown)=>request({url,init:{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}});
 if(!input.active)await send(url,'PATCH',{action:'enable-authoring'});
 const sameDraft=!!input.draft&&JSON.stringify(input.draft.config)===JSON.stringify(input.config);
 let revisionId=input.draft?.revisionId||null;
 if(!sameDraft){
  const response=await send(url,'POST',{config:input.config,expectedRevisionId:revisionId});
  revisionId=((await response.json()) as {draft:RegionMapRevision}).draft.revisionId;
 }
 if(!sameDraft||input.publishedRevisionId!==revisionId)await send(url+'/publish','POST',{expectedDraftRevisionId:revisionId,expectedPublishedRevisionId:input.publishedRevisionId,expectedCatalogFingerprint:input.catalogFingerprint,manualQaConfirmed:true});
 if(!input.available)await send(`/api/admin/maps/1/${input.regionId}`,'PATCH',{action:'publish',expectedRevision:input.releaseRevision});
}
