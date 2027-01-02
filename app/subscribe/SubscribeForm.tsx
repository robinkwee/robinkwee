'use client';

import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), name: name.trim() || undefined }),
      });

      const data = (await res.json().catch(() => ({}))) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus('error');
        setMessage(data.error ?? 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setMessage(data.message ?? "You're on the list.");
      setEmail('');
      setName('');
    } catch {
      setStatus('error');
      setMessage('Network error — please try again in a moment.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-md" noValidate>
      <div>
        <label
          htmlFor="subscribe-name"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#908d84] mb-1.5"
        >
          First name <span className="text-[#666]">(optional)</span>
        </label>
        <input
          id="subscribe-name"
          type="text"
          autoComplete="given-name"
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-xl bg-white/[0.03] border border-white/15 px-4 py-3 text-sm text-[#edebe6] placeholder:text-[#666] focus:border-emerald-400 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="subscribe-email"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#908d84] mb-1.5"
        >
          Email
        </label>
        <input
          id="subscribe-email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl bg-white/[0.03] border border-white/15 px-4 py-3 text-sm text-[#edebe6] placeholder:text-[#666] focus:border-emerald-400 focus:outline-none transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting' || !email.trim()}
        className="font-mono text-xs uppercase tracking-[0.14em] bg-emerald-400 text-[#04130c] font-semibold rounded-full px-6 py-3 hover:bg-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {status === 'submitting' ? 'Joining…' : 'Subscribe'}
      </button>

      {message && (
        <p
          role={status === 'error' ? 'alert' : 'status'}
          className={`text-sm pt-1 ${status === 'error' ? 'text-rose-400' : 'text-emerald-400'}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
