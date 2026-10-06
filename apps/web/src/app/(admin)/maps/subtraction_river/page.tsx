import {redirect} from 'next/navigation';
import {adminMapDetailHref} from '@/src/lib/admin-map-navigation';
export default function Page(){redirect(adminMapDetailHref(1,'subtraction_river'));}
