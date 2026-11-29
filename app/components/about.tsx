"use client";
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './about.module.css';

const focusAreas = [
  ['Engineering & Operations', 'Understanding systems, planning maintenance, and improving how work gets done.', 'M3 8l9-5 9 5-9 5z M3 8v9l9 5 9-5V8 M12 13v9'],
  ['Data & Finance', 'Connecting operational information with costs, budgets, and business decisions.', 'M3 4v16h18 M7 16v-4 M12 16V8 M17 16V5'],
  ['Intelligent Applications', 'Exploring how AI and software can make complex tasks easier.', 'M7 7h10v10H7z M10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4'],
];

function FocusAreas() {
  return <section className={styles.focus} aria-labelledby="focus-title">
    <header><span className={styles.label}>Fig. 02 / System diagram</span><h3 id="focus-title">Areas of focus</h3></header>
    <ol>{focusAreas.map(([title, description, path], index) => <li key={title}>
      <div className={styles.terminal} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {index === 2 ? <><path d="m4 6 8 6-8 6m8-6 7-7m-7 7 7 7"/>{[[4,6],[4,18],[12,12],[19,5],[19,19]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="currentColor"/>)}</> : <path d={path}/>}
      </svg></div>
      <div><span className={styles.stage}>0{index + 1} / {['Physical systems', 'Decision data', 'AI models'][index]}</span><h4>{title}</h4><p>{description}</p></div>
    </li>)}</ol>
  </section>;
}

export default function About() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.entered = 'true';
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <section id="about" aria-labelledby="about-title" className={styles.section} ref={section} tabIndex={-1}>
    <header className={styles.header}><span className={styles.label} aria-hidden="true">01 / Profile</span><h2 id="about-title">About Me</h2></header>
    <div className={styles.columns}>
      <figure className={styles.figure}>
        <div className={styles.photo}><Image src="/luis-villarreal.png" alt="Luis Villarreal in a dark suit and blue tie against a gray studio backdrop" fill sizes="(max-width: 720px) 88vw, (max-width: 1400px) 34vw, 460px"/></div>
        <figcaption><strong>Luis Villarreal</strong><span>Mechatronics engineer</span></figcaption>
      </figure>
      <div className={styles.copy}>
        <h3>Engineering experience. <span>A curious mind.</span></h3>
        <div className={styles.bio}>
          <p>I’m Luis Villarreal, a mechatronics engineer with more than 15 years of experience in maintenance and operations, now working at the intersection of operational and financial analysis.</p>
          <p>I enjoy understanding how systems work, connecting information, and turning complex problems into <mark>practical solutions</mark>. My focus is growing toward intelligent applications that bring together <mark>engineering, data, and AI</mark>.</p>
          <p>Outside of work, I’m drawn to puzzles, construction sets, and video games—the same curiosity and creative thinking I bring to my projects. I love to play with my daughter pf 6 years old.</p>
        </div>
      </div>
    </div>
    <FocusAreas />
    <div className={styles.tools}><h3>Tools I work with and explore</h3><ul>{['SAP','Excel','Power BI','Python','SQL','React','Next.js'].map(tool => <li key={tool}>{tool}</li>)}</ul></div>
  </section>;
}
