'use client';

import React, { useState, useTransition, useMemo } from 'react';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { updatePasswordAction } from '@/lib/auth/actions';
import { evaluatePasswordStrength } from '@/lib/auth/validators';
import { FloatingInput } from '@/components/auth/FloatingInput';
import {
  Eye,
  EyeOff,
  Lock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export function ResetPasswordClient() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    if (strength.score < 3) {
      setErrorMessage('Password does not satisfy the cybersecurity complexity standard.');
      return;
    }

    startTransition(async () => {
      const res = await updatePasswordAction({
        password,
        confirmPassword,
      });

      if (!res.success) {
        setErrorMessage(res.error || 'Password update failed.');
      } else {
        setSuccess(true);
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
          {success ? (
            <div className="text-center py-4 space-y-4">
              <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[#181E4B]">
                Password updated
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Your credential has been successfully updated and previous sessions invalidated. You can now sign in.
              </p>
              <div className="pt-2">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#181E4B] hover:bg-[#0F172A] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Return to Sign In</span>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-[#181E4B]">
                  Set new password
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

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* New Password */}
                <div>
                  <FloatingInput
                    id="reset-new-password"
                    label="New Password"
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

                  {/* Single Line Strength Meter */}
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
                    id="reset-confirm-password"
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
                    <span>{isPending ? 'Updating password...' : 'Update password'}</span>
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
          Remember your password?{' '}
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
