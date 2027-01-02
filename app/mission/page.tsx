import type { Metadata } from 'next';
import Link from 'next/link';
import { SubpageNav } from '@/app/components/SubpageNav';

export const metadata: Metadata = {
  title: 'Mission',
  description:
    "Why I build what I build: using AI in physical-world businesses to create real value and make people's lives better.",
};

const PRINCIPLES = [
  {
    num: '01',
    title: 'Start with the person on the other end',
    body: "Efficiency by itself is pretty cold. A good system should feel good to use. When a player walks onto a court and already has a balanced game waiting, or a small business owner stops drowning in WhatsApp threads at 10pm, that's real value. People feel the difference right away.",
  },
  {
    num: '02',
    title: 'Put AI where the real world is messy',
    body: "A lot of smart people are building software for other tech companies. Meanwhile, sports clubs, clinics, distributors, and family businesses in the Philippines still run on paper, spreadsheets, and chat groups. That's where the gap is widest, and where simple tools make an immediate dent.",
  },
  {
    num: '03',
    title: 'Build it, use it, fix what breaks',
    body: "I don't have much patience for pitch decks and theory. We build software for businesses we actually run and operate alongside our clients in Manila. If something is clunky, we hear about it the same afternoon and fix it.",
  },
];

const COLLAB_WAYS = [
  {
    way: 'Way 01',
    title: 'Engineers who like shipping',
    desc: 'If you want your work to show up in real clubs, real offices, and real businesses instead of sitting behind a slide deck, reach out.',
  },
  {
    way: 'Way 02',
    title: 'Business owners in the Philippines',
    desc: 'If your team is stuck doing repetitive admin work every day and you want practical AI tools that fit how you already operate, talk to us at PeopleDrivenAI or DigitalNuvo.',
  },
  {
    way: 'Way 03',
    title: 'Padel, talks, and community',
    desc: 'Always happy to connect around growing padel in the Philippines, running practical AI workshops, or meeting other builders in Manila.',
  },
];

export default function MissionPage() {
  return (
    <div className="min-h-dvh bg-[#060606] text-[#edebe6]">
      <SubpageNav current="/mission" />

      <main className="max-w-3xl mx-auto px-5 pt-14 pb-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 mb-4">
          Mission
        </p>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
          Focus on <span className="font-serif italic font-normal text-emerald-400">impact</span>,{' '}
          <span className="font-serif italic font-normal text-emerald-400">value</span>, and{' '}
          <span className="font-serif italic font-normal text-emerald-400">delight</span> for real
          people.
        </h1>

        <p className="text-base sm:text-lg text-[#c9c6bd] leading-relaxed mb-14">
          Most AI talk right now is about speed, headcount, or whatever new model dropped this
          week. That stuff moves fast, sure, but I care a lot more about a simpler test: did what
          we built actually help someone today? Did it save a clinic staff member two hours of
          chasing messages? Did it make Friday night padel smoother and more fun for a group of
          friends? If the answer is no, the tech doesn&apos;t matter.
        </p>

        <section className="space-y-8 mb-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#908d84] border-b border-white/10 pb-3">
            How I think about it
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
            Why Manila, why now
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#c9c6bd] leading-relaxed">
            <p>
              Most businesses here didn&apos;t spend the last twenty years buying bloated
              enterprise software. That turns out to be a big plus. Instead of trying to glue AI
              onto clunky old systems, we can build clean tools around how Filipino teams actually
              work.
            </p>
            <p>
              When a tool genuinely takes work off someone&apos;s plate, or makes a customer smile,
              word spreads fast. You don&apos;t need loud marketing when people tell their friends
              about something that worked.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#908d84] border-b border-white/10 pb-3 mb-6">
            Ways we can work together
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
