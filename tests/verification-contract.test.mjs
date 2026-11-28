import test from 'node:test';
import assert from 'node:assert/strict';
import { validateVerificationContract } from '../scripts/verification-contract.mjs';

const secondary = (name, url) => ({
  kind: 'secondary', name, url, independent: true
});

test('keeps historical not_checked records with empty or omitted sources valid', () => {
  assert.deepEqual(validateVerificationContract({ status: 'not_checked', sources: [] }), []);
  assert.deepEqual(validateVerificationContract({ status: 'not_checked' }), []);
});

test('accepts cross_checked only with two distinct independent secondary sources', () => {
  const result = validateVerificationContract({
    status: 'cross_checked',
    sources: [
      secondary('Dictionary A', 'https://example.org/a'),
      secondary('Grammar B', 'https://example.net/b')
    ]
  });
  assert.deepEqual(result, []);
});

test('rejects cross_checked claims without two qualifying independent sources', () => {
  const result = validateVerificationContract({
    status: 'cross_checked',
    sources: [secondary('Dictionary A', 'https://example.org/a')]
  }, 'units[0].vocab[0].verification');
  assert.ok(result.some(item => item.severity === 'error' && item.code === 'VERIFICATION_EVIDENCE_INSUFFICIENT'));
  assert.equal(result[0].path, 'units[0].vocab[0].verification.sources');
});

test('does not count duplicate source locators twice', () => {
  const result = validateVerificationContract({
    status: 'cross_checked',
    sources: [
      secondary('Dictionary A', 'https://example.org/entry/'),
      secondary('Dictionary A copy', 'https://example.org/entry')
    ]
  });
  assert.ok(result.some(item => item.code === 'VERIFICATION_EVIDENCE_INSUFFICIENT'));
});

test('requires an identifiable primary source for verified_primary without assigning the status', () => {
  const missing = validateVerificationContract({ status: 'verified_primary', sources: [] });
  assert.ok(missing.some(item => item.severity === 'error' && item.code === 'VERIFICATION_PRIMARY_SOURCE_REQUIRED'));
  const valid = validateVerificationContract({
    status: 'verified_primary',
    sources: [{ kind: 'primary', name: 'Official dictionary', url: 'https://example.org/official' }]
  });
  assert.deepEqual(valid, []);
});

test('preserves unknown historical statuses as warnings rather than blocking legacy data', () => {
  const result = validateVerificationContract({ status: 'not_reviewed', sources: [] });
  assert.equal(result.length, 1);
  assert.equal(result[0].severity, 'warning');
  assert.equal(result[0].code, 'VERIFICATION_STATUS_UNKNOWN');
});

test('recognizes the legacy cross_checked_secondary alias but reports it for review', () => {
  const result = validateVerificationContract({
    status: 'cross_checked_secondary',
    sources: [
      secondary('Dictionary A', 'https://example.org/a'),
      secondary('Grammar B', 'https://example.net/b')
    ]
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].severity, 'warning');
  assert.equal(result[0].code, 'VERIFICATION_STATUS_LEGACY_ALIAS');
});

test('free-text historical source references remain readable but do not prove cross_checked', () => {
  const result = validateVerificationContract({
    status: 'cross_checked',
    sources: ['Dictionary A', 'Grammar B']
  });
  assert.ok(result.some(item => item.code === 'VERIFICATION_EVIDENCE_INSUFFICIENT'));
});
