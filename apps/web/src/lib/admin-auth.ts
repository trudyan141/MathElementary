import type { NextRequest } from 'next/server';
import { auth } from './auth';
import { pool } from './pool';
import { NextResponse } from 'next/server';
import { hasCapability, type AdminCapability } from './admin-capabilities';
import { digest } from './admin-mfa';

export interface AdminSessionInfo {
  userId: string;
  email: string;
  name: string;
  role: 'admin' | 'editor';
  mfaEnabled: boolean;
  sessionHash: string;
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
  if (!auth || !pool) return null;

  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user?.id) return null;

    const userId = session.user.id;
    const email = (session.user.email || '').toLowerCase();
    const sessionHash = digest(session.session.id);
    const name = session.user.name || 'Admin';

    // 1. Kiểm tra quyền trong bảng admin_memberships
    const membershipRes = await pool.query(
      'SELECT role, mfa_enabled FROM admin_memberships WHERE user_id = $1',
      [userId]
    );

    if (membershipRes.rows.length > 0) {
      const row = membershipRes.rows[0];
      if (!['admin','editor'].includes(row.role)) return null;
      return {
        userId,
        email,
        name,
        role: row.role as 'admin' | 'editor',
        sessionHash, mfaEnabled: Boolean(row.mfa_enabled)
      };
    }

    // 2. Tự động cấp quyền Admin nếu email nằm trong ADMIN_EMAILS (Bootstrap)
    const adminEmails = getAdminEmails();
    if (session.user.emailVerified === true && email && adminEmails.includes(email)) {
      const inserted = await pool.query(
        `INSERT INTO admin_memberships (user_id, role, mfa_enabled)
         VALUES ($1, 'admin', false)
         ON CONFLICT (user_id) DO NOTHING RETURNING user_id`,
        [userId]
      );

      if(inserted.rowCount)await recordAdminAudit(userId, 'BOOTSTRAP_ADMIN', 'admin_membership', userId);
      const actual=await pool.query('SELECT role,mfa_enabled FROM admin_memberships WHERE user_id=$1',[userId]);
      if(!['admin','editor'].includes(actual.rows[0]?.role))return null;
      return {
        userId,
        email,
        name,
        role: actual.rows[0].role,
        sessionHash, mfaEnabled: Boolean(actual.rows[0].mfa_enabled)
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

/** Kiểm tra phân quyền cho thao tác quản trị (Mã OTP/MFA nội bộ đã bãi bỏ hoàn toàn theo chỉ đạo của Founder) */
export async function adminDenied(session: AdminSessionInfo, capability: AdminCapability) {
  if (!hasCapability(session.role, capability)) {
    return NextResponse.json(
      { error: 'Tài khoản của bạn không có quyền thực hiện thao tác này.', code: 'CAPABILITY_REQUIRED' },
      { status: 403 }
    );
  }

  // Toàn bộ cơ chế đòi mã OTP/MFA nội bộ đã được bãi bỏ.
  // Xác thực quyền quản trị được bảo vệ an toàn trực tiếp qua Google OAuth và danh sách ADMIN_EMAILS.
  return null;
}
