import type { Metadata } from 'next';
import Link from 'next/link';
import { SubpageNav } from '@/app/components/SubpageNav';
import { INNOVATIONS } from '@/lib/innovations';

export const metadata: Metadata = {
  title: 'Innovations',
  description:
    'Living showcase of ventures and AI systems built for real-world impact, value, and delight.',
};

export default function InnovationsPage() {
  return (
    <div className="min-h-dvh bg-[#060606] text-[#edebe6]">
      <SubpageNav current="/innovations" />

      <main className="max-w-3xl mx-auto px-5 pt-14 pb-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 mb-4">
          Shipped Work &amp; Living Proof
        </p>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-4">
          Innovations with{' '}
          <span className="font-serif italic font-normal text-emerald-400">physical weight</span>.
        </h1>

        <p className="text-sm sm:text-base text-[#a6a298] leading-relaxed mb-12 max-w-2xl">
          Every project here starts from the same question: who does this delight, and what real
          friction does it remove? This page evolves continuously as new systems ship.
        </p>

        <div className="space-y-8">
          {INNOVATIONS.map((item, idx) => (
            <article
              key={item.slug}
              className="border border-white/10 rounded-2xl p-6 sm:p-8 bg-white/[0.02]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#908d84]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] border border-white/15 rounded-full px-2.5 py-0.5 text-[#a6a298]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-400">
                    ● {item.status}
                  </span>
                </div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#edebe6] hover:text-emerald-400 transition-colors"
                >
                  Visit ↗
                </a>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight mb-1">{item.name}</h2>
              <p className="text-sm text-emerald-400/90 mb-6">{item.tagline}</p>

              <div className="grid sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#908d84] mb-1.5">
                    Who it delights
                  </h3>
                  <p className="text-sm text-[#c9c6bd] leading-relaxed">{item.whoItDelights}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#908d84] mb-1.5">
                    The system
                  </h3>
                  <p className="text-sm text-[#c9c6bd] leading-relaxed">{item.theSystem}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#908d84] mb-2">
                  Shipped milestones
                </h3>
                <ul className="space-y-1.5">
                  {item.milestones.map((m) => (
                    <li key={m} className="text-xs sm:text-sm text-[#a6a298] flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">→</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#908d84]">
            Want to build or deploy one of these systems with your team?
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/call"
              className="font-mono text-xs uppercase tracking-[0.14em] bg-emerald-400 text-[#04130c] font-semibold rounded-full px-5 py-2.5 hover:bg-emerald-300 transition-colors"
            >
              Start a Conversation →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
