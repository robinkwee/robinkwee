import type { Metadata } from 'next';
import Link from 'next/link';
import { SubpageNav } from '@/app/components/SubpageNav';

export const metadata: Metadata = {
  title: 'Bio',
  description:
    'About Robin Kwee — Manila-based entrepreneur, AI systems builder, and padel infrastructure founder.',
};

const LENSES = [
  {
    role: 'AI Systems Builder',
    detail: 'Translating AI into practical, human-centered tools through PeopleDrivenAI and DigitalNuvo.',
  },
  {
    role: 'Physical-World Founder',
    detail: 'Building PROSMASH padel clubs in Makati & Alabang and Padel League Philippines.',
  },
  {
    role: 'Operator & Systems Thinker',
    detail: 'Treating courts, logistics, ecommerce, and health operations as living systems that serve people.',
  },
  {
    role: 'Daily Practitioner',
    detail: 'Tracking 365 days of showing up — shipped code, workouts, and writing in public.',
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
              Many lenses, one focus: bringing AI into the physical world to create real value and
              human delight.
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
            The Story
          </h2>
          <p>
            I am a Manila-based entrepreneur and builder who prefers working where software meets
            physical reality. Across logistics, sports, health, and distribution, I have seen how
            much human energy gets trapped in friction — repetitive coordination, disconnected
            spreadsheets, and systems designed for yesterday.
          </p>
          <p>
            Through{' '}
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
            , I work directly with business owners and teams to build AI workflows that actually
            get used — tools that give people back their time and make their service noticeably
            better.
          </p>
          <p>
            On the physical side, I am building padel infrastructure in the Philippines through{' '}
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
            . Padel is inherently social and joyful — four people on a court, rallying within
            minutes. Building clubs and leagues software-first lets us pair real-world community
            with modern operational craft.
          </p>
          <p>
            My compass is simple: focus on impact, create genuine value, and build things that
            delight people.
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
