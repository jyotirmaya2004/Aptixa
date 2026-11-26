import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ForgotPasswordClient } from '@/components/auth/ForgotPasswordClient';

export const metadata: Metadata = {
  title: 'Reset Password — Aptixa Placement Portal',
  description: 'Request single-use password recovery instructions for your candidate account.',
};

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordClient />
    </Suspense>
  );
}
