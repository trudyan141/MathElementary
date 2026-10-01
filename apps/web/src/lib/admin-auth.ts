import type { NextRequest } from 'next/server';
import { auth } from './auth';
import { pool } from './pool';

export interface AdminSessionInfo {
  userId: string;
  email: string;
  name: string;
  role: 'admin' | 'editor';
  mfaEnabled: boolean;
}

export function getAdminEmails(): string[] {
  const envEmails = process.env.ADMIN_EMAILS || '';
  return envEmails
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Xác thực phiên đăng nhập và quyền hạn Admin
 */
export async function getAdminSession(request: NextRequest): Promise<AdminSessionInfo | null> {
  // 0. Cho phép phiên Dev Admin ở môi trường phát triển / Localhost
  const isDev = process.env.NODE_ENV !== 'production' || 
    request.headers.get('host')?.includes('localhost') || 
    request.headers.get('host')?.includes('127.0.0.1');

  if (isDev) {
    const devCookie = request.cookies.get('math_admin_dev_session')?.value;
    if (devCookie) {
      try {
        const parsed = JSON.parse(devCookie);
        if (parsed?.userId && parsed?.role === 'admin') {
          return {
            userId: parsed.userId,
            email: parsed.email || 'trudyan141@gmail.com',
            name: parsed.name || 'trudyan141 (Admin)',
            role: 'admin',
            mfaEnabled: false
          };
        }
      } catch {
        // bỏ qua nếu cookie hỏng
      }
    }
  }

  if (!auth || !pool) return null;

  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user?.id) return null;

    const userId = session.user.id;
    const email = (session.user.email || '').toLowerCase();
    const name = session.user.name || 'Admin';

    // 1. Kiểm tra quyền trong bảng admin_memberships
    const membershipRes = await pool.query(
      'SELECT role, mfa_enabled FROM admin_memberships WHERE user_id = $1',
      [userId]
    );

    if (membershipRes.rows.length > 0) {
      const row = membershipRes.rows[0];
      return {
        userId,
        email,
        name,
        role: row.role as 'admin' | 'editor',
        mfaEnabled: Boolean(row.mfa_enabled)
      };
    }

    // 2. Tự động cấp quyền Admin nếu email nằm trong ADMIN_EMAILS (Bootstrap)
    const adminEmails = getAdminEmails();
    if (email && adminEmails.includes(email)) {
      await pool.query(
        `INSERT INTO admin_memberships (user_id, role, mfa_enabled)
         VALUES ($1, 'admin', false)
         ON CONFLICT (user_id) DO UPDATE SET role = 'admin'`,
        [userId]
      );

      return {
        userId,
        email,
        name,
        role: 'admin',
        mfaEnabled: false
      };
    }

    // Không có quyền
    return null;
  } catch (error) {
    console.error('[AdminAuth] Error checking session:', error);
    return null;
  }
}

/**
 * Ghi nhận nhật ký kiểm toán hành động của Admin (Audit Log)
 */
export async function recordAdminAudit(
  userId: string,
  action: string,
  targetType: string,
  targetId: string,
  details?: Record<string, unknown>
): Promise<void> {
  if (!pool) return;
  try {
    const logId = crypto.randomUUID();
    await pool.query(
      `INSERT INTO admin_audit_logs (log_id, user_id, action, target_type, target_id, details)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [logId, userId, action, targetType, targetId, details ? JSON.stringify(details) : null]
    );
  } catch (error) {
    console.error('[AdminAudit] Failed to record audit log:', error);
  }
}
