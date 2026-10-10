'use client';
import {useEffect,useState} from 'react';
import {Button} from '@/src/components/ui/button';

/** Uses the same published placement catalog as the child client, never draft defaults. */
export function PublishedBossPool({regionId='subtraction_river',profiles}:{regionId?:string;profiles?:string[]}){
 const [games,setGames]=useState<Array<{levelId:string;nameVi:string;version:number}>>([]);
 const [error,setError]=useState(''),[loading,setLoading]=useState(true),[refresh,setRefresh]=useState(0);
 useEffect(()=>{
  const controller=new AbortController();setLoading(true);setError('');
  const timer=setTimeout(()=>{controller.abort();setLoading(false);setError('Tải kho quá lâu. Hãy tải lại.');},8000);
  void fetch('/api/learning/catalog?regionId='+encodeURIComponent(regionId),{cache:'no-store',signal:controller.signal}).then(async response=>{
   if(!response.ok)throw Error('Chưa tải được kho đã xuất bản.');
   const body=await response.json();if(body.source!=='database'||!Array.isArray(body.levels))throw Error('Chưa có danh mục Admin đã xuất bản.');
   if(!controller.signal.aborted)setGames(body.levels.filter((g:any)=>g.status==='published'&&!g.isBoss&&!['boss_review','review_manifest'].includes(g.mechanicType)&&g.worldId===regionId&&g.contentVersionId&&(!profiles||profiles.includes(g.gameplayData?.profile))));
  }).catch(()=>{if(!controller.signal.aborted)setError('Chưa tải được kho đã xuất bản. Hãy tải lại.');}).finally(()=>{clearTimeout(timer);if(!controller.signal.aborted)setLoading(false);});
  return ()=>{controller.abort();clearTimeout(timer);};
 },[refresh,regionId,profiles]);
 return <div className="space-y-3 rounded-lg border p-4">
  <p>Mỗi lượt lấy 10 game khác nhau từ vùng đã chọn và đã xuất bản, xếp từ dễ đến khó. Dùng toàn bộ gameplay mới của từng game, kể cả game nhiều câu; không dùng 10 cấu hình lịch sử bên dưới. Bộ game và phiên bản được giữ cố định đến hết lượt; lượt mới đọc lại kho hiện hành.</p>
  <Button type="button" variant="outline" onClick={()=>setRefresh(n=>n+1)}>Tải lại kho đã xuất bản</Button>
  <p role="status">{loading?'Đang tải…':error||`${games.length} game đã xuất bản có thể chọn — boss cần ít nhất 10 game.`}</p>
  {!loading&&!error&&games.length<10&&<p className="text-destructive">Chưa đủ 10 game khác nhau. Boss sẽ hiện hướng dẫn quay về bản đồ.</p>}
  {!loading&&!error&&<ul className="space-y-1">{games.map(game=><li key={game.levelId}>{game.nameVi} — v{game.version}</li>)}</ul>}
 </div>;
}
