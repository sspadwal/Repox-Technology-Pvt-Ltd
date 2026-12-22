"use client";

import { type FormEvent, useState } from "react";

export default function ContactForm() {
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      setError("Please complete all fields before continuing.");
      return;
    }

    const query = new URLSearchParams({
      subject: `Website inquiry from ${name.trim()}`,
      body: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    });

    window.location.href = `mailto:info@repoxtechnology.com?${query.toString()}`;
  };

  return (
    <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold text-[#e2e8f5]">Name</span>
          <input
            autoComplete="name"
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            name="name"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-[#e2e8f5]">Email</span>
          <input
            autoComplete="email"
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            name="email"
            required
            type="email"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-semibold text-[#e2e8f5]">Message</span>
        <textarea
          className="mt-1.5 w-full resize-y rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          name="message"
          required
          rows={3}
        />
      </label>

      {error && (
        <p className="text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      )}

      <button
        className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6fea]"
        type="submit"
      >
        Continue to email
      </button>
      <p className="text-xs leading-5 text-[#c3d0ec]">
        This opens your email app with your message ready to send.
      </p>
    </form>
  );
}
