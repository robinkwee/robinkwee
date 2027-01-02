import type { Metadata } from 'next';
import { SubpageNav } from '@/app/components/SubpageNav';
import { UnsubscribeButton } from './UnsubscribeButton';

export const metadata: Metadata = {
  title: 'Unsubscribe',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

interface Props {
  searchParams: Promise<{ token?: string | string[] }>;
}

export default async function UnsubscribePage({ searchParams }: Props) {
  const { token } = await searchParams;

  return (
    <div className="min-h-dvh bg-[#060606] text-[#edebe6]">
      <SubpageNav />
      <main className="max-w-xl mx-auto px-5 pt-16 pb-24">
        <h1 className="text-3xl font-semibold tracking-tight mb-4">Unsubscribe</h1>
        {typeof token === 'string' ? (
          <>
            <p className="text-[#b5b2a9] leading-relaxed mb-8">
              Press the button and I&apos;ll stop emailing you new essays.
            </p>
            <UnsubscribeButton token={token} />
          </>
        ) : (
          <p className="text-[#b5b2a9] leading-relaxed">
            This link is missing its code. Use the unsubscribe link at the bottom of any email from
            me, or write to robinkwee@gmail.com.
          </p>
        )}
      </main>
    </div>
  );
}
