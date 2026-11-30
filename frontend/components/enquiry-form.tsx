"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export type Field = {
  label: string;
  type?: string;
  options?: string[];
  wide?: boolean;
  placeholder?: string;
  /** Defaults to true (date fields default to optional). */
  required?: boolean;
};

export function EnquiryForm({
  fields,
  button = "Send Enquiry",
}: {
  fields: Field[];
  button?: string;
}) {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form className="form-grid" onSubmit={submit}>
      {fields.map((field) => (
        <label key={field.label} className={field.wide ? "field-wide" : ""}>
          <span>{field.label}</span>
          {field.options ? (
            <select required={field.required ?? true} defaultValue="">
              <option value="" disabled>
                Select an option
              </option>
              {field.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : field.type === "textarea" ? (
            <textarea rows={5} placeholder={field.placeholder} />
          ) : (
            <input
              required={field.required ?? field.type !== "date"}
              type={field.type || "text"}
              placeholder={
                field.placeholder || `Enter ${field.label.toLowerCase()}`
              }
            />
          )}
        </label>
      ))}
      <div className="field-wide form-submit">
        <button className="btn btn-primary" type="submit">
          {sent ? "Thank you — we'll be in touch" : button}
          <ArrowRight size={18} />
        </button>
        {sent && (
          <p className="form-success">
            Your request has been received. A counsellor will contact you
            shortly.
          </p>
        )}
      </div>
    </form>
  );
}
