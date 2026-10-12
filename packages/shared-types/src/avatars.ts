/** Shared client/server catalog: all twelve companions can be selected. */
export const AVATAR_CATALOG=[
 {id:'chibi_bo_superman',name:'Bé Bo',title:'Dũng Cảm'},
 {id:'chibi_miu_cat',name:'Bé Miu',title:'Đáng Yêu'},
 {id:'chibi_dino',name:'Bé Dino',title:'Tinh Nghịch'},
 {id:'chibi_tho',name:'Bé Thỏ',title:'Dịu Dàng'},
 {id:'chibi_gautruc',name:'Bé Gấu Trúc',title:'Điềm Tĩnh'},
 {id:'chibi_duahau',name:'Bé Dưa Hấu',title:'Vui Vẻ'},
 {id:'chibi_caodo',name:'Bé Cáo Đỏ',title:'Lém Lỉnh'},
 {id:'chibi_phihanhgia',name:'Bé Phi Hành Gia',title:'Khám Phá'},
 {id:'chibi_phuthuy',name:'Bé Phù Thủy',title:'Sáng Tạo'},
 {id:'chibi_cuubong',name:'Bé Cừu Bông',title:'Hiền Hòa'},
 {id:'chibi_hovan',name:'Bé Hổ Vằn',title:'Hăng Hái'},
 {id:'chibi_rongcon',name:'Bé Rồng Con',title:'Ngộ Nghĩnh'},
] as const;
export const SELECTABLE_AVATAR_IDS=AVATAR_CATALOG.map(hero=>hero.id);
export const LOCKED_AVATARS: readonly {id:string;name:string}[]=[];
export function isSelectableAvatar(id:string){return SELECTABLE_AVATAR_IDS.some(allowed=>allowed===id);}
