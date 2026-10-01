export type SyncState='local'|'offline'|'syncing'|'synced'|'expired'|'error';
export function connectivityPresentation(status:SyncState,online:boolean,guest:boolean,pending:number){
 if(status==='expired'&&!guest)return 'expired';
 if(!online||status==='offline'||status==='error')return 'offline';
 if(guest)return 'local';
 if(status==='syncing'||pending>0)return 'sync';
 return status==='synced'?'done':'local';
}
