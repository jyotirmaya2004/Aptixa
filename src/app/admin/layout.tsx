import React from 'react';
import { AdminNav } from '@/components/admin/AdminNav';
import { AdminLockScreen } from '@/components/admin/AdminLockScreen';
import { isAdminAuthenticated } from '@/lib/auth/admin';

export const metadata = {
  title: 'Admin Console | Aptixa',
  description: 'MCQ Question Bank Management and Assessment Administration.',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLockScreen />;
  }

  return (
    <div className="min-h-screen bg-[#F8F9FF] text-[#0D1C2E] font-sans antialiased selection:bg-[#181E4B] selection:text-white pb-20">
      {/* Admin Navigation Header */}
      <header className="sticky top-0 z-40 w-full bg-[#F8F9FF]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-3">
          <AdminNav />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        {children}
      </main>
    </div>
  );
}
