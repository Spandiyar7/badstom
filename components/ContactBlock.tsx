import { getSiteContent, type Locale } from "@/content/site";

type ContactBlockProps = {
  locale: Locale;
};

export default function ContactBlock({ locale }: ContactBlockProps) {
  const copy = getSiteContent(locale);

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
      <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">{copy.contacts.title}</h2>
        <dl className="mt-5 space-y-4 text-sm">
          <div>
            <dt className="font-semibold text-slate-950">{copy.contacts.phoneLabel}</dt>
            <dd className="mt-1 text-slate-600">{copy.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">{copy.contacts.whatsappLabel}</dt>
            <dd className="mt-1 text-slate-600">{copy.whatsapp}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">{copy.contacts.addressLabel}</dt>
            <dd className="mt-1 text-slate-600">{copy.address}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">{copy.contacts.scheduleLabel}</dt>
            <dd className="mt-1 text-slate-600">{copy.schedule}</dd>
          </div>
        </dl>
      </div>
      <div className="flex min-h-[280px] items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-100 p-6 text-center text-sm font-medium text-slate-500">
        {copy.contacts.mapPlaceholder}
      </div>
    </div>
  );
}
