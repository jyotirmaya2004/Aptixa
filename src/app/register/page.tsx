import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignUpClient } from '@/components/auth/SignUpClient';

export const metadata: Metadata = {
  title: 'Register Account — Aptixa Placement Portal',
  description: 'Create a candidate account to start standardized placement evaluations and track syllabus mastery.',
};

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <SignUpClient />
    </Suspense>
  );
}
