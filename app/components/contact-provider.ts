type Payload = {name: string; email: string; message: string};
type FailureCode = 'activation_required' | 'origin_required' | 'invalid_recipient' | 'invalid_form_id' | 'captcha_required' | 'rate_limited' | 'provider_unavailable' | 'provider_rejected' | 'invalid_response' | 'timeout' | 'network_error';
export type DeliveryResult = {ok: true} | {ok: false; code: FailureCode; status?: number};

export async function deliverContact(
  formId: string, payload: Payload, origin: string, request: typeof fetch = fetch,
): Promise<DeliveryResult> {
  if (!/^[a-f0-9]{32}$/i.test(formId)) return {ok: false, code: 'invalid_form_id'};
  try {
    // FormSubmit's documented AJAX flow runs in the visitor's browser.
    // This public form identifier is not an API secret or an email address.
    const response = await request(`https://formsubmit.co/ajax/${formId}`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify({...payload, _replyto: payload.email, _url: `${origin}/#contact`, _subject: 'New portfolio message'}),
      credentials: 'omit',
      referrerPolicy: 'origin',
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    });
    if (response.status === 429) return {ok: false, code: 'rate_limited', status: 429};
    if (response.status >= 500) return {ok: false, code: 'provider_unavailable', status: response.status};
    let result: unknown;
    try { result = await response.json(); }
    catch { return {ok: false, code: 'invalid_response', status: response.status}; }
    if (!result || typeof result !== 'object' || Array.isArray(result)) return {ok: false, code: 'invalid_response', status: response.status};
    const data = result as Record<string, unknown>;
    const text = typeof data.message === 'string' ? data.message.toLowerCase() : '';
    if (/activat|confirm your email|confirm the form/.test(text)) return {ok: false, code: 'activation_required', status: response.status};
    if (/web server|html files|referer|referrer/.test(text)) return {ok: false, code: 'origin_required', status: response.status};
    if (/check email address|email address.*(format|invalid)|invalid.*recipient/.test(text)) return {ok: false, code: 'invalid_recipient', status: response.status};
    if (/captcha/.test(text)) return {ok: false, code: 'captcha_required', status: response.status};
    if (response.ok && (data.success === true || data.success === 'true')) return {ok: true};
    return {ok: false, code: 'provider_rejected', status: response.status};
  } catch (error) {
    const timeout = error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError');
    return {ok: false, code: timeout ? 'timeout' : 'network_error'};
  }
}

export function contactFeedback(result: DeliveryResult): string {
  if (result.ok) return 'Thank you. Your message was submitted.';
  if (result.code === 'activation_required') return 'Contact delivery is awaiting activation by the site owner. Please try again later.';
  if (result.code === 'rate_limited') return 'Too many requests. Please wait a few minutes before trying again.';
  if (result.code === 'timeout') return 'The delivery service took too long to respond. Please try again in a moment.';
  return 'Your message could not be sent. Please try again later.';
}
