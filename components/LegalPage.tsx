import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/Logo';
import { Footer } from '@/components/Footer';

export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="hairline-b">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-bone" aria-label="Forge home">
            <Logo className="h-5 w-5 text-ember" />
            <span className="font-display text-[22px] leading-none tracking-wide">FORGE</span>
          </Link>
          <Link href="/#waitlist" className="inline-flex h-9 items-center bg-bone px-4 text-sm font-medium text-ink hover:bg-ember">
            Join the beta
          </Link>
        </nav>
      </header>
      <main id="main" className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-3">
            <p className="eyebrow">{eyebrow}</p>
            <p className="eyebrow mt-2">Updated {updated}</p>
          </div>
          <article className="col-span-12 mt-8 lg:col-span-7 lg:mt-0">
            <h1 className="display text-[clamp(2.8rem,7vw,6rem)]">{title}</h1>
            <div className="legal mt-10 flex flex-col gap-8 text-[15px] leading-relaxed text-dust [&_h2]:font-display [&_h2]:text-3xl [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-bone [&_h2]:mb-3 [&_a]:text-bone [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_strong]:text-bone [&_strong]:font-medium">
              {children}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
