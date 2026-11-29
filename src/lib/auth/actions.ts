'use server';

import { headers } from 'next/headers';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { env } from '@/lib/env';
import {
  SignUpSchema,
  SignInSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  ProfileUpdateSchema,
  PreferencesUpdateSchema,
  type SignUpInput,
  type SignInInput,
  type ForgotPasswordInput,
  type ResetPasswordInput,
  type ProfileUpdateInput,
  type PreferencesUpdateInput,
} from '@/lib/auth/validators';
import {
  checkLoginRateLimit,
  checkRegisterRateLimit,
  checkPasswordResetRateLimit,
  clearRateLimit,
} from '@/lib/auth/rate-limit';
import { logSecurityAudit } from '@/lib/auth/audit';
import type { UserProfile, UserPreferences, UserLearningProgress, UserQuizAttempt, UserRevisionItem } from '@/types/user';

async function getRequestMetadata() {
  const headerList = await headers();
  const forwarded = headerList.get('x-forwarded-for');
  const ipAddress = forwarded ? forwarded.split(',')[0]?.trim() || '127.0.0.1' : headerList.get('x-real-ip') || '127.0.0.1';
  const userAgent = headerList.get('user-agent') || 'unknown';
  return { ipAddress, userAgent };
}

/**
 * Register a new candidate account.
 */
export async function signUpAction(data: SignUpInput) {
  const { ipAddress, userAgent } = await getRequestMetadata();

  // 1. Rate Limiting Check
  const rateLimit = checkRegisterRateLimit(ipAddress);
  if (!rateLimit.allowed) {
    return {
      success: false,
      error: `Too many registration attempts. Please wait ${rateLimit.resetInSeconds} seconds before trying again.`,
    };
  }

  // 2. Strict Input Validation
  const validation = SignUpSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.issues[0]?.message || 'Invalid input data.',
    };
  }

  const { fullName, email, password, username } = validation.data;
  const supabase = await createServerSupabaseClient();

  // 3. Register with Supabase Auth
  const siteUrl = env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback`,
      data: {
        full_name: fullName,
        username: username || undefined,
      },
    },
  });

  if (authError) {
    await logSecurityAudit({
      eventType: 'register_failed',
      eventStatus: 'failure',
      ipAddress,
      userAgent,
      metadata: { reason: authError.message, emailDomain: email.split('@')[1] },
    });

    // Provide safe, user-friendly error without leaking sensitive system details
    if (authError.message.toLowerCase().includes('already registered')) {
      return {
        success: false,
        error: 'An account with this email address already exists. Please sign in or reset your password.',
      };
    }

    return {
      success: false,
      error: authError.message || 'Registration failed. Please verify your details.',
    };
  }

  const userId = authData.user?.id;

  // 4. Record Successful Security Audit
  await logSecurityAudit({
    actorUserId: userId,
    targetUserId: userId,
    eventType: 'register_success',
    eventStatus: 'success',
    ipAddress,
    userAgent,
    metadata: { usernameProvided: Boolean(username) },
  });

  // Check if email confirmation is required
  const emailConfirmationRequired =
    authData.user && (!authData.session || (authData.user.identities && authData.user.identities.length === 0));

  return {
    success: true,
    emailConfirmationRequired,
    message: emailConfirmationRequired
      ? 'Account created successfully. Please check your email to verify your address.'
      : 'Account created successfully. Welcome to Aptixa.',
  };
}

/**
 * Sign in existing user with email and password.
 */
export async function signInAction(data: SignInInput) {
  const { ipAddress, userAgent } = await getRequestMetadata();

  // 1. Rate Limiting Check (keyed by IP + email to stop brute-force & credential stuffing)
  const rateLimitKey = `${ipAddress}:${data.email.toLowerCase()}`;
  const rateLimit = checkLoginRateLimit(rateLimitKey);
  if (!rateLimit.allowed) {
    await logSecurityAudit({
      eventType: 'login_rate_limited',
      eventStatus: 'warning',
      ipAddress,
      userAgent,
      metadata: { emailDomain: data.email.split('@')[1] },
    });

    return {
      success: false,
      error: `Too many sign-in attempts. Please wait ${rateLimit.resetInSeconds} seconds before attempting again.`,
    };
  }

  // 2. Strict Input Validation
  const validation = SignInSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      error: 'Please enter a valid email address and password.',
    };
  }

  const { email, password } = validation.data;
  const supabase = await createServerSupabaseClient();

  // 3. Authenticate with Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) {
    await logSecurityAudit({
      eventType: 'login_failed',
      eventStatus: 'failure',
      ipAddress,
      userAgent,
      metadata: { reason: authError.message, emailDomain: email.split('@')[1] },
    });

    if (authError.message.toLowerCase().includes('email not confirmed')) {
      return {
        success: false,
        error: 'Please verify your email address before signing in. Check your inbox for the confirmation link.',
        needsEmailVerification: true,
      };
    }

    // Generic error message to prevent account enumeration attacks
    return {
      success: false,
      error: 'Invalid email or password. Please try again.',
    };
  }

  const userId = authData.user?.id;

  // Clear rate limit on successful authentication
  clearRateLimit(`login:${rateLimitKey}`);

  // 4. Update last_active_at timestamp in profiles (non-blocking)
  if (userId) {
    try {
      const admin = createAdminClient();
      await admin
        .from('profiles')
        .update({ last_active_at: new Date().toISOString() })
        .eq('id', userId);

      // Record session metadata
      await admin.from('user_sessions').insert({
        user_id: userId,
        user_agent: userAgent.substring(0, 255),
        last_active_at: new Date().toISOString(),
      });
    } catch {
      // Non-critical session telemetry failure should not block sign-in
    }
  }

  // 5. Security Audit Log
  await logSecurityAudit({
    actorUserId: userId,
    targetUserId: userId,
    eventType: 'login_success',
    eventStatus: 'success',
    ipAddress,
    userAgent,
    metadata: { rememberMe: Boolean(data.rememberMe) },
  });

  return {
    success: true,
    user: {
      id: authData.user?.id,
      email: authData.user?.email,
    },
  };
}

/**
 * Sign out current user.
 */
export async function signOutAction() {
  const { ipAddress, userAgent } = await getRequestMetadata();
  const supabase = await createServerSupabaseClient();
  const { data: userData } = await supabase.auth.getUser();

  if (userData?.user) {
    await logSecurityAudit({
      actorUserId: userData.user.id,
      targetUserId: userData.user.id,
      eventType: 'logout',
      eventStatus: 'success',
      ipAddress,
      userAgent,
    });
  }

  await supabase.auth.signOut();

  return { success: true };
}

/**
 * Request password recovery email.
 * Always returns a generic success message to prevent user enumeration.
 */
export async function requestPasswordResetAction(data: ForgotPasswordInput) {
  const { ipAddress, userAgent } = await getRequestMetadata();

  const rateLimit = checkPasswordResetRateLimit(ipAddress);
  if (!rateLimit.allowed) {
    return {
      success: false,
      error: `Too many reset requests. Please wait ${rateLimit.resetInSeconds} seconds before requesting again.`,
    };
  }

  const validation = ForgotPasswordSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      error: 'Please enter a valid email address.',
    };
  }

  const { email } = validation.data;
  const supabase = await createServerSupabaseClient();
  const siteUrl = env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/reset-password`,
  });

  await logSecurityAudit({
    eventType: 'password_reset_requested',
    eventStatus: 'success',
    ipAddress,
    userAgent,
    metadata: { emailDomain: email.split('@')[1] },
  });

  // Always return identical message regardless of account existence
  return {
    success: true,
    message: 'If an account exists with that email address, password reset instructions have been sent.',
  };
}

