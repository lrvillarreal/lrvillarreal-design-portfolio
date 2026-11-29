import { existsSync } from 'node:fs';
import path from 'node:path';

export const siteIcon = existsSync(path.join(process.cwd(), 'public', 'favicon.png')) ? '/favicon.png' : '/lv.svg';
