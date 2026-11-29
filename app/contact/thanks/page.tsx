import Link from 'next/link';
import Navigation from '../../components/navigation';
import {siteIcon} from '../../site-icon';

export const metadata = {title: 'Thank you — Luis Villarreal', robots: {index: false, follow: false}};

export default function ContactThanks() {
  return <>
    <Navigation icon={siteIcon} detail section="contact"/>
    <main className="shell" style={{minHeight: '65svh', paddingBlock: 'clamp(60px, 10vw, 120px)'}}>
      <p className="eyebrow">Contact / Message desk</p>
      <h1 style={{fontSize: 'clamp(40px, 7vw, 80px)', whiteSpace: 'normal'}}>Thanks for reaching out<span style={{color: 'var(--orange)'}}>.</span></h1>
      <p className="summary" style={{maxWidth: '48ch'}}>Your submission has been processed. I appreciate your message and will get back to you as soon as I can.</p>
      <div className="actions"><Link className="primary" href="/#home">Back to portfolio <span aria-hidden="true">→</span></Link></div>
    </main>
  </>;
}
