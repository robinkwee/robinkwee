import type { Metadata } from 'next';
import Link from 'next/link';
import { SubpageNav } from '@/app/components/SubpageNav';

export const metadata: Metadata = {
  title: 'Mission',
  description:
    'Building AI systems in the physical world for real impact, tangible value, and genuine human delight.',
};

const PRINCIPLES = [
  {
    num: '01',
    title: 'Direction: Delight Real People',
    body: 'Chasing efficiency for its own sake is sterile. Technology only earns its keep when it makes a real person’s day noticeably better — a player finding a great match on a Friday night, a small team freed from hours of repetitive admin, or a founder finally seeing their business clearly.',
  },
  {
    num: '02',
    title: 'Leverage: AI in the Physical World',
    body: 'Everyone is building software for other software people. The bigger, more meaningful gap is in businesses with physical weight — sports, health, logistics, distribution, and local enterprises — where thoughtful systems create outsized value immediately.',
  },
  {
    num: '03',
    title: 'Craft: Show Up & Compound',
    body: 'Big ideas mean nothing until they survive contact with reality. The work is built in public, tested on real courts and real operations in Manila, and improved every day through discipline, curiosity, and honest feedback.',
  },
];

const COLLAB_WAYS = [
  {
    way: 'Way 01',
    title: 'AI Engineers & Builders',
    desc: 'If you want your code to touch physical operations, real customers, and measurable outcomes — not just another wrapper — let’s build together.',
  },
  {
    way: 'Way 02',
    title: 'Founders & Operators in SEA',
    desc: 'Running a real-world business in the Philippines or Southeast Asia and want AI systems that empower your people rather than overwhelm them? Reach out through PeopleDrivenAI or DigitalNuvo.',
  },
  {
    way: 'Way 03',
    title: 'Community, Sports & Talks',
    desc: 'Building padel infrastructure, hosting workshops on practical AI adoption, or bringing together thoughtful builders in Manila and beyond.',
  },
];

export default function MissionPage() {
  return (
    <div className="min-h-dvh bg-[#060606] text-[#edebe6]">
      <SubpageNav current="/mission" />

      <main className="max-w-3xl mx-auto px-5 pt-14 pb-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 mb-4">
          Mission &amp; Philosophy
        </p>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
          Technology that creates{' '}
          <span className="font-serif italic font-normal text-emerald-400">impact</span>,{' '}
          <span className="font-serif italic font-normal text-emerald-400">value</span>, and{' '}
          <span className="font-serif italic font-normal text-emerald-400">delight</span> for real
          people.
        </h1>

        <p className="text-base sm:text-lg text-[#c9c6bd] leading-relaxed mb-14">
          We are living through the fastest technological shift in history. AI can now write code,
          coordinate logistics, and analyze operations in seconds. Yet if we only use it to optimize
          screens and isolate people, we miss the point. The real opportunity is bringing AI into
          the physical world — to strengthen communities, elevate everyday businesses, and delight
          the people we serve.
        </p>

        <section className="space-y-8 mb-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#908d84] border-b border-white/10 pb-3">
            Three First Principles
          </h2>
          <div className="space-y-6">
            {PRINCIPLES.map((p) => (
              <article
                key={p.num}
                className="border border-white/10 rounded-xl p-6 bg-white/[0.02]"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-400 mb-2">
                  {p.num}
                </p>
                <h3 className="text-lg font-medium text-[#edebe6] mb-2">{p.title}</h3>
                <p className="text-sm text-[#a6a298] leading-relaxed">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#908d84] border-b border-white/10 pb-3 mb-6">
            Why Manila, Why Now
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#c9c6bd] leading-relaxed">
            <p>
              In emerging markets like the Philippines, legacy software never fully calcified. That
              is an extraordinary advantage. Instead of bolting AI onto 20-year-old enterprise
              bloat, we can design human-centered, AI-native operations from the ground up —
              whether it is a padel club in Makati, a healthcare practice, or a distribution
              network.
            </p>
            <p>
              When a system removes friction for an operator and creates joy for a customer, trust
              compounds. That is how a movement grows — not through hype, but through real people
              experiencing something noticeably better and telling their friends.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#908d84] border-b border-white/10 pb-3 mb-6">
            Let&apos;s Build Together
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {COLLAB_WAYS.map((c) => (
              <div
                key={c.way}
                className="border border-white/10 rounded-xl p-5 bg-white/[0.02] flex flex-col"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-400 mb-2">
                  {c.way}
                </span>
                <h3 className="text-sm font-semibold text-[#edebe6] mb-2">{c.title}</h3>
                <p className="text-xs text-[#908d84] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
          <Link
            href="/innovations"
            className="font-mono text-xs uppercase tracking-[0.14em] bg-emerald-400 text-[#04130c] font-semibold rounded-full px-5 py-2.5 hover:bg-emerald-300 transition-colors"
          >
            Explore Innovations →
          </Link>
          <Link
            href="/subscribe"
            className="font-mono text-xs uppercase tracking-[0.14em] border border-white/20 hover:border-emerald-400 hover:text-emerald-400 rounded-full px-5 py-2.5 transition-colors"
          >
            Subscribe to Notes
          </Link>
          <Link
            href="/call"
            className="font-mono text-xs uppercase tracking-[0.14em] text-[#908d84] hover:text-[#edebe6] transition-colors px-2 py-2"
          >
            Book a 30-min call →
          </Link>
        </div>
      </main>
    </div>
  );
}
