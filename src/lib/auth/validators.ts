import { z } from 'zod';

export interface PasswordStrengthReport {
  score: number; // 0 to 4
  label: 'Very Weak' | 'Weak' | 'Fair' | 'Strong';
  percentage: number;
  checks: {
    minLength: boolean;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
  };
}

/**
 * Evaluates password strength against industry cybersecurity standards.
 */
export function evaluatePasswordStrength(password: string): PasswordStrengthReport {
  const checks = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  let passedCount = 0;
  if (checks.minLength) passedCount++;
  if (checks.hasUppercase) passedCount++;
  if (checks.hasLowercase) passedCount++;
  if (checks.hasNumber) passedCount++;
  if (checks.hasSpecial) passedCount++;

  let score = 0;
  let label: PasswordStrengthReport['label'] = 'Very Weak';

  if (passedCount <= 2) {
    score = 1;
    label = 'Weak';
  } else if (passedCount <= 3) {
    score = 2;
    label = 'Fair';
  } else if (passedCount === 4) {
    score = 3;
    label = 'Fair';
  } else if (passedCount === 5) {
    score = 4;
    label = 'Strong';
  }

  const percentage = Math.min(100, Math.round((passedCount / 5) * 100));

  return {
    score,
    label,
    percentage,
    checks,
  };
}

// Password schema enforcing complexity
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters in length.')
  .max(128, 'Password must not exceed 128 characters.')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter.')
  .regex(/[0-9]/, 'Password must contain at least one numeric digit.')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character.');

export const SignUpSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must contain at least 2 characters.')
    .max(100, 'Full name cannot exceed 100 characters.')
    .regex(/^[a-zA-Z\s.'-]+$/, 'Full name contains invalid characters.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(255, 'Email cannot exceed 255 characters.'),
  password: passwordSchema,
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,30}$/, 'Username must be 3-30 characters (letters, numbers, underscores only).')
    .optional()
    .or(z.literal('')),
});

export type SignUpInput = z.infer<typeof SignUpSchema>;

export const SignInSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.'),
  password: z
    .string()
    .min(1, 'Password is required.'),
  rememberMe: z.boolean().optional().default(false),
});

export type SignInInput = z.infer<typeof SignInSchema>;

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.'),
});

export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;

export const ResetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your new password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;

export const ProfileUpdateSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must contain at least 2 characters.')
    .max(100, 'Full name cannot exceed 100 characters.')
    .regex(/^[a-zA-Z\s.'-]+$/, 'Full name contains invalid characters.'),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,30}$/, 'Username must be 3-30 characters (letters, numbers, underscores only).')
    .optional()
    .or(z.literal('')),
  avatarUrl: z.string().url('Avatar must be a valid URL.').optional().or(z.literal('')),
});

export type ProfileUpdateInput = z.infer<typeof ProfileUpdateSchema>;

export const PreferencesUpdateSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).default('light'),
  language: z.string().default('en'),
  notificationPreferences: z.object({
    email: z.boolean(),
    quiz_reminders: z.boolean(),
    product_updates: z.boolean(),
  }),
  accessibilityPreferences: z.object({
    reduce_motion: z.boolean(),
    high_contrast: z.boolean(),
    large_text: z.boolean(),
  }),
});

export type PreferencesUpdateInput = z.infer<typeof PreferencesUpdateSchema>;
