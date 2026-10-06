export type DependencySnapshot={code:Record<string,string>;art:Record<string,unknown>;direct:Record<string,string>;font:Record<string,string>;registry:Record<string,unknown>;unknown:boolean};
export function createTemplateDependencies(root:string):{snapshot:(screen:string)=>DependencySnapshot;all:()=>Record<string,DependencySnapshot>};
