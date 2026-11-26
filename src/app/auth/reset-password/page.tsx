import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ResetPasswordClient } from '@/components/auth/ResetPasswordClient';

export const metadata: Metadata = {
  title: 'Set New Password — Aptixa Placement Portal',
  description: 'Enter and confirm a secure new password for your candidate account.',
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordClient />
    </Suspense>
  );
}
