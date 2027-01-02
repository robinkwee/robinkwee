import type { Metadata } from 'next';
import Link from 'next/link';
import { SubpageNav } from '@/app/components/SubpageNav';
import { SubscribeForm } from './SubscribeForm';

export const metadata: Metadata = {
  title: 'Subscribe',
  description:
    'Notes from Robin Kwee on AI in the physical world, building systems that delight people, and lessons from Manila.',
};

export default function SubscribePage() {
  return (
    <div className="min-h-dvh bg-[#060606] text-[#edebe6]">
      <SubpageNav current="/subscribe" />

      <main className="max-w-3xl mx-auto px-5 pt-14 pb-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 mb-4">
          Notes
        </p>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-5">
          Get an email when I write{' '}
          <span className="font-serif italic font-normal text-emerald-400">something new</span>.
        </h1>

        <p className="text-sm sm:text-base text-[#c9c6bd] leading-relaxed max-w-xl mb-10">
          I only send an email when I publish a new post. Mostly notes on using AI in real
          businesses, building padel clubs in Manila, and lessons from building things that
          actually help people. No spam, no weekly filler.
        </p>

        <SubscribeForm />

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-[#908d84]">
          <Link href="/blog" className="hover:text-emerald-400 transition-colors">
            Read past essays →
          </Link>
          <a href="/blog/rss.xml" className="hover:text-emerald-400 transition-colors">
            Prefer RSS? Subscribe via feed →
          </a>
        </div>
      </main>
    </div>
  );
}
