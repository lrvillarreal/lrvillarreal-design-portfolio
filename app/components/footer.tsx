'use client';

import Image from 'next/image';
import {useSyncExternalStore} from 'react';

const createdYear = 2026;
const currentYear = () => new Date().getFullYear();
const serverYear = () => createdYear;
const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 60_000);
  window.addEventListener('focus', onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener('focus', onChange);
  };
};

export default function Footer() {
  const year = useSyncExternalStore(subscribe, currentYear, serverYear);
  const linkedin = 'https://www.linkedin.com/in/luis-roberto-villarreal-borj%C3%B3n-74bb1a94/';
  return (
    <footer className="shell site-footer">
      <small>© {year > createdYear ? `${createdYear}–${year}` : createdYear} Luis Villarreal</small>
      <div className="footer-socials" role="group" aria-label="Social and contact links">
        <a href="https://github.com/lrvillarreal" target="_blank" rel="noopener noreferrer" aria-label="Luis Villarreal on GitHub (opens in a new tab)">
          <Image src="/github-mark.svg" width={19} height={19} alt="" />
          <span>GitHub</span>
        </a>
        {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="Luis Villarreal on LinkedIn (opens in a new tab)">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.4 7.8H2V22h3.4V7.8ZM3.7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM22 13.2c0-4-2.1-5.8-4.9-5.8a4.3 4.3 0 0 0-3.8 2.1V7.8H10V22h3.4v-7.9c0-2.1.4-3.5 2.5-3.5s2.7 1.6 2.7 3.6V22H22v-8.8Z" /></svg>
          <span>LinkedIn</span>
        </a>}
        <a href="/#contact" aria-label="Contact Luis Villarreal">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>
          <span>Contact</span>
        </a>
      </div>
    </footer>
  );
}
