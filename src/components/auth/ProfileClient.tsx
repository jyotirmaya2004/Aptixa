'use client';

import React, { useState, useTransition, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  updateUserProfileAction,
  updateUserPreferencesAction,
  updatePasswordAction,
  signOutAction,
} from '@/lib/auth/actions';
import { createClient } from '@/lib/supabase/client';
import type { UserProfile, UserPreferences, UserLearningProgress, UserQuizAttempt, UserRevisionItem } from '@/types/user';
import { evaluatePasswordStrength } from '@/lib/auth/validators';
import {
  User,
  Shield,
  Sliders,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Award,
  Check,
  Copy,
  Eye,
  EyeOff,
} from 'lucide-react';

interface ProfileClientProps {
  initialProfile: UserProfile | null;
  initialPreferences: UserPreferences | null;
  email: string | null;
  attempts: UserQuizAttempt[];
  progress: UserLearningProgress[];
  revisions?: UserRevisionItem[];
}

export function ProfileClient({
  initialProfile,
  initialPreferences,
  email,
  attempts,
  progress,
  revisions = [],
}: ProfileClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'security' | 'preferences'>('overview');

  // Profile Form State
  const [fullName, setFullName] = useState(initialProfile?.full_name || '');
  const [username, setUsername] = useState(initialProfile?.username || '');
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatar_url || '');
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  // Preferences Form State
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(initialPreferences?.theme || 'light');
  const [notifEmail, setNotifEmail] = useState(initialPreferences?.notification_preferences?.email ?? true);
  const [notifReminders, setNotifReminders] = useState(initialPreferences?.notification_preferences?.quiz_reminders ?? true);
  const [accReduceMotion, setAccReduceMotion] = useState(initialPreferences?.accessibility_preferences?.reduce_motion ?? false);
  const [accHighContrast, setAccHighContrast] = useState(initialPreferences?.accessibility_preferences?.high_contrast ?? false);
  const [prefSuccess, setPrefSuccess] = useState<string | null>(null);
  const [prefError, setPrefError] = useState<string | null>(null);

  // Security Form State
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [securitySuccess, setSecuritySuccess] = useState<string | null>(null);
  const [securityError, setSecurityError] = useState<string | null>(null);

  // MFA State via Supabase Auth TOTP
  const [mfaFactors, setMfaFactors] = useState<Array<{ id: string; factor_type: string; status: string }>>([]);
  const [mfaQrCode, setMfaQrCode] = useState<string | null>(null);
  const [mfaSecret, setMfaSecret] = useState<string | null>(null);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [mfaVerificationCode, setMfaVerificationCode] = useState('');
  const [mfaLoading, setMfaLoading] = useState(false);
  const [mfaSuccess, setMfaSuccess] = useState<string | null>(null);
  const [mfaError, setMfaError] = useState<string | null>(null);
  const [copiedSecret, setCopiedSecret] = useState(false);

  const [isPending, startTransition] = useTransition();

  // Load MFA factors on mount
  useEffect(() => {
    async function loadMfa() {
      try {
        const supabase = createClient();
        const { data } = await supabase.auth.mfa.listFactors();
        if (data?.totp) {
          setMfaFactors(data.totp);
        }
      } catch {
        // Ignore MFA load error
      }
    }
    loadMfa();
  }, []);

  // Handle Profile Update
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(null);
    setProfileError(null);

    startTransition(async () => {
      const res = await updateUserProfileAction({
        fullName,
        username: username || undefined,
        avatarUrl: avatarUrl || undefined,
      });

      if (!res.success) {
        setProfileError(res.error || 'Failed to update profile.');
      } else {
        setProfileSuccess(res.message || 'Profile successfully saved.');
        router.refresh();
      }
    });
  };

  // Handle Preferences Update
  const handlePreferencesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPrefSuccess(null);
    setPrefError(null);

    startTransition(async () => {
      const res = await updateUserPreferencesAction({
        theme,
        language: 'en',
        notificationPreferences: {
          email: notifEmail,
          quiz_reminders: notifReminders,
          product_updates: false,
        },
        accessibilityPreferences: {
          reduce_motion: accReduceMotion,
          high_contrast: accHighContrast,
          large_text: false,
        },
      });

      if (!res.success) {
        setPrefError(res.error || 'Failed to update preferences.');
      } else {
        setPrefSuccess('Candidate preferences saved.');
      }
    });
  };

  // Handle Password Change
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSecuritySuccess(null);
    setSecurityError(null);

    if (newPassword !== confirmPassword) {
      setSecurityError('Passwords do not match.');
      return;
    }

    const strength = evaluatePasswordStrength(newPassword);
    if (strength.score < 3) {
      setSecurityError('Password must meet minimum cybersecurity requirements.');
      return;
    }

    startTransition(async () => {
      const res = await updatePasswordAction({
        password: newPassword,
        confirmPassword,
      });

      if (!res.success) {
        setSecurityError(res.error || 'Password update failed.');
      } else {
        setSecuritySuccess('Password successfully updated.');
        setNewPassword('');
        setConfirmPassword('');
      }
    });
  };

  // Handle MFA TOTP Enrollment
  const handleEnrollMfa = async () => {
    try {
      setMfaLoading(true);
      setMfaError(null);
      setMfaSuccess(null);

      const supabase = createClient();
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        issuer: 'Aptixa',
        friendlyName: initialProfile?.full_name || 'Aptixa Candidate',
      });

      if (error) {
        setMfaError(error.message);
        setMfaLoading(false);
        return;
      }

      setMfaFactorId(data.id);
      setMfaQrCode(data.totp.qr_code);
      setMfaSecret(data.totp.secret);
      setMfaLoading(false);
    } catch {
      setMfaError('Failed to initialize MFA authenticator enrollment.');
      setMfaLoading(false);
    }
  };

  // Handle MFA TOTP Verification
  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfaFactorId || !mfaVerificationCode) return;

    try {
      setMfaLoading(true);
      setMfaError(null);
      const supabase = createClient();

      const challenge = await supabase.auth.mfa.challenge({ factorId: mfaFactorId });
      if (challenge.error) {
        setMfaError(challenge.error.message);
        setMfaLoading(false);
        return;
      }

      const verify = await supabase.auth.mfa.verify({
        factorId: mfaFactorId,
        challengeId: challenge.data.id,
        code: mfaVerificationCode.trim(),
      });

      if (verify.error) {
        setMfaError('Invalid verification code. Please check your authenticator application.');
        setMfaLoading(false);
        return;
      }

      setMfaSuccess('Authenticator application successfully verified and enabled.');
      setMfaQrCode(null);
      setMfaSecret(null);
      setMfaVerificationCode('');

      // Refresh factors list
      const updated = await supabase.auth.mfa.listFactors();
      if (updated.data?.totp) {
        setMfaFactors(updated.data.totp);
      }
      setMfaLoading(false);
    } catch {
      setMfaError('MFA verification encountered an unexpected error.');
      setMfaLoading(false);
    }
  };

  // Handle MFA Unenroll
  const handleUnenrollMfa = async (factorId: string) => {
    try {
      setMfaLoading(true);
      setMfaError(null);
      const supabase = createClient();
      const { error } = await supabase.auth.mfa.unenroll({ factorId });
      if (error) {
        setMfaError(error.message);
      } else {
        setMfaSuccess('MFA authenticator factor removed.');
        const updated = await supabase.auth.mfa.listFactors();
        setMfaFactors(updated.data?.totp || []);
      }
      setMfaLoading(false);
    } catch {
      setMfaError('Failed to remove MFA factor.');
      setMfaLoading(false);
    }
  };

  // Handle Sign Out
  const handleSignOut = async () => {
    await signOutAction();
    router.push('/');
    router.refresh();
  };

  const isMfaActive = mfaFactors.some((f) => f.status === 'verified');

  return (
    <div className="min-h-screen bg-[#F8F9FF] py-10 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header Card */}
        <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-5">
            <div className="h-16 w-16 rounded-2xl bg-[#181E4B] text-white flex items-center justify-center font-serif text-2xl font-bold uppercase tracking-wider shadow-sm">
              {fullName ? fullName.substring(0, 2) : 'AP'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#181E4B]">
                  {fullName || 'Candidate'}
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100">
                  Verified Candidate
                </span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#5E6282] mt-0.5">
                {email || 'candidate@aptixa.internal'} • @{username || 'candidate'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/practice"
              className="px-4 py-2.5 rounded-xl bg-[#DF6951] hover:bg-[#c95842] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
            >
              Start Practice
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#181E4B] font-sans text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-black/[0.05] pb-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Learning Overview', icon: BarChart3 },
            { id: 'profile', label: 'Candidate Profile', icon: User },
            { id: 'security', label: 'Security & MFA', icon: Shield },
            { id: 'preferences', label: 'Preferences', icon: Sliders },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#181E4B] text-white'
                    : 'text-[#5E6282] hover:text-[#181E4B] hover:bg-black/5'
                }`}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & LEARNING PROGRESS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-[20px] border border-black/[0.04] shadow-xs">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Assessments Completed
                </div>
                <div className="font-serif text-3xl font-bold text-[#181E4B] mt-1.5">
                  {attempts.length}
                </div>
                <div className="text-xs text-[#5E6282] mt-1">Verified evaluations</div>
              </div>

              <div className="bg-white p-6 rounded-[20px] border border-black/[0.04] shadow-xs">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Total Questions Solved
                </div>
                <div className="font-serif text-3xl font-bold text-[#181E4B] mt-1.5">
                  {attempts.reduce((sum, a) => sum + (a.total_questions || 0), 0)}
                </div>
                <div className="text-xs text-[#5E6282] mt-1">Across all curriculum tracks</div>
              </div>

              <div className="bg-white p-6 rounded-[20px] border border-black/[0.04] shadow-xs">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Average Diagnostic Score
                </div>
                <div className="font-serif text-3xl font-bold text-[#181E4B] mt-1.5">
                  {attempts.length > 0
                    ? `${Math.round(
                        (attempts.reduce((sum, a) => sum + Number(a.score || 0), 0) /
                          Math.max(1, attempts.reduce((sum, a) => sum + (a.total_questions || 1), 0))) *
                          100
                      )}%`
                    : '—'}
                </div>
                <div className="text-xs text-[#5E6282] mt-1">Cumulative placement standing</div>
              </div>
            </div>

            {/* Recent Assessments Ledger */}
            <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-8 shadow-xs">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#181E4B]">
                    Recent Assessment Attempts
                  </h2>
                  <p className="font-sans text-xs text-[#5E6282]">
                    Permanent audit records of your test submissions and scoring metrics.
                  </p>
                </div>
                <Link
                  href="/practice"
                  className="text-xs font-semibold text-[#DF6951] hover:underline"
                >
                  New Practice Test →
                </Link>
              </div>

              {attempts.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-slate-400">
                    <Award size={24} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#181E4B]">No Test History Yet</h3>
                  <p className="font-sans text-xs text-[#5E6282] max-w-sm mx-auto">
                    Take your first standardized evaluation to generate placement analytics and diagnostic scores.
                  </p>
                  <Link
                    href="/lessons"
                    className="inline-block mt-2 px-4 py-2 rounded-xl bg-[#181E4B] text-white font-sans text-xs font-bold uppercase tracking-wider"
                  >
                    Explore Curricular Lessons
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Assessment Title</th>
                        <th className="pb-3 font-semibold">Score</th>
                        <th className="pb-3 font-semibold">Accuracy</th>
                        <th className="pb-3 font-semibold">Date Completed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {attempts.map((att) => {
                        const accuracy = att.total_questions > 0
                          ? Math.round((att.correct_answers / att.total_questions) * 100)
                          : 0;
                        return (
                          <tr key={att.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3.5 font-medium text-[#181E4B]">
                              {att.quiz_title || att.quiz_id}
                            </td>
                            <td className="py-3.5 font-bold text-[#181E4B]">
                              {att.score} / {att.total_questions}
                            </td>
                            <td className="py-3.5">
                              <span
                                className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  accuracy >= 70
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : accuracy >= 50
                                      ? 'bg-amber-50 text-amber-700'
                                      : 'bg-red-50 text-red-700'
                                }`}
                              >
                                {accuracy}% Accuracy
                              </span>
                            </td>
                            <td className="py-3.5 text-slate-400">
                              {att.completed_at
                                ? new Date(att.completed_at).toLocaleDateString()
                                : 'In Progress'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Syllabus Mastery Progress */}
            {progress.length > 0 && (
              <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-8 shadow-xs">
                <div className="mb-4">
                  <h2 className="font-serif text-xl font-bold text-[#181E4B]">
                    Syllabus Mastery Progress
                  </h2>
                  <p className="font-sans text-xs text-[#5E6282]">
                    Topic-level proficiency and accuracy breakdown across practice attempts.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {progress.map((p) => (
                    <div key={p.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#181E4B]">
                        <span>{p.topic?.name || 'Topic Progress'}</span>
                        <span className="text-[#DF6951]">{p.completion_percentage}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mt-2">
                        <div
                          className="h-full bg-[#DF6951] rounded-full transition-all duration-300"
                          style={{ width: `${p.completion_percentage}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 font-sans">
                        <span>{p.questions_attempted} Attempted</span>
                        <span>{p.correct_answers} Correct</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Spaced Repetition Revision Schedule (SM-2) */}
            <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-8 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#181E4B]">
                    Spaced Repetition & Revision Schedule
                  </h2>
                  <p className="font-sans text-xs text-[#5E6282]">
                    SuperMemo-2 (SM-2) adaptive retention algorithm calculating optimal recall intervals.
                  </p>
                </div>
                <Link
                  href="/learn"
                  className="text-xs font-semibold text-[#DF6951] hover:underline"
                >
                  Explore Course Syllabi →
                </Link>
              </div>

              {revisions.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <p className="font-sans text-xs text-[#5E6282] max-w-md mx-auto">
                    No active spaced revisions scheduled yet. Open any concept lesson under{' '}
                    <Link href="/learn" className="text-[#1E3A8A] underline">
                      Learn
                    </Link>{' '}
                    and submit your recall quality rating to trigger automated SM-2 spaced repetition tracking.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Curriculum Node & Lesson</th>
                        <th className="pb-3 font-semibold">Repetition Stage</th>
                        <th className="pb-3 font-semibold">Interval</th>
                        <th className="pb-3 font-semibold">Next Review</th>
                        <th className="pb-3 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {revisions.map((rev) => {
                        const isDue = new Date(rev.next_review_at) <= new Date();
                        const lessonPath = rev.course_node?.path
                          ? `/learn/${rev.course_node.path}`
                          : '/learn';

                        return (
                          <tr key={rev.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3.5">
                              <div className="space-y-0.5">
                                <div className="font-mono text-[10px] text-slate-400">
                                  {rev.course_node?.serial_number || 'Lesson'}
                                </div>
                                <div className="font-medium text-[#181E4B]">
                                  {rev.lesson?.title || rev.course_node?.title || 'Concept Lesson'}
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5">
                              <span className="font-mono text-xs text-[#181E4B]">
                                Stage {rev.repetition_number}
                              </span>
                            </td>
                            <td className="py-3.5 text-slate-500 font-mono text-xs">
                              {rev.interval_days} day{rev.interval_days === 1 ? '' : 's'}
                            </td>
                            <td className="py-3.5">
                              <span
                                className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  isDue
                                    ? 'bg-rose-50 text-rose-700'
                                    : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {isDue
                                  ? 'Due for Revision'
                                  : new Date(rev.next_review_at).toLocaleDateString()}
                              </span>
                            </td>
                            <td className="py-3.5 text-right">
                              <Link
                                href={lessonPath}
                                className="font-sans text-xs text-[#1E3A8A] hover:underline font-semibold"
                              >
                                Review Now →
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PROFILE INFORMATION */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-10 shadow-xs max-w-2xl">
            <div className="mb-6">
              <h2 className="font-serif text-2xl font-bold text-[#181E4B]">Candidate Profile</h2>
              <p className="font-sans text-xs text-[#5E6282] mt-1">
                Update your public candidate credentials and profile presentation.
              </p>
            </div>

            {profileSuccess && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs font-medium text-emerald-700 border border-emerald-100">
                <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                <span>{profileSuccess}</span>
              </div>
            )}

            {profileError && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700 border border-red-100">
                <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                <span>{profileError}</span>
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-sans text-[#181E4B] focus:bg-white focus:border-[#DF6951] outline-none focus:outline-hidden focus:ring-0 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 font-sans text-xs">
                    @
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase())}
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-8 pr-3.5 py-2.5 text-sm font-sans text-[#181E4B] focus:bg-white focus:border-[#DF6951] outline-none focus:outline-hidden focus:ring-0 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-1.5">
                  Registered Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={email || ''}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-sans text-slate-500 cursor-not-allowed"
                />
                <span className="text-[11px] text-slate-400 font-sans mt-1 block">
                  Email modifications require security re-verification.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-1.5">
                  Avatar Image URL
                </label>
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-sans text-[#181E4B] focus:bg-white focus:border-[#DF6951] outline-none focus:outline-hidden focus:ring-0 transition-colors"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-6 py-2.5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? 'Saving...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: SECURITY & MFA */}
        {activeTab === 'security' && (
          <div className="space-y-8 max-w-3xl">
            {/* Multi-Factor Authentication Section */}
            <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-10 shadow-xs">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF6951] mb-1">
                    Multi-Factor Authentication (MFA)
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[#181E4B]">
                    Two-Step Verification
                  </h2>
                  <p className="font-sans text-xs text-[#5E6282] mt-1">
                    Protect your candidate assessment dossier using an Authenticator app (TOTP).
                  </p>
                </div>
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    isMfaActive
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      : 'bg-amber-50 text-amber-700 border border-amber-100'
                  }`}
                >
                  {isMfaActive ? 'MFA Active' : 'MFA Disabled'}
                </span>
              </div>

              {mfaSuccess && (
                <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs font-medium text-emerald-700 border border-emerald-100">
                  <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                  <span>{mfaSuccess}</span>
                </div>
              )}

              {mfaError && (
                <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700 border border-red-100">
                  <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                  <span>{mfaError}</span>
                </div>
              )}

              {isMfaActive ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <Shield size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-sans text-sm font-semibold text-[#181E4B]">
                          TOTP Authenticator App Active
                        </div>
                        <div className="font-sans text-xs text-slate-500">
                          Google Authenticator, 1Password, Authy or Apple Keychain
                        </div>
                      </div>
                    </div>
                    {mfaFactors[0] && (
                      <button
                        type="button"
                        onClick={() => handleUnenrollMfa(mfaFactors[0]!.id)}
                        disabled={mfaLoading}
                        className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-sans text-xs font-semibold cursor-pointer"
                      >
                        Disable MFA
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {!mfaQrCode ? (
                    <div>
                      <p className="font-sans text-xs text-[#5E6282] mb-4">
                        Add an extra layer of defense against credential stuffing and brute-force attacks by pairing an authenticator app.
                      </p>
                      <button
                        type="button"
                        onClick={handleEnrollMfa}
                        disabled={mfaLoading}
                        className="px-5 py-2.5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {mfaLoading ? 'Configuring Factor...' : 'Enable Two-Factor Authentication'}
                      </button>
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-6 animate-in fade-in duration-200">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#181E4B]">
                          Scan QR Code with Authenticator
                        </h3>
                        <p className="font-sans text-xs text-slate-500 mt-0.5">
                          Open Google Authenticator, 1Password, or Authy on your device and scan this code.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        {/* QR Code SVG / Image */}
                        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={mfaQrCode}
                            alt="MFA QR Code"
                            className="h-44 w-44 object-contain"
                          />
                        </div>

                        <div className="space-y-3 font-sans text-xs">
                          <div className="text-slate-500 font-medium">Or enter setup key manually:</div>
                          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-slate-200 font-mono text-xs text-slate-700">
                            <span>{mfaSecret}</span>
                            <button
                              type="button"
                              onClick={() => {
                                if (mfaSecret) {
                                  navigator.clipboard.writeText(mfaSecret);
                                  setCopiedSecret(true);
                                  setTimeout(() => setCopiedSecret(false), 2000);
                                }
                              }}
                              className="text-slate-400 hover:text-[#181E4B] transition-colors"
                              aria-label="Copy MFA Secret"
                            >
                              {copiedSecret ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                            </button>
                          </div>
                          <span className="text-[11px] text-slate-400 block">
                            Type: Time-based One-Time Password (TOTP) • 6 digits
                          </span>
                        </div>
                      </div>

                      <form onSubmit={handleVerifyMfa} className="space-y-3 pt-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B]">
                          Enter 6-Digit Code from App
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="text"
                            maxLength={6}
                            required
                            placeholder="000000"
                            value={mfaVerificationCode}
                            onChange={(e) => setMfaVerificationCode(e.target.value.replace(/\D/g, ''))}
                            className="w-36 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-center font-mono text-lg font-bold tracking-widest text-[#181E4B] focus:border-[#DF6951] focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={mfaLoading || mfaVerificationCode.length !== 6}
                            className="px-5 py-2.5 rounded-xl bg-[#DF6951] hover:bg-[#c95842] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                          >
                            {mfaLoading ? 'Verifying...' : 'Confirm & Enable'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setMfaQrCode(null);
                              setMfaSecret(null);
                            }}
                            className="px-4 py-2.5 rounded-xl text-slate-500 hover:bg-slate-200/50 font-sans text-xs font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Change Password Section */}
            <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-10 shadow-xs">
              <div className="mb-6">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF6951] mb-1">
                  Access Credential
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#181E4B]">Change Password</h2>
                <p className="font-sans text-xs text-[#5E6282] mt-1">
                  Updating your password invalidates stale sessions across other devices.
                </p>
              </div>

              {securitySuccess && (
                <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs font-medium text-emerald-700 border border-emerald-100">
                  <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                  <span>{securitySuccess}</span>
                </div>
              )}

              {securityError && (
                <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700 border border-red-100">
                  <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                  <span>{securityError}</span>
                </div>
              )}

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-3.5 pr-10 py-2.5 text-sm font-sans text-[#181E4B] focus:bg-white focus:border-[#DF6951] outline-none focus:outline-hidden focus:ring-0 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-[#181E4B]"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-1.5">
                    Confirm New Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-sans text-[#181E4B] focus:bg-white focus:border-[#DF6951] outline-none focus:outline-hidden focus:ring-0 transition-colors"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="px-6 py-2.5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isPending ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 4: PREFERENCES */}
        {activeTab === 'preferences' && (
          <div className="bg-white rounded-[24px] border border-black/[0.04] p-6 sm:p-10 shadow-xs max-w-2xl">
            <div className="mb-6">
              <h2 className="font-serif text-2xl font-bold text-[#181E4B]">System Preferences</h2>
              <p className="font-sans text-xs text-[#5E6282] mt-1">
                Configure notifications, display theme, and accessibility controls.
              </p>
            </div>

            {prefSuccess && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs font-medium text-emerald-700 border border-emerald-100">
                <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                <span>{prefSuccess}</span>
              </div>
            )}

            {prefError && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700 border border-red-100">
                <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                <span>{prefError}</span>
              </div>
            )}

            <form onSubmit={handlePreferencesSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#181E4B] mb-2">
                  Display Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['light', 'dark', 'system'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTheme(t)}
                      className={`p-3 rounded-xl border text-center font-sans text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        theme === t
                          ? 'border-[#181E4B] bg-[#181E4B] text-white'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#181E4B]">
                  Notification Channels
                </div>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifEmail}
                    onChange={(e) => setNotifEmail(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#DF6951] focus:ring-[#DF6951]"
                  />
                  <div>
                    <div className="font-sans text-xs font-semibold text-[#181E4B]">Email Notifications</div>
                    <div className="font-sans text-[11px] text-slate-500">Security digests and account alerts</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifReminders}
                    onChange={(e) => setNotifReminders(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#DF6951] focus:ring-[#DF6951]"
                  />
                  <div>
                    <div className="font-sans text-xs font-semibold text-[#181E4B]">Practice Reminders</div>
                    <div className="font-sans text-[11px] text-slate-500">Daily examination track reminders</div>
                  </div>
                </label>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#181E4B]">
                  Accessibility Standards
                </div>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={accReduceMotion}
                    onChange={(e) => setAccReduceMotion(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#DF6951] focus:ring-[#DF6951]"
                  />
                  <div>
                    <div className="font-sans text-xs font-semibold text-[#181E4B]">Reduce Motion</div>
                    <div className="font-sans text-[11px] text-slate-500">Disable smooth GSAP animations and transitions</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={accHighContrast}
                    onChange={(e) => setAccHighContrast(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#DF6951] focus:ring-[#DF6951]"
                  />
                  <div>
                    <div className="font-sans text-xs font-semibold text-[#181E4B]">High Contrast</div>
                    <div className="font-sans text-[11px] text-slate-500">Increase visual borders and font weights</div>
                  </div>
                </label>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-6 py-2.5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? 'Saving...' : 'Save Preferences'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
