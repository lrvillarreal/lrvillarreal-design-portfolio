'use client';

import {useState, useSyncExternalStore, type FormEvent} from 'react';
import section from '../projects/projects.module.css';
import s from './contact.module.css';
import {emailPattern, liveOrigin} from './contact-rules';
import {prepareContact} from './send-contact';
import {buildContactSubmission} from './contact-provider';

const subscribe = () => () => {};
const isLiveOrigin = () => window.location.origin === liveOrigin;

export default function Contact({enabled}: {enabled: boolean}) {
  const live = useSyncExternalStore(subscribe, isLiveOrigin, () => false);
  const available = enabled && live;
  const [pending, setPending] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [feedback, setFeedback] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!available || pending) return;
    const form = event.currentTarget;
    setPending(true);
    setFeedback('');
    try {
      const prepared = await prepareContact(new FormData(form));
      if (!prepared.ok) {setFeedback(prepared.text); return;}
      const submission = buildContactSubmission(prepared.formId, prepared.payload, liveOrigin);
      const deliveryForm = document.createElement('form');
      deliveryForm.method = 'POST';
      deliveryForm.action = submission.action;
      deliveryForm.hidden = true;
      for (const [name, value] of Object.entries(submission.fields)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        deliveryForm.append(input);
      }
      document.body.append(deliveryForm);
      deliveryForm.submit();
    } catch { setFeedback('Your message could not be sent. Please try again later.'); }
    finally { setPending(false); }
  }
  return <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className={section.section}>
    <p className={section.label}>03 / Contact</p>
    <div className={s.layout}><div><h2 id="contact-title">Let&apos;s talk<span>.</span></h2><p className={s.intro}>Have a project in mind, a question about my work, or an idea to explore together? Send me a note.</p></div>
    <form className={s.form} method="post" onSubmit={submit}>
      <div className={s.header}><span>LV / Message desk</span><span aria-hidden="true">03</span></div>
      <div className={s.body}><div className={s.pair}><label>Your name<input name="name" autoComplete="name" required maxLength={120}/></label><div><label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} pattern={emailPattern} aria-invalid={invalid || undefined} aria-describedby={invalid ? 'contact-email-error' : undefined} onBlur={e => setInvalid(!e.currentTarget.validity.valid)} onInvalid={() => setInvalid(true)} onChange={e => {if (invalid) setInvalid(!e.currentTarget.validity.valid);}}/></label>{invalid && <p id="contact-email-error" role="alert" className={s.note}>Enter a valid email address, such as name@example.com.</p>}</div></div>
      <label>Message<textarea name="message" required rows={4} maxLength={5000} placeholder="What would you like to work on?"/></label>
      <input hidden name="website" autoComplete="off" tabIndex={-1} aria-hidden="true"/>
      <button type="submit" className={s.send} disabled={!available || pending} aria-describedby={!available ? 'contact-note' : undefined}>{pending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span></button>
      {!available && <p id="contact-note" className={s.note}>{live ? 'Message delivery is not enabled yet.' : 'Preview only · Messages are not sent.'}</p>}
      {available && <p className={s.note}>You may be asked to verify your submission before returning here.</p>}
      <span role="status" className={s.note}>{feedback}</span></div>
    </form></div>
  </section>;
}
