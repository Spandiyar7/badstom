import Link from "next/link";
import { getSiteContent, type Locale } from "@/content/site";

type SiteHeaderProps = {
  locale: Locale;
};

export default function SiteHeader({ locale }: SiteHeaderProps) {
  const copy = getSiteContent(locale);
  const navItems = [
    { href: `/${locale}`, label: copy.nav.home },
    { href: `/${locale}/services`, label: copy.nav.services },
    { href: `/${locale}/prices`, label: copy.nav.prices },
    { href: `/${locale}/doctors`, label: copy.nav.doctors },
    { href: `/${locale}/reviews`, label: copy.nav.reviews },
    { href: `/${locale}/contacts`, label: copy.nav.contacts },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-slate-950 px-4 py-2 text-xs text-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.topLine}</span>
          <a className="font-semibold text-teal-200 no-underline" href={`tel:${copy.phone.replace(/\D/g, "")}`}>
            {copy.phone}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-3 no-underline">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-teal-700 text-lg font-bold text-white">
            AA
          </span>
          <span>
            <span className="block text-lg font-bold text-slate-950">{copy.brand}</span>
            <span className="block text-xs text-slate-500">{copy.clinicName}</span>
          </span>
        </Link>

        <div className="flex flex-col gap-2 text-sm md:items-end">
          <span className="text-slate-500">{copy.schedule}</span>
          <a className="text-teal-700 no-underline" href={`https://wa.me/${copy.whatsapp.replace(/\D/g, "")}`}>
            WhatsApp
          </a>
        </div>
      </div>

      <nav className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 font-medium text-slate-700 no-underline hover:bg-teal-50 hover:text-teal-800"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`/${copy.otherLocale}`}
            className="ml-auto rounded-md border border-slate-200 px-3 py-2 text-slate-700 no-underline hover:bg-slate-50"
          >
            {copy.otherLocaleLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}
