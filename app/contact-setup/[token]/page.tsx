import {createHash} from 'node:crypto';
import {notFound} from 'next/navigation';
import {liveOrigin} from '../../components/contact-rules';

export const dynamic = 'force-dynamic';
export const metadata = {title: 'Contact activation — Luis Villarreal', robots: {index: false, follow: false}, referrer: 'origin' as const};

export default async function ContactSetup({params}: {params: Promise<{token: string}>}) {
  const {token} = await params;
  if (createHash('sha256').update(token).digest('hex') !== '76ff2c526d09b4db9273eb3ae07d830a542f0d7d961ef733ca3331dc428fe2b3') notFound();
  const recipient = process.env.FORMSUBMIT_RECIPIENT?.trim();
  if (!recipient || process.env.VERCEL_ENV !== 'production') notFound();
  const endpoint = encodeURIComponent(recipient).replace(/%40/gi, '@');
  return <main className="shell" style={{paddingBlock: 80, maxWidth: 720}}>
    <h1 style={{fontSize: 36, whiteSpace: 'normal'}}>Activate contact delivery</h1>
    <p style={{marginBlock: 24}}>This private setup page sends one diagnostic message to your configured recipient using FormSubmit&apos;s standard browser flow. Confirm the activation email after submitting.</p>
    <form action={`https://formsubmit.co/${endpoint}`} method="POST">
      <input type="hidden" name="name" value="Prueba técnica"/>
      <input type="hidden" name="email" value="diagnostic@example.com"/>
      <input type="hidden" name="message" value="Prueba del formulario de contacto del portfolio"/>
      <input type="hidden" name="_subject" value="New portfolio message"/>
      <input type="hidden" name="_url" value={`${liveOrigin}/#contact`}/>
      <button type="submit" style={{padding: '16px 24px', background: 'var(--orange)', color: 'var(--background)', cursor: 'pointer'}}>Send activation test</button>
    </form>
    <p style={{marginBlock: 24}}>The receiving email is read from the server configuration. This setup page is protected by its private link and will be removed after verification.</p>
  </main>;
}