/**
 * Update user password after recovery link verification or from profile.
 */
export async function updatePasswordAction(data: ResetPasswordInput) {
  const { ipAddress, userAgent } = await getRequestMetadata();
  const validation = ResetPasswordSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.issues[0]?.message || 'Invalid password format.',
    };
  }

  const supabase = await createServerSupabaseClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData?.user) {
    return {
      success: false,
      error: 'Your session has expired. Please request a new recovery link.',
    };
  }

  const { error: updateError } = await supabase.auth.updateUser({
    password: validation.data.password,
  });

  if (updateError) {
    await logSecurityAudit({
      actorUserId: userData.user.id,
      targetUserId: userData.user.id,
      eventType: 'password_update_failed',
      eventStatus: 'failure',
      ipAddress,
      userAgent,
      metadata: { reason: updateError.message },
    });

    return {
      success: false,
      error: updateError.message || 'Failed to update password.',
    };
  }

  await logSecurityAudit({
    actorUserId: userData.user.id,
    targetUserId: userData.user.id,
    eventType: 'password_updated_success',
    eventStatus: 'success',
    ipAddress,
    userAgent,
  });

  return {
    success: true,
    message: 'Password successfully updated. You may now sign in with your new credential.',
  };
}

/**
 * Fetch current authenticated user's profile and preferences.
 */
export async function getCurrentUserProfile(): Promise<{
  user: UserProfile | null;
  preferences: UserPreferences | null;
  email: string | null;
} | null> {
  const supabase = await createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData?.user) {
    return null;
  }

  const userId = authData.user.id;
  const admin = createAdminClient();

  const [profileRes, prefRes] = await Promise.all([
    admin.from('profiles').select('*').eq('id', userId).single(),
    admin.from('user_preferences').select('*').eq('user_id', userId).single(),
  ]);

  return {
    user: profileRes.data as UserProfile | null,
    preferences: prefRes.data as UserPreferences | null,
    email: authData.user.email || null,
  };
}

/**
 * Update candidate profile information.
 */
