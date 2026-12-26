"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8"
    >
      {submitted ? (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Thank you! Your message has been received. We will get back to you shortly.
        </div>
      ) : null}

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-[#1d1d1f]"
        >
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-zinc-400 outline-none focus:border-[#0071e3]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-medium text-[#1d1d1f]"
        >
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-zinc-400 outline-none focus:border-[#0071e3]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-[#1d1d1f]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you?"
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-[#1d1d1f] placeholder:text-zinc-400 outline-none focus:border-[#0071e3]"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071e3] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0077ed]"
      >
        Send Message
      </button>
    </form>
  );
}
