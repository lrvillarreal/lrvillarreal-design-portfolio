import test from 'node:test';
import assert from 'node:assert/strict';
import {deliverContact} from '../app/components/contact-provider.ts';

const payload = {name: 'Test visitor', email: 'visitor@example.com', message: 'Synthetic contact test'};
const origin = 'https://portfolio.example.com';
const json = (body, status = 200) => async () => Response.json(body, {status});
const send = (request) => deliverContact('owner@example.com', payload, origin, request);

test('submits the form URL and reply address without disabling CAPTCHA', async () => {
  let captured;
  const result = await send(async (url, options) => {
    captured = {url, options};
    return Response.json({success: 'true', message: 'Success!'});
  });
  assert.deepEqual(result, {ok: true});
  assert.equal(captured.url, 'https://formsubmit.co/ajax/owner%40example.com');
  const body = JSON.parse(captured.options.body);
  assert.equal(body._url, origin + '/#contact');
  assert.equal(body._replyto, payload.email);
  assert.equal(body.message, payload.message);
  assert.equal(captured.options.method, 'POST');
  assert.equal(captured.options.redirect, 'error');
  assert.equal('_captcha' in body, false);
});
test('accepts boolean success', async () => assert.deepEqual(await send(json({success: true})), {ok: true}));
test('does not mistake HTTP 200 or string false for success', async () => {
  for (const success of [false, 'false', undefined]) {
    assert.equal((await send(json({success, message: 'Rejected'}))).code, 'provider_rejected');
  }
});
test('reports first-use activation even on HTTP 200', async () => {
  assert.equal((await send(json({success: 'false', message: "This form needs Activation. We've sent you an email containing an Activate Form link."}))).code, 'activation_required');
});
test('does not claim delivery for a successful activation request', async () => {
  assert.equal((await send(json({success: 'true', message: 'Please activate your form'}))).code, 'activation_required');
});
test('identifies missing form URL and recipient errors', async () => {
  assert.equal((await send(json({success: 'false', message: 'Make sure you open this page through a web server'}))).code, 'origin_required');
  assert.equal((await send(json({success: 'false', message: 'Check email address. Email address is not formatted correctly'}))).code, 'invalid_recipient');
});
test('preserves CAPTCHA requirements', async () => {
  assert.equal((await send(json({success: 'false', message: 'Please complete the reCAPTCHA'}))).code, 'captcha_required');
});
test('handles non-JSON and malformed provider responses', async () => {
  assert.equal((await send(async () => new Response('<html>blocked</html>', {status: 403}))).code, 'invalid_response');
  for (const body of [null, [], 'unexpected']) assert.equal((await send(json(body))).code, 'invalid_response');
});
test('handles rate limits and outages without claiming success', async () => {
  assert.equal((await send(json({}, 429))).code, 'rate_limited');
  assert.equal((await send(json({success: true}, 503))).code, 'provider_unavailable');
  assert.equal((await send(json({success: true}, 403))).ok, false);
});
test('distinguishes timeouts and network failures', async () => {
  assert.equal((await send(async () => {throw new DOMException('Timed out', 'TimeoutError');})).code, 'timeout');
  assert.equal((await send(async () => {throw new TypeError('fetch failed');})).code, 'network_error');
});