export async function updateUserProfileAction(data: ProfileUpdateInput) {
  const { ipAddress, userAgent } = await getRequestMetadata();
  const validation = ProfileUpdateSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.issues[0]?.message || 'Invalid profile information.',
    };
  }

  const supabase = await createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData?.user) {
    return { success: false, error: 'Unauthorized.' };
  }

  const userId = authData.user.id;
  const { fullName, username, avatarUrl } = validation.data;

  // Check username uniqueness if changed
  if (username) {
    const admin = createAdminClient();
    const { data: existingUser } = await admin
      .from('profiles')
      .select('id')
      .eq('username', username)
      .neq('id', userId)
      .single();

    if (existingUser) {
      return {
        success: false,
        error: 'This username is already taken. Please choose another.',
      };
    }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: fullName,
      username: username || null,
      avatar_url: avatarUrl || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);

  if (error) {
    return { success: false, error: error.message };
  }

  await logSecurityAudit({
    actorUserId: userId,
    targetUserId: userId,
    eventType: 'profile_updated',
    eventStatus: 'success',
    ipAddress,
    userAgent,
  });

  return { success: true, message: 'Profile updated successfully.' };
}

/**
 * Update candidate preferences.
 */
export async function updateUserPreferencesAction(data: PreferencesUpdateInput) {
  const validation = PreferencesUpdateSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: 'Invalid preferences payload.' };
  }

  const supabase = await createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData?.user) {
    return { success: false, error: 'Unauthorized.' };
  }

  const userId = authData.user.id;
  const { theme, language, notificationPreferences, accessibilityPreferences } = validation.data;

  const { error } = await supabase
    .from('user_preferences')
    .upsert(
      {
        user_id: userId,
        theme,
        language,
        notification_preferences: notificationPreferences,
        accessibility_preferences: accessibilityPreferences,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, message: 'Preferences updated successfully.' };
}

/**
 * Securely records completed quiz attempt and updates learning progress.
 */
export async function recordUserQuizAttemptAction(params: {
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  timeTaken: number;
  topicId?: string;
  subjectId?: string;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData?.user) {
    // Unauthenticated user - silent success since guest attempts aren't persisted to DB
    return { success: true, guest: true };
  }

  const userId = authData.user.id;

  // 1. Insert into user_quiz_attempts
  const { error: attemptError } = await supabase.from('user_quiz_attempts').insert({
    user_id: userId,
    quiz_id: params.quizId,
    quiz_title: params.quizTitle,
    score: params.score,
    total_questions: params.totalQuestions,
    correct_answers: params.correctAnswers,
    incorrect_answers: params.incorrectAnswers,
    started_at: new Date(Date.now() - params.timeTaken * 1000).toISOString(),
    completed_at: new Date().toISOString(),
    time_taken: params.timeTaken,
  });

  if (attemptError) {
    console.warn('[QuizAttempt] Failed to record quiz attempt:', attemptError.message);
  }

  // 2. Insert user_activity
  await supabase.from('user_activity').insert({
    user_id: userId,
    activity_type: 'quiz_completed',
    resource_type: 'quiz',
    resource_id: params.quizId,
    created_at: new Date().toISOString(),
  });

  // 3. Update user_learning_progress if topic/subject is provided
  if (params.topicId) {
    const { data: existingProgress } = await supabase
      .from('user_learning_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('topic_id', params.topicId)
      .single();

    const attempted = (existingProgress?.questions_attempted || 0) + params.totalQuestions;
    const correct = (existingProgress?.correct_answers || 0) + params.correctAnswers;
    const incorrect = (existingProgress?.incorrect_answers || 0) + params.incorrectAnswers;
    const completionPct = attempted > 0 ? Math.min(100, Math.round((correct / attempted) * 100)) : 0;

    await supabase.from('user_learning_progress').upsert(
      {
        user_id: userId,
        topic_id: params.topicId,
        subject_id: params.subjectId || null,
        questions_attempted: attempted,
        correct_answers: correct,
        incorrect_answers: incorrect,
        completion_percentage: completionPct,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,topic_id' }
    );
  }

  return { success: true, guest: false };
}

/**
 * Fetch candidate's quiz history, learning analytics, and spaced repetition revisions.
 */
export async function getUserAnalyticsData(): Promise<{
  attempts: UserQuizAttempt[];
  progress: UserLearningProgress[];
  revisions: UserRevisionItem[];
}> {
  const supabase = await createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData?.user) {
    return { attempts: [], progress: [], revisions: [] };
  }

  const userId = authData.user.id;

  const [attemptsRes, progressRes, revisionsRes] = await Promise.all([
    supabase
      .from('user_quiz_attempts')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })
      .limit(10),
    supabase
      .from('user_learning_progress')
      .select('*, topic:topics(name, description), subject:subjects(name, slug)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(10),
    supabase
      .from('student_revision_schedule')
      .select('*, lesson:lessons(title, slug), course_node:course_nodes(title, serial_number, path)')
      .eq('user_id', userId)
      .order('next_review_at', { ascending: true })
      .limit(10),
  ]);

  return {
    attempts: (attemptsRes.data as UserQuizAttempt[]) || [],
    progress: (progressRes.data as UserLearningProgress[]) || [],
    revisions: (revisionsRes.data as unknown as UserRevisionItem[]) || [],
  };
}
