import { createAdminClient } from '@/lib/supabase/admin';
import { hashIpAddress } from '@/lib/auth/rate-limit';
import type { SecurityEventStatus } from '@/types/user';

export interface AuditEventParams {
  actorUserId?: string | null;
  eventType: string;
  targetUserId?: string | null;
  eventStatus: SecurityEventStatus;
  ipAddress?: string | null;
  userAgent?: string | null;
  metadata?: Record<string, unknown>;
}

// Sanitization blocklist: keys that should NEVER be logged
const SENSITIVE_KEYS = new Set([
  'password',
  'token',
  'access_token',
  'refresh_token',
  'secret',
  'recovery_token',
  'auth_token',
  'authorization',
  'cookie',
]);

function sanitizeMetadata(data?: Record<string, unknown>): Record<string, unknown> {
  if (!data) return {};
  const cleaned: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(data)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      continue;
    }
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      cleaned[key] = sanitizeMetadata(value as Record<string, unknown>);
    } else {
      cleaned[key] = value;
    }
  }

  return cleaned;
}

/**
 * Persists an immutable security audit event.
 * Never throws an uncaught error to prevent audit failure from aborting user transactions.
 */
export async function logSecurityAudit(params: AuditEventParams): Promise<void> {
  try {
    const supabase = createAdminClient();
    const ipHash = params.ipAddress ? hashIpAddress(params.ipAddress) : null;
    const cleanMetadata = sanitizeMetadata(params.metadata);

    const { error } = await supabase.from('security_audit_logs').insert({
      actor_user_id: params.actorUserId || null,
      event_type: params.eventType,
      target_user_id: params.targetUserId || null,
      event_status: params.eventStatus,
      ip_hash: ipHash,
      user_agent: params.userAgent ? params.userAgent.substring(0, 255) : null,
      metadata: cleanMetadata,
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.warn('[SecurityAudit] Failed to record audit log:', error.message);
    }
  } catch (err) {
    console.warn('[SecurityAudit] Unexpected error while writing audit log:', err);
  }
}
