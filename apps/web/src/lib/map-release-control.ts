import type {Pool,PoolClient} from 'pg';
export const MAP_CONTROL_SCHEMA=`CREATE TABLE IF NOT EXISTS game_map_release_controls (
 region_id text PRIMARY KEY REFERENCES game_region_catalogs(region_id),
 grade_level int NOT NULL CHECK(grade_level BETWEEN 1 AND 5),
 is_open boolean NOT NULL, revision int NOT NULL DEFAULT 1,
 updated_by text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now()
)`;
export async function readMapControl(db:Pick<Pool,'query'>|Pick<PoolClient,'query'>,region:string){
 const exists=await db.query("SELECT to_regclass('game_map_release_controls') AS table_name");
 if(!exists.rows[0]?.table_name)return null;
 const result=await db.query('SELECT * FROM game_map_release_controls WHERE region_id=$1',[region]);
 return result.rows[0]||null;
}
export async function isMapExplicitlyClosed(db:Pick<Pool,'query'>|Pick<PoolClient,'query'>,region:string){return (await readMapControl(db,region))?.is_open===false;}
