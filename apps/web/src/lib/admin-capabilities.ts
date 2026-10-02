export type AdminCapability = 'read' | 'author' | 'publish' | 'delete' | 'dispatch' | 'settings';
export const CAPABILITIES = {
  admin: ['read', 'author', 'publish', 'delete', 'dispatch', 'settings'],
  editor: ['read', 'author'],
} satisfies Record<string, AdminCapability[]>;
export function hasCapability(role: string, capability: AdminCapability) {
  return Object.hasOwn(CAPABILITIES, role) && (CAPABILITIES[role as keyof typeof CAPABILITIES] as readonly string[]).includes(capability);
}
