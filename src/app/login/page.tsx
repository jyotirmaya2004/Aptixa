import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignInClient } from '@/components/auth/SignInClient';

export const metadata: Metadata = {
  title: 'Sign In — Aptixa Placement Portal',
  description: 'Sign in to access your assessment dossier and placement track analytics.',
};

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <SignInClient />
    </Suspense>
  );
}
