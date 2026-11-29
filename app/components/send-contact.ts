'use server';

import {headers} from 'next/headers';
import {emailFormat, liveOrigin} from './contact-rules';

export async function sendContact(form: FormData) {
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const email = field('email'), name = field('name'), message = field('message');
  if (email.length > 254 || !emailFormat.test(email)) return {ok: false, text: 'Enter a valid email address, such as name@example.com.'};
  if (!name || name.length > 120 || !message || message.length > 5000) return {ok: false, text: 'Check your name and message before sending.'};
  const recipient = process.env.FORMSUBMIT_RECIPIENT?.trim();
  if (!recipient || process.env.VERCEL_ENV !== 'production' || (await headers()).get('origin') !== liveOrigin) return {ok: false, text: 'Message delivery is not available here.'};
  const failure = {ok: false, text: 'Your message could not be sent. Please try again later.'};
  if (field('website')) return failure;
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json', Referer: `${liveOrigin}/`, Origin: liveOrigin},
      body: JSON.stringify({name, email, message, _subject: 'New portfolio message'}),
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return failure;
    const result = await response.json();
    if (result.success !== true && result.success !== 'true') return failure;
    return {ok: true, text: 'Thank you. Your message was submitted.'};
  } catch { return failure; }
}
