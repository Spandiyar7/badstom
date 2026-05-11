import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import ContactBlock from "@/components/ContactBlock";
import SectionTitle from "@/components/SectionTitle";
import { getSiteContent, type Locale } from "@/content/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return {
    title: copy.nav.contacts,
    description: copy.meta.contacts,
  };
}

export default async function ContactsPage({ params }: PageProps) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const copy = getSiteContent(locale);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title={copy.nav.contacts} text={copy.meta.contacts} />
        <div className="mt-8">
          <ContactBlock locale={typedLocale} />
        </div>
        <div className="mt-10 max-w-2xl">
          <AppointmentForm locale={typedLocale} />
        </div>
      </div>
    </section>
  );
}
