import {isDeepStrictEqual} from 'node:util';
import type {PoolClient} from 'pg';
/** Authoring provenance is separate from immutable mathematical payloads, whose validators may strip metadata. */
export const AUTHORING_SET_SCHEMA=`CREATE TABLE IF NOT EXISTS game_authoring_set_entries (
 authoring_set text NOT NULL, station_code text NOT NULL, blueprint_id text NOT NULL REFERENCES game_blueprints(blueprint_id),
 created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(authoring_set,station_code), UNIQUE(authoring_set,blueprint_id)
)`;
export async function bindAuthoringEntry(c:Pick<PoolClient,'query'>,set:string,station:string,id:string){
 await c.query(`INSERT INTO game_authoring_set_entries(authoring_set,station_code,blueprint_id) VALUES($1,$2,$3) ON CONFLICT(authoring_set,station_code) DO NOTHING`,[set,station,id]);
}
export function sameAuthoredPayload(a:Record<string,unknown>,b:Record<string,unknown>){
 const clean=(data:Record<string,unknown>)=>{const {authoringSet,stationCode,...payload}=data;return payload;};return isDeepStrictEqual(clean(a),clean(b));
}
