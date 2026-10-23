import Link from 'next/link';
import { Logo } from '@/components/Logo';

export function Footer() {
  return (
    <footer className="hairline-t">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5 text-bone" aria-label="Forge home">
            <Logo className="h-5 w-5 text-ember" />
            <span className="font-display text-[22px] leading-none tracking-wide">FORGE</span>
          </Link>
          <p className="mt-3 max-w-[40ch] text-sm text-dust">
            An AI fitness coach for iOS and Android. In private beta.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li>
              <Link href="/privacy" className="text-dust transition-colors hover:text-bone">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-dust transition-colors hover:text-bone">
                Terms
              </Link>
            </li>
            <li>
              <a href="mailto:hello@forge-fitness.org" className="text-dust transition-colors hover:text-bone">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="hairline-t">
        <div className="mx-auto flex max-w-[1600px] flex-wrap justify-between gap-2 px-5 py-4 md:px-8">
          <p className="eyebrow">© 2026 Forge</p>
          <p className="eyebrow">Beta · 2026</p>
        </div>
      </div>
    </footer>
  );
}
