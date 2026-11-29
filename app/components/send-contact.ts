'use server';

import {headers} from 'next/headers';
import {emailFormat, liveOrigin} from './contact-rules';
import {deliverContact} from './contact-provider';

export async function sendContact(form: FormData) {
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const email = field('email'), name = field('name'), message = field('message');
  if (email.length > 254 || !emailFormat.test(email)) return {ok: false, text: 'Enter a valid email address, such as name@example.com.'};
  if (!name || name.length > 120 || !message || message.length > 5000) return {ok: false, text: 'Check your name and message before sending.'};
  const recipient = process.env.FORMSUBMIT_RECIPIENT?.trim();
  if (!recipient || process.env.VERCEL_ENV !== 'production' || (await headers()).get('origin') !== liveOrigin) {
    console.warn('[contact]', {code: 'delivery_not_configured'});
    return {ok: false, text: 'Message delivery is not available here.'};
  }
  const failure = {ok: false, text: 'Your message could not be sent. Please try again later.'};
  if (field('website')) return failure;
  const result = await deliverContact(recipient, {name, email, message}, liveOrigin);
  if (result.ok) return {ok: true, text: 'Thank you. Your message was submitted.'};
  // Never log email addresses, message contents, environment values, or raw provider responses.
  console.error('[contact]', {code: result.code, status: result.status});
  if (result.code === 'activation_required') {
    return {ok: false, text: 'Contact delivery is awaiting activation by the site owner. Please try again later.'};
  }
  if (result.code === 'rate_limited') return {ok: false, text: 'Too many requests. Please wait a few minutes before trying again.'};
  if (result.code === 'timeout') return {ok: false, text: 'The delivery service took too long to respond. Please try again in a moment.'};
  return failure;
}
