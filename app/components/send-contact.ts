'use server';

import {headers} from 'next/headers';
import {liveOrigin, validateContact} from './contact-rules';

export async function prepareContact(form: FormData) {
  const validated = validateContact(form);
  if (!validated.ok) return validated;
  const formId = process.env.FORMSUBMIT_FORM_ID?.trim();
  if (!formId || !/^[a-f0-9]{32}$/i.test(formId) || process.env.VERCEL_ENV !== 'production' || (await headers()).get('origin') !== liveOrigin) {
    console.warn('[contact]', {code: 'delivery_not_configured'});
    return {ok: false as const, text: 'Message delivery is not available here.'};
  }
  return {ok: true as const, formId, payload: validated.payload};
}
