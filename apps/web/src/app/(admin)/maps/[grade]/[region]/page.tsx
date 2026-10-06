import {notFound} from 'next/navigation';
import {MapManagementDetail} from '@/src/components/admin/map-management';
export default function Page({params}:{params:{grade:string;region:string}}){const grade=Number(params.grade);if(!Number.isInteger(grade)||grade<1||grade>5)notFound();return <MapManagementDetail grade={grade} region={params.region}/>;}
