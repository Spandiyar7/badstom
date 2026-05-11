import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import DoctorCard from "@/components/DoctorCard";
import SectionTitle from "@/components/SectionTitle";
import { getSiteContent, type Locale } from "@/content/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return {
    title: copy.nav.doctors,
    description: copy.meta.doctors,
  };
}

export default async function DoctorsPage({ params }: PageProps) {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title={copy.nav.doctors} text={copy.doctorsIntro} />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.doctors.map((doctor) => (
            <DoctorCard key={doctor.name} doctor={doctor} />
          ))}
        </div>
        <div className="mt-10 max-w-2xl">
          <AppointmentForm locale={locale as Locale} />
        </div>
      </div>
    </section>
  );
}
