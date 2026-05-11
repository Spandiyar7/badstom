type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  level?: "h1" | "h2";
};

export default function SectionTitle({ eyebrow, title, text, level = "h1" }: SectionTitleProps) {
  const Heading = level;

  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">{eyebrow}</p> : null}
      <Heading className="mt-2 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">{title}</Heading>
      {text ? <p className="mt-3 text-base leading-7 text-slate-600">{text}</p> : null}
    </div>
  );
}
