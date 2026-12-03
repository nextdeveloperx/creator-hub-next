import { business, businessAddress } from '@/lib/business';

/** One line with the business details, shown in the footer of every page. */
export function BusinessLine({ className = '' }: { className?: string }) {
  return (
    <address className={`not-italic text-muted-foreground text-sm leading-relaxed ${className}`}>
      {business.name} · {businessAddress} ·{' '}
      <a href={`mailto:${business.email}`} className="underline underline-offset-2 hover:text-primary">
        {business.email}
      </a>{' '}
      ·{' '}
      <a href={business.phoneHref} className="underline underline-offset-2 hover:text-primary">
        {business.phoneDisplay}
      </a>
    </address>
  );
}
