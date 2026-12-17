import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEmail,
  validateZipCode,
  isServiceAreaZip,
  formatUSPhone,
  validateUSPhone,
} from './validation';

test('validates standard email formats and rejects malformed addresses', () => {
  assert.equal(validateEmail('sarah@austinhome.com'), true);
  assert.equal(validateEmail('  mike.jones+clean@gmail.com '), true);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validateEmail('missing@domain'), false);
  assert.equal(validateEmail(''), false);
});

test('validates 5-digit US ZIP codes and Austin metro coverage', () => {
  assert.equal(validateZipCode('78701'), true);
  assert.equal(validateZipCode('7870'), false);
  assert.equal(validateZipCode('ABCDE'), false);
  assert.equal(isServiceAreaZip('78704'), true);
  assert.equal(isServiceAreaZip('10001'), false);
});

test('formats and validates US phone numbers', () => {
  assert.equal(formatUSPhone('5551234567'), '(555) 123-4567');
  assert.equal(formatUSPhone('555-123'), '(555) 123');
  assert.equal(validateUSPhone('(555) 123-4567'), true);
  assert.equal(validateUSPhone('5551234567'), true);
  assert.equal(validateUSPhone('12345'), false);
});
