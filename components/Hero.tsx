import Link from "next/link";
import { getSiteContent, type Locale } from "@/content/site";

type HeroProps = {
  locale: Locale;
};

export default function Hero({ locale }: HeroProps) {
  const copy = getSiteContent(locale);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: `url('${basePath}/clinic-room.svg')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/88 to-slate-900/55" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:min-h-[600px] md:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-200">{copy.hero.eyebrow}</p>
        <h1 className="mt-4 text-6xl font-bold leading-none tracking-tight md:text-8xl">{copy.hero.title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 md:text-lg">{copy.hero.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/${locale}/contacts#appointment`}
            className="rounded-md bg-teal-500 px-5 py-3 text-center font-semibold text-slate-950 no-underline hover:bg-teal-400"
          >
            {copy.hero.primaryCta}
          </Link>
          <Link
            href={`/${locale}/services`}
            className="rounded-md border border-white/30 px-5 py-3 text-center font-semibold text-white no-underline hover:bg-white/10"
          >
            {copy.hero.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
