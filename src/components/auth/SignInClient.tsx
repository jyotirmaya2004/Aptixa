'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Inter } from 'next/font/google';
import { signInAction } from '@/lib/auth/actions';
import { createClient } from '@/lib/supabase/client';
import { FloatingInput } from '@/components/auth/FloatingInput';
import { Eye, EyeOff, Lock, Mail, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export function SignInClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/profile';
  const urlError = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(urlError || null);
  const [isPending, startTransition] = useTransition();
  const [isGooglePending, setIsGooglePending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    startTransition(async () => {
      const res = await signInAction({
        email,
        password,
        rememberMe,
      });

      if (!res.success) {
        setErrorMessage(res.error || 'Authentication failed.');
      } else {
        router.push(redirectPath);
        router.refresh();
      }
    });
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsGooglePending(true);
      setErrorMessage(null);
      const supabase = createClient();
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(redirectPath)}`,
        },
      });
      if (error) {
        setErrorMessage(error.message);
        setIsGooglePending(false);
      } else if (data?.url) {
        window.location.assign(data.url);
      }
    } catch {
      setErrorMessage('Google authentication could not be initiated.');
      setIsGooglePending(false);
    }
  };

  return (
    <div className={`${inter.className} min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8`}>
      <div className="w-full max-w-[420px]">
        {/* Auth Panel (same background as theme #F8F9FF, zero card border/shadow) */}
        <div className="bg-[#F8F9FF] p-8 sm:p-9">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-[#181E4B]">
              Welcome back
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

          {/* Professional Google Sign-In */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isPending || isGooglePending}
            className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 text-sm font-medium text-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
            <span>{isGooglePending ? 'Connecting...' : 'Sign in with Google'}</span>
          </button>

          {/* Clean 'or' Spacer */}
          <div className="my-5 flex justify-center">
            <span className="text-xs text-slate-400 font-medium lowercase">
              or
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Address */}
            <FloatingInput
              id="signin-email"
              label="Email Address"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={18} />}
            />

            {/* Password */}
            <FloatingInput
              id="signin-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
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

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border border-slate-300 bg-white text-[#DF6951] focus:ring-0 cursor-pointer"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-xs font-medium text-slate-600 cursor-pointer select-none"
                >
                  Remember me
                </label>
              </div>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#DF6951] hover:text-[#c4533d] transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Primary Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending || isGooglePending}
                className="group relative flex h-12 w-full items-center justify-center rounded-xl bg-[#181E4B] hover:bg-[#0F172A] active:bg-[#0A0F1D] text-sm font-semibold text-white transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {isPending && (
                  <Loader2
                    size={18}
                    className="absolute left-4 animate-spin text-white/70"
                    aria-hidden="true"
                  />
                )}
                <span>{isPending ? 'Signing in...' : 'Sign in'}</span>
                <ArrowRight
                  size={16}
                  className="absolute right-4 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </button>
            </div>
          </form>
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link
            href="/register"
            className="font-semibold text-[#DF6951] hover:text-[#c4533d] transition-colors"
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
