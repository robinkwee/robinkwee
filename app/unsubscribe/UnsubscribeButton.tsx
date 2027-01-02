'use client';

import { useState } from 'react';

type Status = 'idle' | 'working' | 'done' | 'error';

export function UnsubscribeButton({ token }: { token: string }) {
  const [status, setStatus] = useState<Status>('idle');

  async function onClick() {
    setStatus('working');
    try {
      const res = await fetch(`/api/unsubscribe?token=${encodeURIComponent(token)}`, {
        method: 'POST',
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <p role="status" className="text-emerald-400">
        Done. You won&apos;t get any more emails from me.
      </p>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={status === 'working'}
        className="rounded-full bg-[#edebe6] text-black px-6 py-3 text-sm font-medium hover:bg-emerald-400 transition-colors disabled:opacity-50"
      >
        {status === 'working' ? 'Unsubscribing…' : 'Unsubscribe'}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-rose-400 text-sm pt-4">
          That didn&apos;t work. Try again, or email robinkwee@gmail.com and I&apos;ll take you off
          the list.
        </p>
      )}
    </div>
  );
}
