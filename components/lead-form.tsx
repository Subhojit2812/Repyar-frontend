"use client";

import { useState } from "react";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  fleetSize: string;
  city: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  fleetSize: "",
  city: "",
  message: ""
};

type LeadFormProps = {
  compact?: boolean;
};

export function LeadForm({ compact = false }: LeadFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to submit your request.");
      }

      setStatus("success");
      setMessage(
        payload.message ??
          "Thanks. Your request has been received and the Repyar team can follow up from here."
      );
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your request."
      );
    }
  }

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  }

  return (
    <div
      className={`rounded-[32px] border border-white/10 bg-[#0a1118]/92 p-6 shadow-[0_20px_48px_rgba(0,0,0,0.22)] backdrop-blur ${
        compact ? "md:p-7" : "md:p-8"
      }`}
    >
      <h3 className="text-[1.35rem] font-semibold tracking-[-0.04em] text-white">
        Request a Demo
      </h3>
      <p className="mt-3 max-w-[34rem] text-[0.95rem] font-normal leading-6 text-white/62">
        Share your details and our team will reach out to schedule a walkthrough.
      </p>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Jordan Lee"
              className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40 focus:bg-white/[0.06]"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="company">
              Company
            </label>
            <input
              id="company"
              name="company"
              autoComplete="organization"
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              placeholder="Atlas Freight"
              className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40 focus:bg-white/[0.06]"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="email">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="fleetops@atlasfreight.com"
              className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40 focus:bg-white/[0.06]"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="phone">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              autoComplete="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="+1 (555) 247-1180"
              className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40 focus:bg-white/[0.06]"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="fleetSize">
              Fleet size
            </label>
            <select
              id="fleetSize"
              name="fleetSize"
              value={form.fleetSize}
              onChange={(event) => updateField("fleetSize", event.target.value)}
              className="w-full rounded-[18px] border border-white/10 bg-[#111922] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40"
              required
            >
              <option value="">Select fleet size</option>
              <option value="1-10">1-10 vehicles</option>
              <option value="11-50">11-50 vehicles</option>
              <option value="51-200">51-200 vehicles</option>
              <option value="200+">200+ vehicles</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="city">
              Primary city or region
            </label>
            <input
              id="city"
              name="city"
              autoComplete="address-level2"
              value={form.city}
              onChange={(event) => updateField("city", event.target.value)}
              placeholder="Dallas, TX"
              className="w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40 focus:bg-white/[0.06]"
              required
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[0.92rem] font-medium text-white/74" htmlFor="message">
              Operational context
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Tell us about your fleet size, repair volume, and what you want to improve."
              className="min-h-[132px] w-full rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-[#008c8c]/40 focus:bg-white/[0.06]"
            />
          </div>
        </div>

        <p
          className={`min-h-6 text-sm ${
            status === "error"
              ? "text-[#ff93a0]"
              : status === "success"
                ? "text-[#8dd7d7]"
                : "text-white/50"
          }`}
          aria-live="polite"
        >
          {message}
        </p>

        <button
          className="inline-flex w-full items-center justify-center rounded-full border border-[#d72638]/40 bg-[#d72638]/14 px-6 py-4 text-sm font-medium uppercase tracking-[0.22em] text-white shadow-[0_16px_36px_rgba(215,38,56,0.18)] transition hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70"
          disabled={status === "loading"}
          type="submit"
        >
          <span>{status === "loading" ? "Sending Request..." : "Request Demo"}</span>
        </button>
      </form>
    </div>
  );
}
