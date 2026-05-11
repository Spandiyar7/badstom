import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import SectionTitle from "@/components/SectionTitle";
import { getSiteContent, type Locale } from "@/content/site";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return {
    title: copy.nav.reviews,
    description: copy.meta.reviews,
  };
}

export default async function ReviewsPage({ params }: PageProps) {
  const { locale } = await params;
  const copy = getSiteContent(locale);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title={copy.nav.reviews} text={copy.reviewsIntro} />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {copy.reviews.map((review) => (
            <blockquote key={review.text} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm leading-6 text-slate-700">“{review.text}”</p>
              <footer className="mt-4 text-sm font-semibold text-slate-950">{review.author}</footer>
            </blockquote>
          ))}
        </div>
        <div className="mt-10 max-w-2xl">
          <AppointmentForm locale={locale as Locale} />
        </div>
      </div>
    </section>
  );
}
