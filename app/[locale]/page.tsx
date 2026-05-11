import type { Metadata } from "next";
import Link from "next/link";
import AppointmentForm from "@/components/AppointmentForm";
import ContactBlock from "@/components/ContactBlock";
import DoctorCard from "@/components/DoctorCard";
import Hero from "@/components/Hero";
import PriceTable from "@/components/PriceTable";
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
    title: copy.clinicName,
    description: copy.meta.home,
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const copy = getSiteContent(locale);

  return (
    <>
      <Hero locale={typedLocale} />

      <section className="bg-white py-12">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-4">
          {copy.benefits.map((benefit) => (
            <div key={benefit} className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {benefit}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[1fr_.8fr]">
          <div className="rounded-md bg-slate-950 p-6 text-white">
            <p className="text-5xl font-bold text-teal-300">01</p>
            <h2 className="mt-6 text-3xl font-bold">{copy.caseStudy.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{copy.caseStudy.subtitle}</p>
            <h3 className="mt-8 text-xl font-semibold">{copy.caseStudy.name}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{copy.caseStudy.description}</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{copy.caseStudy.durationLabel}</p>
            <p className="mt-2 text-4xl font-bold text-slate-950">{copy.caseStudy.duration}</p>
            <ol className="mt-8 space-y-3">
              {copy.caseStudy.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-slate-700">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-teal-700 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle level="h2" title={copy.nav.services} text={copy.servicesIntro} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.services.slice(0, 4).map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
          <Link
            className="mt-6 inline-flex rounded-md border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 no-underline hover:bg-teal-50"
            href={`/${locale}/services`}
          >
            {copy.nav.services}
          </Link>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle level="h2" title={copy.nav.prices} text={copy.pricesIntro} />
          <div className="mt-8">
            <PriceTable rows={copy.prices.slice(0, 5)} labels={copy.priceTable} />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle level="h2" title={copy.nav.doctors} text={copy.doctorsIntro} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {copy.doctors.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[.9fr_1.1fr]">
          <SectionTitle level="h2" title={copy.clinic.title} text={copy.clinic.text} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{copy.clinic.equipmentTitle}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {copy.clinic.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{copy.clinic.documentsTitle}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {copy.clinic.documents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_.9fr]">
          <ContactBlock locale={typedLocale} />
          <AppointmentForm locale={typedLocale} />
        </div>
      </section>
    </>
  );
}
