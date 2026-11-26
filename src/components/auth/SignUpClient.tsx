'use client';

import React, { useState, useTransition, useMemo } from 'react';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { signUpAction } from '@/lib/auth/actions';
import { createClient } from '@/lib/supabase/client';
import { evaluatePasswordStrength } from '@/lib/auth/validators';
import { FloatingInput } from '@/components/auth/FloatingInput';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  AtSign,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export function SignUpClient() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    emailConfirmationRequired?: boolean;
    message: string;
  } | null>(null);

  const [isPending, startTransition] = useTransition();
  const [isGooglePending, setIsGooglePending] = useState(false);

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleGoogleSignUp = async () => {
    try {
      setIsGooglePending(true);
      setErrorMessage(null);
      const supabase = createClient();
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${origin}/auth/callback?next=/profile`,
        },
      });
      if (error) {
        setErrorMessage(error.message);
        setIsGooglePending(false);
      }
    } catch {
      setErrorMessage('Google authentication could not be initiated.');
      setIsGooglePending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setErrorMessage('Please complete all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    if (strength.score < 3) {
      setErrorMessage('Please create a stronger password (min 8 chars, uppercase, lowercase, number, symbol).');
      return;
    }

    startTransition(async () => {
      const res = await signUpAction({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        username: username.trim() || undefined,
      });

      if (!res.success) {
        setErrorMessage(res.error || 'Registration failed.');
      } else {
        setSuccessInfo({
          emailConfirmationRequired: Boolean(res.emailConfirmationRequired),
          message: res.message || 'Account created successfully.',
        });
      }
    });
  };

  const getStrengthBarColor = () => {
    if (strength.score <= 1) return 'bg-red-500';
    if (strength.score === 2) return 'bg-amber-500';
    if (strength.score === 3) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  return (
    <div className={`${inter.className} min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8`}>
      <div className="w-full max-w-[420px]">
        {/* Auth Panel (same background as theme #F8F9FF, zero container border/shadow) */}
        <div className="bg-[#F8F9FF] p-8 sm:p-9">
          {successInfo ? (
            <div className="text-center py-4 space-y-4">
              <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[#181E4B]">
                {successInfo.emailConfirmationRequired ? 'Check Your Inbox' : 'Account Ready'}
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                {successInfo.message}
              </p>
              <div className="pt-2">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Proceed to Sign In</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-[#181E4B]">
                  Create an account
                </h1>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Google Sign-Up */}
              <button
                type="button"
                onClick={handleGoogleSignUp}
                disabled={isPending || isGooglePending}
                className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 text-sm font-medium text-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mb-5"
              >
                {isGooglePending ? (
                  <Loader2 size={18} className="animate-spin text-slate-400" aria-hidden="true" />
                ) : (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                )}
                <span>{isGooglePending ? 'Connecting...' : 'Sign up with Google'}</span>
              </button>

              {/* Clean 'or' Spacer */}
              <div className="my-5 flex justify-center">
                <span className="text-xs text-slate-400 font-medium lowercase">
                  or register with email
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <FloatingInput
                  id="signup-name"
                  label="Full Name"
                  requiredMark
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  icon={<User size={18} />}
                />

                {/* Email Address */}
                <FloatingInput
                  id="signup-email"
                  label="Email Address"
                  requiredMark
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail size={18} />}
                />

                {/* Optional Username */}
                <FloatingInput
                  id="signup-username"
                  label="Username"
                  optionalTag="optional"
                  type="text"
                  name="username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase())}
                  icon={<AtSign size={18} />}
                />

                {/* Password with Single-Line Strength Validator */}
                <div>
                  <FloatingInput
                    id="signup-password"
                    label="Password"
                    requiredMark
                    type={showPassword ? 'text' : 'password'}
                    name="new-password"
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    icon={<Lock size={18} />}
                    rightAdornment={
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="form-toggle-btn absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff size={18} aria-hidden="true" />
                        ) : (
                          <Eye size={18} aria-hidden="true" />
                        )}
                      </button>
                    }
                  />

                  {/* Single Line Password Strength Validator */}
                  {password.length > 0 && (
                    <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${getStrengthBarColor()}`}
                            style={{ width: `${strength.percentage}%` }}
                          />
                        </div>
                        <span
                          className={`font-semibold text-[11px] ${
                            strength.score >= 4
                              ? 'text-emerald-600'
                              : strength.score >= 3
                                ? 'text-yellow-600'
                                : 'text-amber-600'
                          }`}
                        >
                          {strength.label}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 truncate text-right">
                        8+ chars, upper, lower, number & symbol
                      </span>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <FloatingInput
                    id="signup-confirm-password"
                    label="Confirm Password"
                    requiredMark
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirm-password"
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    icon={<Lock size={18} />}
                    rightAdornment={
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="form-toggle-btn absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} aria-hidden="true" />
                        ) : (
                          <Eye size={18} aria-hidden="true" />
                        )}
                      </button>
                    }
                  />
                  {confirmPassword.length > 0 && (
                    <p
                      className={`mt-1.5 text-[11px] font-medium ${
                        password === confirmPassword ? 'text-emerald-600' : 'text-red-500'
                      }`}
                    >
                      {password === confirmPassword ? 'Passwords match' : 'Do not match'}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="group relative flex h-12 w-full items-center justify-center rounded-xl bg-[#181E4B] hover:bg-[#0F172A] active:bg-[#0A0F1D] text-sm font-semibold text-white transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isPending && (
                      <Loader2
                        size={18}
                        className="absolute left-4 animate-spin text-white/70"
                        aria-hidden="true"
                      />
                    )}
                    <span>{isPending ? 'Creating account...' : 'Create account'}</span>
                    <ArrowRight
                      size={16}
                      className="absolute right-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-[#DF6951] hover:text-[#c4533d] transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
