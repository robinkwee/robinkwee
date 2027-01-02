import type { Metadata } from 'next';
import Link from 'next/link';
import { SubpageNav } from '@/app/components/SubpageNav';

export const metadata: Metadata = {
  title: 'Bio',
  description:
    'About Robin Kwee — Manila-based builder applying AI to physical-world businesses and growing padel in the Philippines.',
};

const LENSES = [
  {
    role: 'AI for Real Businesses',
    detail:
      'Running PeopleDrivenAI and DigitalNuvo to build practical tools for Filipino businesses and practices.',
  },
  {
    role: 'Padel in the Philippines',
    detail:
      'Building PROSMASH courts in Makati and Alabang, plus Padel League PH for the local community.',
  },
  {
    role: 'Operations & Distribution',
    detail:
      'Working across ecommerce, logistics, health, and local distribution where software can remove daily headaches.',
  },
  {
    role: 'Writing & Sharing',
    detail:
      "Putting down notes on what's working, what broke, and what I'm learning as we build in Manila.",
  },
];

export default function BioPage() {
  return (
    <div className="min-h-dvh bg-[#060606] text-[#edebe6]">
      <SubpageNav current="/bio" />

      <main className="max-w-3xl mx-auto px-5 pt-14 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar.jpg"
            alt="Robin Kwee"
            width={88}
            height={88}
            className="w-22 h-22 rounded-full object-cover border border-white/15 shrink-0"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 mb-2">
              Manila, Philippines
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-2">Robin Kwee</h1>
            <p className="text-sm text-[#a6a298]">
              Manila-based builder. Applying AI to physical-world businesses, growing padel in the
              Philippines, and trying to build things people genuinely enjoy using.
            </p>
          </div>
        </div>

        <section className="grid sm:grid-cols-2 gap-4 mb-14">
          {LENSES.map((lens) => (
            <div
              key={lens.role}
              className="border border-white/10 rounded-xl p-5 bg-white/[0.02]"
            >
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400 mb-2">
                {lens.role}
              </h2>
              <p className="text-sm text-[#c9c6bd] leading-relaxed">{lens.detail}</p>
            </div>
          ))}
        </section>

        <section className="space-y-5 text-sm sm:text-base text-[#c9c6bd] leading-relaxed mb-14">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#908d84] border-b border-white/10 pb-3">
            A bit about me
          </h2>
          <p>
            I live and build in Manila. Most of my time goes into businesses where software meets
            physical stuff: courts, clinics, inventory, delivery, and teams dealing with customers
            face to face.
          </p>
          <p>
            With{' '}
            <a
              href="https://peopledrivenai.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              PeopleDrivenAI
            </a>{' '}
            and{' '}
            <a
              href="https://digitalnuvo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              DigitalNuvo
            </a>
            , I work directly with founders and operators to cut out the boring, repetitive work.
            Not to replace people, just to give them back time so they can take better care of
            their customers.
          </p>
          <p>
            On the sports side, we&apos;re building{' '}
            <a
              href="https://prosmash.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              PROSMASH
            </a>{' '}
            and{' '}
            <a
              href="https://padelph.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              Padel League PH
            </a>
            . Padel is easy to love because you can pick up a racket and have a fun 2v2 rally in
            your first session. We&apos;re building the clubs, the software, and the leagues
            together from the ground up.
          </p>
          <p>
            Across all of it, I try to stick to one filter: build things that create real value
            and leave people better off than we found them.
          </p>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
          <Link
            href="/mission"
            className="font-mono text-xs uppercase tracking-[0.14em] bg-emerald-400 text-[#04130c] font-semibold rounded-full px-5 py-2.5 hover:bg-emerald-300 transition-colors"
          >
            Read the Mission →
          </Link>
          <Link
            href="/innovations"
            className="font-mono text-xs uppercase tracking-[0.14em] border border-white/20 hover:border-emerald-400 hover:text-emerald-400 rounded-full px-5 py-2.5 transition-colors"
          >
            See Innovations
          </Link>
          <Link
            href="/call"
            className="font-mono text-xs uppercase tracking-[0.14em] text-[#908d84] hover:text-[#edebe6] transition-colors px-2 py-2"
          >
            Get in touch →
          </Link>
        </div>
      </main>
    </div>
  );
}
