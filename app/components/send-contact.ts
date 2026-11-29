'use server';

import {headers} from 'next/headers';
import {emailFormat, liveOrigin} from './contact-rules';

export async function prepareContact(form: FormData) {
  const fail = (text: string) => ({ok: false as const, text});
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const email = field('email'), name = field('name'), message = field('message');
  if (email.length > 254 || !emailFormat.test(email)) return fail('Enter a valid email address, such as name@example.com.');
  if (!name || name.length > 120 || !message || message.length > 5000) return fail('Check your name and message before sending.');
  const formId = process.env.FORMSUBMIT_FORM_ID?.trim();
  if (!formId || !/^[a-f0-9]{32}$/i.test(formId) || process.env.VERCEL_ENV !== 'production' || (await headers()).get('origin') !== liveOrigin) {
    console.warn('[contact]', {code: 'delivery_not_configured'});
    return fail('Message delivery is not available here.');
  }
  if (field('website')) return fail('Your message could not be sent. Please try again later.');
  // Return only the public form ID and validated fields. No receiving email or credentials.
  // The browser sends to FormSubmit; a Vercel-to-FormSubmit request is rejected with HTTP 403.
  return {ok: true as const, formId, payload: {name, email, message}};
}
