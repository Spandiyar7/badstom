import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import MobileContactBar from "@/components/MobileContactBar";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { locales, type Locale } from "@/content/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader locale={locale as Locale} />
      <main className="pb-20 md:pb-0">{children}</main>
      <SiteFooter locale={locale as Locale} />
      <MobileContactBar locale={locale as Locale} />
    </div>
  );
}
