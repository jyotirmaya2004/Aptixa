import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { getCurrentUserProfile, getUserAnalyticsData } from '@/lib/auth/actions';
import { ProfileClient } from '@/components/auth/ProfileClient';

export const metadata: Metadata = {
  title: 'Candidate Profile & Security — Aptixa',
  description: 'Manage candidate credentials, multi-factor authentication, and placement assessment progress.',
};

export default async function ProfilePage() {
  const profileData = await getCurrentUserProfile();

  if (!profileData || !profileData.user) {
    redirect('/login?redirect=/profile');
  }

  const { attempts, progress, revisions } = await getUserAnalyticsData();

  return (
    <ProfileClient
      initialProfile={profileData.user}
      initialPreferences={profileData.preferences}
      email={profileData.email}
      attempts={attempts}
      progress={progress}
      revisions={revisions}
    />
  );
}
