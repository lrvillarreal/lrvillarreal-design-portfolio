"use client";
import Image from 'next/image';
import { useState, useRef, useEffect } from "react";
const items = [
  ["home", "Home"],
  ["about", "About Me"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];
export default function Navigation({icon, detail = false}: {icon: string; detail?: boolean}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => setActive(window.location.hash.slice(1) || "home");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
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
      <a className="logo" href={detail ? '/#home' : '#home'} aria-label="Luis Villarreal, home">
        <Image src={icon} alt="" width={48} height={48} unoptimized className="brand-icon" style={{objectFit:'contain'}} />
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
            aria-current={(detail ? 'projects' : active) === id ? "location" : undefined}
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
