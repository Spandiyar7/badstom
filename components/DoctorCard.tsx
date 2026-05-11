import type { Doctor } from "@/content/site";

type DoctorCardProps = {
  doctor: Doctor;
};

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-28 w-28 items-center justify-center rounded-md bg-teal-50 text-2xl font-bold text-teal-700">
        AA
      </div>
      <h2 className="mt-5 text-xl font-semibold text-slate-950">{doctor.name}</h2>
      <p className="mt-1 text-sm font-medium text-teal-700">{doctor.role}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{doctor.description}</p>
    </article>
  );
}
