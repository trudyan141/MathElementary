import {isDeepStrictEqual} from 'node:util';
import type {PoolClient} from 'pg';
/** Authoring provenance is separate from immutable mathematical payloads, whose validators may strip metadata. */
export const AUTHORING_SET_SCHEMA=`CREATE TABLE IF NOT EXISTS game_authoring_set_entries (
 authoring_set text NOT NULL, station_code text NOT NULL, blueprint_id text NOT NULL REFERENCES game_blueprints(blueprint_id),
 created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(authoring_set,station_code), UNIQUE(authoring_set,blueprint_id)
)`;
export function authoringSetRegion(set:unknown){return set==='time-castle-approved-2026-10-11'?'time_castle':set==='shape-city-approved-2026-10-07'?'shape_city':set==='measurement-mountain-approved-2026-10-10'?'measurement_mountain':undefined;}
export function validAuthoringEntry(set:unknown,region:unknown,station:unknown){return authoringSetRegion(set)===region&&typeof station==='string'&&(region==='time_castle'?/^TG(0[1-9]|1[0-3])$/.test(station):region==='shape_city'?/^HK(0[1-9]|1[0-9])$/.test(station):/^DL(0[3-9]|1[0-5])$/.test(station));}
export async function bindAuthoringEntry(c:Pick<PoolClient,'query'>,set:string,station:string,id:string){
 await c.query(`INSERT INTO game_authoring_set_entries(authoring_set,station_code,blueprint_id) VALUES($1,$2,$3) ON CONFLICT(authoring_set,station_code) DO NOTHING`,[set,station,id]);
}
export function sameAuthoredPayload(a:Record<string,unknown>,b:Record<string,unknown>){
 const clean=(data:Record<string,unknown>)=>{const {authoringSet,stationCode,...payload}=data;return payload;};return isDeepStrictEqual(clean(a),clean(b));
}
