import {redirect,notFound} from 'next/navigation';
import {adminMapDetailHref} from '@/src/lib/admin-map-navigation';
export default function Page({params}:{params:{regionId:string}}){if(params.regionId!=='subtraction_river')notFound();redirect(adminMapDetailHref(1,params.regionId));}
