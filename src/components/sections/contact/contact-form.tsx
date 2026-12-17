"use client";

import { Send } from "lucide-react";

import { siteConfig } from "@/config/site";
import { contactSubjects } from "@/data/contact";

// 16px text below desktop: iPhones zoom the page in on smaller form fields.
const fieldClass =
  "focus:border-brand-light focus:ring-brand-light/45 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-base text-stone-900 shadow-[inset_0_1px_2px_rgb(60_20_20/0.1)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-stone-400 focus:ring-2 motion-reduce:transition-none lg:text-sm";

// There is no backend: submitting opens the visitor's email app with the
// message filled in, addressed to the conference email.
export function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const body = `${message}\n\n— ${name}`;
    const params = new URLSearchParams({
      subject: `[${siteConfig.shortName} ${siteConfig.year}] ${subject}`,
      body,
    });
    // URLSearchParams encodes spaces as "+", which mail apps show literally.
    window.location.href = `mailto:${siteConfig.contact.email}?${params
      .toString()
      .replace(/\+/g, "%20")}`;
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label
          htmlFor="contact-name"
          className="text-[13px] font-medium text-white/85"
        >
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Full name"
          className={`${fieldClass} mt-1.5`}
        />
      </div>
      <div>
        <label
          htmlFor="contact-subject"
          className="text-[13px] font-medium text-white/85"
        >
          Subject
        </label>
        <select
          id="contact-subject"
          name="subject"
          className={`${fieldClass} mt-1.5`}
        >
          {contactSubjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="text-[13px] font-medium text-white/85"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="How can we help?"
          className={`${fieldClass} mt-1.5 resize-y`}
        />
      </div>
      <button
        type="submit"
        className="btn-bevel btn-gold group inline-flex h-10 w-full items-center justify-center gap-1.5 px-4 text-[13px] font-semibold"
      >
        Send message
        <Send
          aria-hidden="true"
          className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </button>
      <p className="text-center text-xs text-white/60">
        Opens your email app with the message ready to send.
      </p>
    </form>
  );
}
