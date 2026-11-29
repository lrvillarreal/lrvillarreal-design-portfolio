export const liveOrigin = 'https://lrvillarreal-design-portfolio.vercel.app';
const atom = String.raw`[A-Za-z0-9!#$%&'*+\x2f=?^_\x60\x7b\x7c\x7d~\x2d]+`;
const label = String.raw`[A-Za-z0-9](?:[A-Za-z0-9\x2d]{0,61}[A-Za-z0-9])?`;
export const emailPattern = String.raw`(?=[^@]{1,64}@)${atom}(?:\.${atom})*@${label}(?:\.${label})+`;
export const emailFormat = new RegExp(`^(?:${emailPattern})$`);
