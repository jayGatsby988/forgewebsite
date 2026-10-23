'use client';

import { useEffect, useState, type FormEvent } from 'react';

const KEY = 'forge:waitlist';
type Status = 'idle' | 'loading' | 'success' | 'error';

const GOALS = [
  ['', 'What is your goal? (optional)'],
  ['strength', 'Get stronger'],
  ['muscle', 'Build muscle'],
  ['fat-loss', 'Lose fat'],
  ['endurance', 'Endurance'],
  ['habit', 'Build the habit'],
  ['other', 'Something else'],
] as const;

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  // A returning visitor who already signed up sees the success state.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) {
        setStatus('success');
        setEmail(JSON.parse(saved).email ?? '');
      }
    } catch {
      /* storage unavailable: show the form */
    }
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, goal }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setMessage(data.error ?? 'Something went wrong. Try again in a moment.');
        return;
      }
      setStatus('success');
      try {
        localStorage.setItem(KEY, JSON.stringify({ email, ts: Date.now() }));
      } catch {
        /* ignore */
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Check your connection and try again.');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="border border-ember/60 p-6 md:p-8">
        <p className="font-display text-4xl uppercase leading-none md:text-5xl">You&apos;re on the list.</p>
        <p className="mt-3 max-w-[48ch] text-dust">
          {email ? (
            <>
              We&apos;ll email <span className="text-bone">{email}</span> when your invite is ready.
            </>
          ) : (
            'We will email you when your invite is ready.'
          )}{' '}
          Invites go out in small batches, so it may take a few weeks.
        </p>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.removeItem(KEY);
            } catch {
              /* ignore */
            }
            setStatus('idle');
            setEmail('');
            setGoal('');
          }}
          className="eyebrow mt-6 underline underline-offset-4 hover:text-bone"
        >
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3" aria-describedby="waitlist-help">
      <div className={`flex flex-col gap-3 ${compact ? '' : 'md:flex-row'}`}>
        <label className="flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={status === 'error' || undefined}
            className="h-14 w-full border border-bone/20 bg-transparent px-4 text-base text-bone placeholder:text-dust/70 focus:border-bone focus:outline-none"
          />
        </label>
        <label className="md:w-64">
          <span className="sr-only">Your goal</span>
          <select
            name="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="h-14 w-full appearance-none border border-bone/20 bg-transparent bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23A09C94%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px_8px] bg-[position:right_1rem_center] bg-no-repeat px-4 pr-10 text-base text-bone focus:border-bone focus:outline-none"
          >
            {GOALS.map(([v, l]) => (
              <option key={v} value={v} className="bg-ink text-bone">
                {l}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex h-14 items-center justify-center bg-ember px-7 text-base font-semibold text-ink transition-colors hover:bg-bone disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'loading' ? 'Adding you…' : 'Join the beta'}
        </button>
      </div>
      <div className="flex min-h-[1.25rem] flex-wrap items-baseline justify-between gap-2">
        <p id="waitlist-help" className="text-xs text-dust">
          One email when your invite is ready. No newsletter.
        </p>
        {status === 'error' && (
          <p role="alert" className="text-xs text-ember">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
