"use client";

import { useState, type FormEvent } from "react";
import { restaurant } from "@/data/site";

type Form = { name: string; phone: string; date: string; time: string; guests: string; note: string };
const empty: Form = { name: "", phone: "", date: "", time: "19:30", guests: "2", note: "" };

const times = ["12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

function validate(f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2) e.name = "Who should we put the booking under?";
  if (!/^(?:\+94|94|0)?7\d{8}$/.test(f.phone.replace(/[\s\-()]/g, "")))
    e.phone = "A Sri Lankan mobile number, e.g. 077 123 4567.";
  if (!f.date) e.date = "Pick a date.";
  else if (new Date(`${f.date}T00:00`).getDay() === 1) e.date = "We're closed on Mondays.";
  return e;
}

export default function Reserve() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [done, setDone] = useState<Form | null>(null);

  const set = (key: keyof Form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length === 0) setDone(form);
  };

  const today = new Date().toISOString().slice(0, 10);

  const field = (key: keyof Form, label: string, input: React.ReactNode) => (
    <label className="block">
      <span className="label">{label}</span>
      {input}
      {errors[key] && (
        <span id={`${key}-err`} className="mt-1 block text-sm text-chili">
          {errors[key]}
        </span>
      )}
    </label>
  );

  return (
    <section id="visit" className="border-t border-line bg-paper-2 py-24 md:py-32">
      <div className="wrap grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-none">Come in</h2>
          <p className="mt-6 max-w-sm text-muted">
            We hold a few tables for walk-ins every night. For groups over eight, call us and
            we&rsquo;ll work something out.
          </p>

          <dl className="mt-12 grid gap-8 text-[0.9375rem] sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <div>
              <dt className="label mb-2">Address</dt>
              <dd>
                {restaurant.address.join(", ")}
                <br />
                <span className="text-muted">Opposite the old post office</span>
              </dd>
            </div>
            <div>
              <dt className="label mb-2">Phone</dt>
              <dd>{restaurant.phone}</dd>
            </div>
            <div className="sm:col-span-2 md:col-span-1 lg:col-span-2">
              <dt className="label mb-2">Hours</dt>
              <dd>
                <table className="w-full max-w-sm">
                  <tbody>
                    {restaurant.hours.map((h) => (
                      <tr key={h.days} className="border-b border-line">
                        <td className="py-1.5 pr-4">{h.days}</td>
                        <td className="py-1.5 text-right text-muted">{h.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          {done ? (
            <div className="border border-ink p-8" role="status">
              <p className="font-display text-3xl">See you then, {done.name.split(" ")[0]}.</p>
              <p className="mt-4 text-muted">
                Table for {done.guests} on{" "}
                {new Date(`${done.date}T00:00`).toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}{" "}
                at {done.time}.
              </p>
              <p className="mt-6 text-sm text-muted">
                We&rsquo;ll send you a text to confirm shortly.
              </p>
              <button
                type="button"
                className="link mt-6 text-[0.9375rem]"
                onClick={() => {
                  setDone(null);
                  setForm(empty);
                }}
              >
                Make another booking
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-7 sm:grid-cols-2">
              <div className="sm:col-span-2">
                {field(
                  "name",
                  "Name",
                  <input
                    className="field"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-err" : undefined}
                  />,
                )}
              </div>
              {field(
                "phone",
                "Mobile",
                <input
                  className="field"
                  type="tel"
                  autoComplete="tel"
                  placeholder="077 123 4567"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-err" : undefined}
                />,
              )}
              {field(
                "guests",
                "Guests",
                <select className="field" value={form.guests} onChange={(e) => set("guests", e.target.value)}>
                  {Array.from({ length: 8 }, (_, i) => String(i + 1)).map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>,
              )}
              {field(
                "date",
                "Date",
                <input
                  className="field"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(e) => set("date", e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "date-err" : undefined}
                />,
              )}
              {field(
                "time",
                "Time",
                <select className="field" value={form.time} onChange={(e) => set("time", e.target.value)}>
                  {times.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>,
              )}
              <div className="sm:col-span-2">
                {field(
                  "note",
                  "Anything we should know? (optional)",
                  <textarea
                    className="field resize-none"
                    rows={2}
                    value={form.note}
                    onChange={(e) => set("note", e.target.value)}
                  />,
                )}
              </div>
              <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                <button type="submit" className="btn">
                  Request a table
                </button>
                <span className="text-sm text-muted">We confirm every booking by text.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
