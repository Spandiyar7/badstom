import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import PriceTable from "@/components/PriceTable";
import SectionTitle from "@/components/SectionTitle";
import { getSiteContent, type Locale } from "@/content/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return {
    title: copy.nav.prices,
    description: copy.meta.prices,
  };
}

export default async function PricesPage({ params }: PageProps) {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title={copy.nav.prices} text={copy.pricesIntro} />
        <div className="mt-8">
          <PriceTable rows={copy.prices} labels={copy.priceTable} />
        </div>
        <div className="mt-10 max-w-2xl">
          <AppointmentForm locale={locale as Locale} />
        </div>
      </div>
    </section>
  );
}
