import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {cleanupGallery} from '@/src/lib/template-gallery-cleanup';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function POST(request:NextRequest){
 const headers={'Cache-Control':'no-store'};
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({error:'Unauthorized Admin Access'},{status:401,headers});
 try{return NextResponse.json(await cleanupGallery(),{headers});}
 catch{return NextResponse.json({error:'Chưa dọn được ảnh cũ. Backend sẽ thử lại khi mở Admin hoặc tạo xong batch tiếp theo.'},{status:503,headers});}
}
