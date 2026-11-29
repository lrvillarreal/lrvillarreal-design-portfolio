type Payload = {name: string; email: string; message: string};

export function buildContactSubmission(formId: string, payload: Payload, origin: string) {
  if (!/^[a-f0-9]{32}$/i.test(formId)) throw new Error('Invalid public form identifier');
  const site = new URL(origin);
  if (site.protocol !== 'https:' || site.username || site.password || site.pathname !== '/' || site.search || site.hash) {
    throw new Error('Invalid production origin');
  }
  return {
    action: `https://formsubmit.co/${formId}`,
    fields: {
      ...payload,
      _replyto: payload.email,
      _subject: 'New portfolio message',
      _url: `${site.origin}/#contact`,
      _next: `${site.origin}/contact/thanks`,
    },
  };
}
