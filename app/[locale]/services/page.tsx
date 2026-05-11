import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import { getSiteContent, type Locale } from "@/content/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return {
    title: copy.nav.services,
    description: copy.meta.services,
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title={copy.nav.services} text={copy.servicesIntro} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
        <div className="mt-10 max-w-2xl">
          <AppointmentForm locale={locale as Locale} />
        </div>
      </div>
    </section>
  );
}
