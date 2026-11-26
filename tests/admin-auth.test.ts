import test from 'node:test';
import assert from 'node:assert/strict';
import {
  verifyAdminPassword,
  generateAdminSessionToken,
  validateAdminSessionToken,
  getAdminPassword,
} from '../src/lib/auth/admin';

test('Admin Auth - Password Verification', () => {
  const currentPassword = getAdminPassword();
  assert.ok(currentPassword.length > 0);

  // Correct password should pass
  assert.equal(verifyAdminPassword(currentPassword), true);

  // Incorrect passwords should fail
  assert.equal(verifyAdminPassword('wrong_password'), false);
  assert.equal(verifyAdminPassword(''), false);
  assert.equal(verifyAdminPassword('aptixa_wrong_2026'), false);
});

test('Admin Auth - Signed Session Token Lifecycle', () => {
  // Generate token
  const token = generateAdminSessionToken();
  assert.ok(token.includes('.'));

  // Valid token should validate successfully
  assert.equal(validateAdminSessionToken(token), true);

  // Tampered token should fail
  const tamperedToken = token.slice(0, -4) + 'abcd';
  assert.equal(validateAdminSessionToken(tamperedToken), false);

  // Malformed tokens should fail
  assert.equal(validateAdminSessionToken('not-a-token'), false);
  assert.equal(validateAdminSessionToken(''), false);
  assert.equal(validateAdminSessionToken(null), false);
  assert.equal(validateAdminSessionToken(undefined), false);

  // Expired token should fail
  const expiredTimestamp = Date.now() - 10000;
  const expiredToken = `${expiredTimestamp}.somesignature`;
  assert.equal(validateAdminSessionToken(expiredToken), false);
});
