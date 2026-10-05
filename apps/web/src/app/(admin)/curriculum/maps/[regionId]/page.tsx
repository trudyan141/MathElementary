import { notFound } from 'next/navigation';
import { RegionMapEditor } from '@/src/components/admin/region-map-editor';
export default function RegionMapPage({params}: {params: {regionId: string}}) {
  if (params.regionId !== 'subtraction_river') notFound();
  return <RegionMapEditor />;
}
