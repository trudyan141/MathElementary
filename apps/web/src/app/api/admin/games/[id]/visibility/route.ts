import { NextRequest,NextResponse } from 'next/server';
import { getAdminSession,adminDenied,recordAdminAudit } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';
import { requirePublishable } from '@/src/lib/content';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest,{params}:{params:{id:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const s=await getAdminSession(request);if(!s)return NextResponse.json({error:'Unauthorized'},{status:401});
 const denied=await adminDenied(s,'publish');if(denied)return denied;
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 const b=await request.json().catch(()=>null);if(!['published','hidden'].includes(b?.status))return NextResponse.json({error:'Invalid status'},{status:400});
 const c=await pool.connect();try{
  await c.query('BEGIN');const game=await c.query(`SELECT active_version_id FROM game_blueprints WHERE blueprint_id=$1 AND lifecycle_status!='deleted' FOR UPDATE`,[params.id]);if(!game.rowCount)throw Error('Game unavailable');
  if(b.status==='published'){
    await requirePublishable(c,game.rows[0].active_version_id);
    const checkPl=await c.query(`SELECT placement_id FROM game_level_placements WHERE blueprint_id=$1`,[params.id]);
    if(!checkPl.rowCount){
      const bp=await c.query(`SELECT region_id FROM game_blueprints WHERE blueprint_id=$1`,[params.id]);
      const regId=bp.rows[0]?.region_id||'number_forest';
      const nextOrderRes=await c.query(`SELECT COALESCE(MAX(order_index), 0) + 1 AS next_order FROM game_level_placements WHERE region_id = $1`,[regId]);
      const nextOrder=Number(nextOrderRes.rows[0]?.next_order)||1;
      await c.query(
        `INSERT INTO game_level_placements (placement_id, region_id, order_index, blueprint_id, is_boss)
         VALUES ($1, $2, $3, $4, false)
         ON CONFLICT (region_id, order_index) DO NOTHING`,
        [`pl_${params.id}`, regId, nextOrder, params.id]
      );
      await c.query(
        `UPDATE game_region_catalogs 
         SET total_core_levels = (SELECT count(*) FROM game_level_placements WHERE region_id = $1)
         WHERE region_id = $1`,
        [regId]
      );
    }
  }
  else{const dep=await c.query(`SELECT 1 FROM game_level_placements p WHERE p.prerequisite_placement_id IN (SELECT placement_id FROM game_level_placements WHERE blueprint_id=$1) LIMIT 1`,[params.id]);if(dep.rowCount)throw Error('Game là điều kiện tiên quyết của trạm khác');}
  await c.query('UPDATE game_blueprints SET lifecycle_status=$1,updated_at=now() WHERE blueprint_id=$2',[b.status,params.id]);await c.query('COMMIT');
  await recordAdminAudit(s.userId,'GAME_VISIBILITY','game_blueprint',params.id,{status:b.status});return NextResponse.json({success:true,status:b.status});
 }catch(e){await c.query('ROLLBACK');return NextResponse.json({error:(e as Error).message},{status:409});}finally{c.release();}
}
