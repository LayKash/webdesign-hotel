"use client";

import { useState } from "react";

interface ContactFormProps {
  fields: string[];
}

const fieldConfig: Record<string, { label: string; type: string; rows?: number }> = {
  name: { label: "Full Name", type: "text" },
  email: { label: "Email Address", type: "email" },
  phone: { label: "Phone Number", type: "tel" },
  dates: { label: "Preferred Dates", type: "text" },
  guests: { label: "Number of Guests", type: "number" },
  message: { label: "Message", type: "textarea", rows: 5 },
};

export default function ContactForm({ fields }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-12">
        <h3 className="text-2xl font-serif font-semibold mb-4">Thank You</h3>
        <p className="text-neutral-600">We&apos;ll be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-6"
    >
      {fields.map((field) => {
        const config = fieldConfig[field] || { label: field, type: "text" };
        return (
          <div key={field}>
            <label className="block text-xs font-medium tracking-[0.15em] uppercase text-neutral-700 mb-2">
              {config.label}
            </label>
            {config.type === "textarea" ? (
              <textarea
                name={field}
                rows={config.rows || 4}
                className="w-full px-4 py-3 border border-neutral-200 rounded-sm focus:border-primary-600 focus:outline-none transition-colors"
              />
            ) : (
              <input
                type={config.type}
                name={field}
                className="w-full px-4 py-3 border border-neutral-200 rounded-sm focus:border-primary-600 focus:outline-none transition-colors"
              />
            )}
          </div>
        );
      })}
      <button
        type="submit"
        className="w-full px-8 py-4 bg-primary-700 text-white text-sm font-medium tracking-[0.15em] uppercase hover:bg-primary-800 transition-colors"
      >
        Send Enquiry
      </button>
    </form>
  );
}
