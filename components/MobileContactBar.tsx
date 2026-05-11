import Link from "next/link";
import { getSiteContent, type Locale } from "@/content/site";

type MobileContactBarProps = {
  locale: Locale;
};

export default function MobileContactBar({ locale }: MobileContactBarProps) {
  const copy = getSiteContent(locale);
  const phoneHref = `tel:${copy.phone.replace(/\D/g, "")}`;
  const whatsAppHref = `https://wa.me/${copy.whatsapp.replace(/\D/g, "")}`;

  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-2 rounded-md border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur md:hidden">
      <a className="rounded-md px-2 py-2 text-center text-xs font-semibold text-slate-700 no-underline" href={phoneHref}>
        {copy.mobileBar.call}
      </a>
      <a className="rounded-md px-2 py-2 text-center text-xs font-semibold text-slate-700 no-underline" href={whatsAppHref}>
        {copy.mobileBar.write}
      </a>
      <Link
        className="rounded-md bg-teal-700 px-2 py-2 text-center text-xs font-semibold text-white no-underline"
        href={`/${locale}/contacts#appointment`}
      >
        {copy.mobileBar.appointment}
      </Link>
    </nav>
  );
}
