import Link from "next/link";

export default function RootPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-xl rounded-md border border-white/10 bg-white/5 p-6">
        <p className="text-sm uppercase tracking-wide text-teal-200">Ар-Ай / Ar-Ay</p>
        <h1 className="mt-3 text-3xl font-bold">Выберите язык</h1>
        <div className="mt-6 flex gap-3">
          <Link className="rounded-md bg-teal-500 px-4 py-2 font-semibold text-slate-950 no-underline" href="/ru">
            Русский
          </Link>
          <Link className="rounded-md border border-white/30 px-4 py-2 font-semibold text-white no-underline" href="/kk">
            Қазақша
          </Link>
        </div>
      </div>
    </main>
  );
}
