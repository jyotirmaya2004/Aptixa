import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SignUpSchema,
  SignInSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  evaluatePasswordStrength,
} from '../src/lib/auth/validators';
import {
  checkRateLimit,
  checkLoginRateLimit,
  checkRegisterRateLimit,
  checkPasswordResetRateLimit,
  hashIpAddress,
  clearRateLimit,
} from '../src/lib/auth/rate-limit';

test('Auth System - Password Strength Evaluator', () => {
  // Very weak password
  const weak1 = evaluatePasswordStrength('short');
  assert.equal(weak1.score <= 1, true);
  assert.equal(weak1.label, 'Weak');
  assert.equal(weak1.checks.minLength, false);

  // Moderate password (length + upper + lower)
  const moderate = evaluatePasswordStrength('Aptixa2026');
  assert.equal(moderate.score >= 2, true);
  assert.equal(moderate.checks.minLength, true);
  assert.equal(moderate.checks.hasUppercase, true);
  assert.equal(moderate.checks.hasLowercase, true);
  assert.equal(moderate.checks.hasNumber, true);
  assert.equal(moderate.checks.hasSpecial, false);

  // Strong password (all criteria satisfied)
  const strong = evaluatePasswordStrength('AptixaSecure#2026!');
  assert.equal(strong.score, 4);
  assert.equal(strong.label, 'Strong');
  assert.equal(strong.percentage, 100);
  assert.equal(strong.checks.minLength, true);
  assert.equal(strong.checks.hasUppercase, true);
  assert.equal(strong.checks.hasLowercase, true);
  assert.equal(strong.checks.hasNumber, true);
  assert.equal(strong.checks.hasSpecial, true);
});

test('Auth System - Zod Validation Schemas', () => {
  // Valid SignUp input
  const validSignUp = SignUpSchema.safeParse({
    fullName: 'Jyotirmaya Behera',
    email: 'jyotirmaya@university.edu',
    password: 'SecurePassword123!',
    username: 'jyotirmayabehera',
  });
  assert.equal(validSignUp.success, true);

  // Weak password rejected
  const weakPasswordSignUp = SignUpSchema.safeParse({
    fullName: 'Jyotirmaya Behera',
    email: 'jyotirmaya@university.edu',
    password: 'weak',
  });
  assert.equal(weakPasswordSignUp.success, false);

  // Malformed email rejected
  const invalidEmailSignUp = SignUpSchema.safeParse({
    fullName: 'Jyotirmaya Behera',
    email: 'not-an-email',
    password: 'SecurePassword123!',
  });
  assert.equal(invalidEmailSignUp.success, false);

  // Valid SignIn input
  const validSignIn = SignInSchema.safeParse({
    email: 'jyotirmaya@university.edu',
    password: 'SomePassword123!',
    rememberMe: true,
  });
  assert.equal(validSignIn.success, true);

  // Valid ForgotPassword input
  const validForgot = ForgotPasswordSchema.safeParse({
    email: 'jyotirmaya@university.edu',
  });
  assert.equal(validForgot.success, true);

  // Password confirmation matching in ResetPasswordSchema
  const matchingReset = ResetPasswordSchema.safeParse({
    password: 'SecurePassword123!',
    confirmPassword: 'SecurePassword123!',
  });
  assert.equal(matchingReset.success, true);

  const mismatchedReset = ResetPasswordSchema.safeParse({
    password: 'SecurePassword123!',
    confirmPassword: 'DifferentPassword456!',
  });
  assert.equal(mismatchedReset.success, false);
});

test('Auth System - Rate Limiting & Protection', () => {
  const testId = `test-client-${Date.now()}`;

  // Generic sliding window rate limiter
  const genericRes = checkRateLimit(`generic:${testId}`, 2, 60);
  assert.equal(genericRes.allowed, true);
  assert.equal(genericRes.remaining, 1);

  // First 5 login attempts should succeed
  for (let i = 0; i < 5; i++) {
    const res = checkLoginRateLimit(testId);
    assert.equal(res.allowed, true);
  }

  // 6th attempt must be rejected
  const blockedRes = checkLoginRateLimit(testId);
  assert.equal(blockedRes.allowed, false);
  assert.equal(blockedRes.remaining, 0);
  assert.ok(blockedRes.resetInSeconds > 0);

  // Test registration rate limiter (max 3)
  const regId = `reg-${Date.now()}`;
  assert.equal(checkRegisterRateLimit(regId).allowed, true);
  assert.equal(checkRegisterRateLimit(regId).allowed, true);
  assert.equal(checkRegisterRateLimit(regId).allowed, true);
  assert.equal(checkRegisterRateLimit(regId).allowed, false);

  // Test password reset rate limiter (max 3)
  const resetId = `reset-${Date.now()}`;
  assert.equal(checkPasswordResetRateLimit(resetId).allowed, true);
  assert.equal(checkPasswordResetRateLimit(resetId).allowed, true);
  assert.equal(checkPasswordResetRateLimit(resetId).allowed, true);
  assert.equal(checkPasswordResetRateLimit(resetId).allowed, false);

  // Clear rate limit and verify recovery
  clearRateLimit(`login:${testId}`);
  const clearedRes = checkLoginRateLimit(testId);
  assert.equal(clearedRes.allowed, true);
});

test('Auth System - IP Address Anonymization', () => {
  const ip1 = '192.168.1.100';
  const ip2 = '203.0.113.195';

  const hash1 = hashIpAddress(ip1);
  const hash2 = hashIpAddress(ip2);

  // Hash must not equal raw IP
  assert.notEqual(hash1, ip1);
  assert.notEqual(hash2, ip2);

  // Hash must be deterministic for same IP
  assert.equal(hashIpAddress(ip1), hash1);

  // Different IPs produce different hashes
  assert.notEqual(hash1, hash2);

  // Anonymous fallback
  assert.equal(hashIpAddress(null), 'anonymous');
});
