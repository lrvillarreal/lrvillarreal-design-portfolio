"use client";
import Image from 'next/image';
import { SignalText } from './lettering';
import { useState, useRef, useEffect } from "react";
const items = [
  ["home", "Home"],
  ["about", "About Me"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];
export default function Navigation({icon, detail = false, section = 'projects'}: {icon: string; detail?: boolean; section?: string}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (detail) return;
    const sections = items.map(([id]) => document.getElementById(id));
    const update = () => {
      const current = sections.filter(section => section && section.getBoundingClientRect().top <= window.innerHeight * 0.35).at(-1);
      setActive(current?.id ?? 'home');
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [detail]);
  return (
    <header
      className="shell bar"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a className="logo" href={detail ? '/#home' : '#home'} aria-label="LV Engineering, home">
        <Image src={icon} alt="" width={34} height={34} unoptimized className="brand-icon" style={{objectFit:'contain'}} />
        <span className="brand-word"><SignalText text="Engineering" variant="accent" /></span>
      </a>
      <button
        type="button"
        className="menu-toggle"
        ref={toggle}
        aria-controls="main-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}{" "}
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d={open ? "M3 3l10 10M13 3L3 13" : "M1 4h14M1 8h14M1 12h14"} />
        </svg>
      </button>
      <nav id="main-nav" aria-label="Main navigation" data-open={open}>
        {items.map(([id, label]) => (
          <a
            key={id}
            href={(detail ? '/#' : '#') + id}
            aria-current={(detail ? section : active) === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            <span className="sr-only">{label}</span>
            <span className="swap-mask" aria-hidden="true">{Array.from(label, (letter, index) => (
              <span className="swap-glyph" data-copy={letter} key={index} style={{ transitionDelay: `${index * 12}ms` }}>{letter}</span>
            ))}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
