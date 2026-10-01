/** Founder-approved Phase 1 boundary. Future catalog entries remain locked. */
export const SELECTABLE_AVATAR_IDS=['chibi_bo_superman','chibi_miu_cat','chibi_dino'] as const;
export const LOCKED_AVATARS=[
 {id:'chibi_tho',name:'Bé Thỏ'}, {id:'chibi_gautruc',name:'Bé Gấu Trúc'},
 {id:'chibi_duahau',name:'Bé Dưa Hấu'}, {id:'chibi_caodo',name:'Bé Cáo Đỏ'},
 {id:'chibi_phihanhgia',name:'Bé Phi Hành Gia'}, {id:'chibi_phuthuy',name:'Bé Phù Thủy'},
 {id:'chibi_cuubong',name:'Bé Cừu Bông'}, {id:'chibi_hovan',name:'Bé Hổ Vằn'},
 {id:'chibi_rongcon',name:'Bé Rồng Con'},
] as const;
export function isSelectableAvatar(id:string){return SELECTABLE_AVATAR_IDS.some(allowed=>allowed===id);}
