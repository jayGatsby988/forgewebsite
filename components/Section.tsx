import type { ReactNode } from 'react';

/** Numbered editorial section: sticky label column on the left, content on the right. */
export function Section({
  id,
  n,
  label,
  children,
  className = '',
}: {
  id: string;
  n: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`hairline-t scroll-mt-16 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-x-6 px-5 py-20 md:px-8 md:py-28 lg:gap-x-10">
        <div className="col-span-12 mb-10 lg:col-span-3 lg:mb-0">
          <div className="eyebrow flex items-center gap-3 lg:sticky lg:top-24">
            <span className="text-ember">{n}</span>
            <span className="h-px w-6 bg-bone/20" />
            <span>{label}</span>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}
