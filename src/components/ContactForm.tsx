import { useState, type FormEvent } from 'react';
import { Send, Copy, CheckCircle2, AlertTriangle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'info' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const emailIsPlaceholder = PROFILE.email === '[EMAIL]' || !PROFILE.email.includes('@');

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) next.name = 'Enter your name.';
    if (!email.trim()) {
      next.email = 'Enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 10) next.message = 'Write at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    if (PROFILE.contactFormEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(PROFILE.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setStatusMsg('Message sent! Thank you for reaching out.');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setStatusMsg('Could not send right now. Please try emailing directly.');
      }
      return;
    }

    if (!emailIsPlaceholder) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus('info');
      setStatusMsg(`Opened your email client addressed to ${PROFILE.email}.`);
      return;
    }

    setStatus('info');
    setStatusMsg(
      'Form validated! Replace [EMAIL] (or set contactFormEndpoint) in src/data/portfolio.ts to deliver messages directly.'
    );
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `From: ${name || '[Name]'} <${email || '[Email]'}>\n\n${message}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] border-2 border-black bg-white p-6 text-black shadow-[8px_8px_0_#000] sm:p-8"
    >
      <div className="mb-5 flex items-baseline justify-between border-b border-dashed border-black pb-3">
        <h3 className="font-condensed text-3xl font-extrabold uppercase tracking-tight">
          Send a Message
        </h3>
        <span className="font-mono text-[11px] font-semibold text-black/60">
          RESPONSE &lt; 24H
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="ed-name" className="mb-1 block font-condensed text-lg font-bold uppercase tracking-wide">
            Name
          </label>
          <input
            id="ed-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder="Your name"
            className="w-full rounded-lg border-2 border-black bg-neutral-50 px-3.5 py-2.5 text-sm font-medium text-black placeholder-black/40 focus:bg-white focus:outline-none"
          />
          {errors.name && <p role="alert" className="mt-1 font-mono text-xs font-semibold text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="ed-email" className="mb-1 block font-condensed text-lg font-bold uppercase tracking-wide">
            Email
          </label>
          <input
            id="ed-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="you@company.com"
            className="w-full rounded-lg border-2 border-black bg-neutral-50 px-3.5 py-2.5 text-sm font-medium text-black placeholder-black/40 focus:bg-white focus:outline-none"
          />
          {errors.email && <p role="alert" className="mt-1 font-mono text-xs font-semibold text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="ed-message" className="mb-1 block font-condensed text-lg font-bold uppercase tracking-wide">
            Message
          </label>
          <textarea
            id="ed-message"
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
            }}
            placeholder="Role details, project scope, or quick intro..."
            className="w-full resize-y rounded-lg border-2 border-black bg-neutral-50 px-3.5 py-2.5 text-sm font-medium text-black placeholder-black/40 focus:bg-white focus:outline-none"
          />
          {errors.message && <p role="alert" className="mt-1 font-mono text-xs font-semibold text-red-700">{errors.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-black bg-black px-6 py-3 font-condensed text-xl font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </button>

        {message.trim().length > 0 && (
          <button
            type="button"
            onClick={copyDraft}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-black bg-white px-4 py-3 font-mono text-xs font-semibold text-black transition hover:bg-neutral-100"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {copied ? 'Copied' : 'Copy Draft'}
          </button>
        )}
      </div>

      {(status === 'sent' || status === 'info') && (
        <p role="status" className="mt-4 flex items-start gap-2 rounded-lg border-2 border-black bg-emerald-100 p-3 text-sm font-medium text-black">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {statusMsg}
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg border-2 border-black bg-red-100 p-3 text-sm font-medium text-black">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {statusMsg}
        </p>
      )}
    </form>
  );
}
