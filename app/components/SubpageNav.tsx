import Link from 'next/link';

const NAV_ITEMS = [
  { href: '/mission', label: 'Mission' },
  { href: '/bio', label: 'Bio' },
  { href: '/innovations', label: 'Innovations' },
  { href: '/blog', label: 'Writing' },
  { href: '/log', label: 'Log' },
  { href: '/subscribe', label: 'Subscribe' },
];

export function SubpageNav({ current }: { current?: string }) {
  return (
    <header className="border-b border-white/10 bg-[#060606]/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-3xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.16em] text-[#edebe6] hover:text-emerald-400 transition-colors shrink-0"
        >
          Robin Kwee
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                  active ? 'text-emerald-400' : 'text-[#908d84] hover:text-[#edebe6]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/call"
            className="font-mono text-[11px] uppercase tracking-[0.14em] border border-white/20 hover:border-emerald-400 hover:text-emerald-400 rounded-full px-3 py-1 text-[#edebe6] transition-colors whitespace-nowrap"
          >
            Collaborate
          </Link>
        </nav>
      </div>
    </header>
  );
}
