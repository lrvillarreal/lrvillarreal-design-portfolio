'use client';

import {useSyncExternalStore} from 'react';
import section from '../projects/projects.module.css';
import s from './contact.module.css';

const liveOrigin = 'https://lrvillarreal-design-portfolio.vercel.app';
const subscribe = () => () => {};
const isLiveOrigin = () => window.location.origin === liveOrigin;

export default function Contact({recipient}: {recipient?: string}) {
  const live = useSyncExternalStore(subscribe, isLiveOrigin, () => false);
  const endpoint = live && recipient?.trim() ? `https://formsubmit.co/${encodeURIComponent(recipient.trim())}` : undefined;
  return <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className={section.section}>
    <p className={section.label}>03 / Contact</p>
    <div className={s.layout}><div><h2 id="contact-title">Let&apos;s talk<span>.</span></h2><p className={s.intro}>Have a project in mind, a question about my work, or an idea to explore together? Send me a note.</p></div>
    <form className={s.form} method="post" action={endpoint} onSubmit={event => {if (!endpoint || !isLiveOrigin()) event.preventDefault();}}>
      <div className={s.header}><span>LV / Message desk</span><span aria-hidden="true">03</span></div>
      <div className={s.body}><div className={s.pair}><label>Your name<input name="name" autoComplete="name" required maxLength={120}/></label><label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254}/></label></div>
      <label>Message<textarea name="message" required rows={4} maxLength={5000} placeholder="What would you like to work on?"/></label>
      <input type="hidden" name="_subject" value="New portfolio message"/>
      <button type="submit" className={s.send} disabled={!endpoint} aria-describedby={!endpoint ? 'contact-note' : undefined}>Send message <span aria-hidden="true">↗</span></button>
      {!endpoint && <p id="contact-note" className={s.note}>{live ? 'Message delivery is not enabled yet.' : 'Preview only · Messages are not sent.'}</p>}</div>
    </form></div>
  </section>;
}
