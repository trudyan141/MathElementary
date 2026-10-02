'use client';
import { useEffect, useRef } from 'react';
/** Preserve dirty forms during reload and link navigation without replacing query data. */
export function useUnsavedChanges(dirty: boolean) {
  const ref = useRef(dirty); ref.current = dirty;
  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => { if (ref.current) { event.preventDefault(); event.returnValue = ''; } };
    const click = (event: MouseEvent) => {
      const link = (event.target as Element)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!ref.current || !link || link.target === '_blank' || link.href === location.href || event.ctrlKey || event.metaKey) return;
      if (!window.confirm('Có thay đổi chưa lưu. Bạn muốn rời trang và bỏ thay đổi?')) { event.preventDefault(); event.stopPropagation(); }
    };
    window.addEventListener('beforeunload', beforeUnload); document.addEventListener('click', click, true);
    return () => { window.removeEventListener('beforeunload', beforeUnload); document.removeEventListener('click', click, true); };
  }, []);
}
