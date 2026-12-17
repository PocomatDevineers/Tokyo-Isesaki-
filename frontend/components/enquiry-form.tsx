"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { sendEnquiry } from "@/app/actions/send-enquiry";
import {
  ENQUIRY_FIELDS,
  ENQUIRY_INITIAL_STATE,
  isFieldRequired,
} from "@/lib/enquiry-fields";

const AUTOCOMPLETE: Record<string, string> = {
  fullName: "name",
  email: "email",
  phone: "tel",
};

/**
 * The enquiry / booking form. Each submission goes to the sendEnquiry Server
 * Action, which validates it and emails it to the office. The fields come from
 * lib/enquiry-fields.ts, the same list the server validates against.
 */
export function EnquiryForm({ button = "Send Enquiry" }: { button?: string }) {
  const [state, formAction, pending] = useActionState(
    sendEnquiry,
    ENQUIRY_INITIAL_STATE,
  );
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);

  // Spam check: the server ignores forms sent less than 3 seconds after this time.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  // After each answer from the server: reset on success, otherwise move focus
  // to the first problem (the disabled button lost focus while sending).
  useEffect(() => {
    if (state.ok === null) return;
    if (state.ok) {
      formRef.current?.reset();
      if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
      successRef.current?.focus();
      return;
    }
    const firstInvalid = ENQUIRY_FIELDS.find((f) => state.fieldErrors?.[f.name]);
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid.name}`)?.focus();
    } else {
      alertRef.current?.focus();
    }
  }, [state]);

  // Submit through a transition instead of letting React reset the form
  // automatically, so a visitor keeps what they typed when there are errors.
  // (Without JavaScript, the form's action attribute still works.)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  const sent = state.ok === true;
  const showAlert = state.ok === false && state.message;

  return (
    <form
      ref={formRef}
      className="form-grid"
      action={formAction}
      onSubmit={handleSubmit}
      aria-busy={pending}
    >
      {/* Honeypot: hidden from people; bots that fill it are ignored. */}
      <div className="visually-hidden" aria-hidden="true">
        <label>
          Company
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
        </label>
      </div>
      <input type="hidden" name="startedAt" ref={startedAtRef} />
      <input type="hidden" name="page" defaultValue={pathname} />

      {ENQUIRY_FIELDS.map((field) => {
        const id = `enquiry-${field.name}`;
        const error = state.ok === false ? state.fieldErrors?.[field.name] : undefined;
        const errorId = `${id}-error`;
        const common = {
          id,
          name: field.name,
          required: isFieldRequired(field),
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        } as const;

        return (
          <label key={field.name} className={field.wide ? "field-wide" : ""}>
            <span>{field.label}</span>
            {field.options ? (
              <select {...common} defaultValue="">
                <option value="" disabled>
                  Select an option
                </option>
                {field.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                {...common}
                rows={5}
                maxLength={2000}
                placeholder={field.placeholder}
              />
            ) : (
              <input
                {...common}
                type={field.type || "text"}
                maxLength={field.name === "fullName" ? 100 : undefined}
                autoComplete={AUTOCOMPLETE[field.name]}
                placeholder={
                  field.placeholder || `Enter ${field.label.toLowerCase()}`
                }
              />
            )}
            {error && (
              <small className="enquiry-field-error" id={errorId}>
                {error}
              </small>
            )}
          </label>
        );
      })}

      {showAlert && (
        <div
          ref={alertRef}
          className="field-wide enquiry-alert"
          role="alert"
          tabIndex={-1}
        >
          {state.message}
        </div>
      )}

      <div className="field-wide form-submit">
        <button
          className="btn btn-primary"
          type="submit"
          disabled={pending}
          aria-busy={pending}
        >
          {pending
            ? "Sending..."
            : sent
              ? "Thank you — we'll be in touch"
              : button}
          <ArrowRight size={18} />
        </button>
        <p
          ref={successRef}
          className="form-success"
          role="status"
          tabIndex={-1}
        >
          {sent && !pending ? state.message : null}
        </p>
      </div>
    </form>
  );
}
