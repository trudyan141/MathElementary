/** Canonical Admin map navigation, shared by sidebar, headings, links and redirects. */
export const ADMIN_MAP_NAVIGATION={href:'/maps',label:'Quản lý bản đồ'} as const;
export const adminMapDetailHref=(grade:number,region:string)=>`${ADMIN_MAP_NAVIGATION.href}/${grade}/${encodeURIComponent(region)}`;
