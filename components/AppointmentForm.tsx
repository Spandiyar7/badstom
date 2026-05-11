"use client";

import { useState, type FormEvent } from "react";
import { getSiteContent, type Locale } from "@/content/site";

type AppointmentFormProps = {
  locale: Locale;
};

export default function AppointmentForm({ locale }: AppointmentFormProps) {
  const copy = getSiteContent(locale);
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const consent = data.get("consent");

    if (!name || !phone || !consent) {
      setMessage(copy.form.requiredError);
      return;
    }

    setMessage(copy.form.success);
    form.reset();
  }

  return (
    <form id="appointment" onSubmit={handleSubmit} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-950">{copy.form.title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{copy.form.description}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          {copy.form.name}
          <input
            name="name"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            autoComplete="name"
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          {copy.form.phone}
          <input
            name="phone"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            autoComplete="tel"
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          {copy.form.service}
          <select
            name="service"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            defaultValue=""
          >
            <option value="" disabled>
              {copy.form.service}
            </option>
            {copy.form.serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700 md:row-span-2">
          {copy.form.comment}
          <textarea
            name="comment"
            rows={5}
            className="mt-2 w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>
        <label className="flex gap-3 text-sm leading-6 text-slate-600">
          <input name="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600" />
          <span>{copy.form.consent}</span>
        </label>
      </div>

      {message ? <p className="mt-4 rounded-md bg-teal-50 px-3 py-2 text-sm text-teal-800">{message}</p> : null}

      <button
        type="submit"
        className="mt-5 rounded-md bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
      >
        {copy.form.submit}
      </button>
    </form>
  );
}
