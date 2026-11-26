'use client';

import React, { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Loader2 } from 'lucide-react';
import { logoutAdminAction } from '@/app/admin/actions';

export function AdminSignOutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSignOut = () => {
    if (isPending) return;
    startTransition(async () => {
      await logoutAdminAction();
      router.refresh();
    });
  };

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isPending}
      title="Lock administrative console and terminate session"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 transition-all disabled:opacity-50 cursor-pointer"
    >
      {isPending ? (
        <Loader2 size={13} className="animate-spin text-slate-400" aria-hidden="true" />
      ) : (
        <Lock size={13} aria-hidden="true" />
      )}
      <span>{isPending ? 'Locking...' : 'Lock Console'}</span>
    </button>
  );
}
