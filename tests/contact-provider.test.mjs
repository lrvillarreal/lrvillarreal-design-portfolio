import test from 'node:test';
import assert from 'node:assert/strict';
import {buildContactSubmission} from '../app/components/contact-provider.ts';
import {validateContact} from '../app/components/contact-rules.ts';

const id = '0123456789abcdef0123456789abcdef';
const origin = 'https://portfolio.example.com';
const payload = {name: 'Test visitor', email: 'visitor@example.com', message: 'Contact test'};
const form = (fields = {}) => {
  const data = new FormData();
  for (const [key, value] of Object.entries({...payload, ...fields})) data.set(key, value);
  return data;
};

test('uses the documented standard POST endpoint with a public identifier', () => {
  const submission = buildContactSubmission(id, payload, origin);
  assert.equal(submission.action, 'https://formsubmit.co/' + id);
  assert.equal(submission.action.includes('@'), false);
  assert.equal(submission.fields._replyto, payload.email);
  assert.equal(submission.fields.message, payload.message);
});
test('returns to an absolute production thank-you URL', () => {
  const {fields} = buildContactSubmission(id, payload, origin);
  assert.equal(fields._next, origin + '/contact/thanks');
  assert.equal(fields._url, origin + '/#contact');
});
test('preserves provider verification and does not introduce auto-replies or copies', () => {
  const {fields} = buildContactSubmission(id, payload, origin);
  for (const name of ['_captcha', '_cc', '_autoresponse']) assert.equal(name in fields, false);
});
test('rejects email addresses, path injection, and malformed form identifiers', () => {
  for (const value of ['owner@example.com', '../test', id + '?x=1', '', 'https://example.com']) {
    assert.throws(() => buildContactSubmission(value, payload, origin));
  }
});
test('rejects insecure, credentialed, or non-origin return URLs', () => {
  for (const value of ['http://portfolio.example.com', 'https://u:p@example.com', origin + '/other', origin + '?x=1', origin + '#test']) {
    assert.throws(() => buildContactSubmission(id, payload, value));
  }
});
test('trims valid input without changing visitor content', () => {
  assert.deepEqual(validateContact(form({name: ' Test visitor ', email: ' visitor@example.com ', message: ' Contact test '})), {ok: true, payload});
});
test('rejects invalid or excessive email input', () => {
  for (const email of ['', 'invalid', 'a@b', 'test@example.com\r\nBcc:other@example.com', 'a'.repeat(255) + '@example.com']) {
    assert.equal(validateContact(form({email})).ok, false);
  }
});
test('enforces name and message boundaries', () => {
  for (const fields of [{name: ''}, {name: ' '.repeat(10)}, {name: 'a'.repeat(121)}, {message: ''}, {message: 'a'.repeat(5001)}]) {
    assert.equal(validateContact(form(fields)).ok, false);
  }
  assert.equal(validateContact(form({name: 'a'.repeat(120), message: 'a'.repeat(5000)})).ok, true);
});
test('rejects a filled honeypot', () => {
  assert.equal(validateContact(form({website: 'https://spam.example.com'})).ok, false);
});
test('rejects unexpected file values instead of serializing them', () => {
  const data = form();
  data.set('message', new Blob(['file']), 'message.txt');
  assert.equal(validateContact(data).ok, false);
});
