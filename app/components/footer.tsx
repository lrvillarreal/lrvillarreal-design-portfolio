'use client';
import Image from 'next/image';
import {useSyncExternalStore} from 'react';

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();
export default function Footer() {
  const year = useSyncExternalStore(subscribe, currentYear, currentYear);
  return <footer className="shell site-footer"><small>© {year} Luis Villarreal</small><a href="https://github.com/lrvillarreal" aria-label="Luis Villarreal on GitHub"><Image src="/github-mark.svg" width={19} height={19} alt=""/>GitHub</a></footer>;
}
