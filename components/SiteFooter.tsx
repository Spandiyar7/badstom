import Link from "next/link";
import { getSiteContent, type Locale } from "@/content/site";

type SiteFooterProps = {
  locale: Locale;
};

export default function SiteFooter({ locale }: SiteFooterProps) {
  const copy = getSiteContent(locale);

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-white">{copy.clinicName}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">{copy.footerNote}</p>
        </div>
        <div className="text-sm leading-7">
          <p>{copy.contacts.phoneLabel}: {copy.phone}</p>
          <p>{copy.contacts.whatsappLabel}: {copy.whatsapp}</p>
          <p>{copy.contacts.addressLabel}: {copy.address}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link className="text-slate-300 no-underline hover:text-white" href={`/${locale}/services`}>
            {copy.nav.services}
          </Link>
          <Link className="text-slate-300 no-underline hover:text-white" href={`/${locale}/prices`}>
            {copy.nav.prices}
          </Link>
          <Link className="text-slate-300 no-underline hover:text-white" href={`/${locale}/contacts`}>
            {copy.nav.contacts}
          </Link>
        </div>
      </div>
    </footer>
  );
}
