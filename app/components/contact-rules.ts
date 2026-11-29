export const liveOrigin = 'https://lrvillarreal-design-portfolio.vercel.app';
const atom = String.raw`[A-Za-z0-9!#$%&'*+\x2f=?^_\x60\x7b\x7c\x7d~\x2d]+`;
const label = String.raw`[A-Za-z0-9](?:[A-Za-z0-9\x2d]{0,61}[A-Za-z0-9])?`;
export const emailPattern = String.raw`(?=[^@]{1,64}@)${atom}(?:\.${atom})*@${label}(?:\.${label})+`;
export const emailFormat = new RegExp(`^(?:${emailPattern})$`);

export function validateContact(form: FormData) {
  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const email = field('email'), name = field('name'), message = field('message');
  if (email.length > 254 || !emailFormat.test(email)) return {ok: false as const, text: 'Enter a valid email address, such as name@example.com.'};
  if (!name || name.length > 120 || !message || message.length > 5000) return {ok: false as const, text: 'Check your name and message before sending.'};
  if (field('website')) return {ok: false as const, text: 'Your message could not be sent. Please try again later.'};
  return {ok: true as const, payload: {name, email, message}};
}
