"use server";

// Server Action behind the enquiry / booking form (components/enquiry-form.tsx).
// It runs only on the Next.js server, so the EMAILJS_* keys never reach the browser.
// Order of work: spam checks -> validation -> rate limit -> send with EmailJS.
// The EmailJS template decides who receives the email (tokyoisesaki88@gmail.com).

import { headers } from "next/headers";
import {
  ENQUIRY_FALLBACK_MESSAGE,
  ENQUIRY_FIELDS,
  isFieldRequired,
  type EnquiryField,
  type EnquiryState,
} from "@/lib/enquiry-fields";

const TIME_ZONE = "Asia/Kathmandu";
const MIN_FILL_TIME_MS = 3_000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const EMAILJS_URL = "https://api.emailjs.com/api/v1.0/email/send";
const EMAILJS_TIMEOUT_MS = 10_000;

const SUCCESS_MESSAGE =
  "We have received your request and will contact you soon.";
const RATE_LIMIT_MESSAGE =
  "You have sent several requests in a short time. Please wait 10 minutes and try again, or call us on 061-577526 or 9846574759.";

// ---------------------------------------------------------------------------
// Rate limit: max 5 send attempts per IP address in 10 minutes.
// Kept in server memory, so it resets when the server restarts and is not
// shared between several server instances. That is enough for one small site.
// ---------------------------------------------------------------------------
const attemptsByIp = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Drop old entries now and then so the map cannot grow forever.
  if (attemptsByIp.size > 1000) {
    for (const [key, times] of attemptsByIp) {
      if (times.every((t) => t <= windowStart)) attemptsByIp.delete(key);
    }
  }

  const recent = (attemptsByIp.get(ip) ?? []).filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT_MAX) {
    attemptsByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  attemptsByIp.set(ip, recent);
  return false;
}

async function getClientIp(): Promise<string> {
  const h = await headers();
  // The first address in x-forwarded-for is the visitor; later ones are proxies.
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip")?.trim() || "unknown";
}

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\- ]{7,20}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Reads one text value from FormData; files or missing values become "". */
function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

/** Collapses spaces and line breaks for one-line fields (also blocks header tricks). */
function singleLine(value: string): string {
  return value.replace(/\s+/g, " ");
}

/** Today's date in Nepal as YYYY-MM-DD, so "today" matches the office calendar. */
function todayInNepal(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function isRealDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

/** "2026-12-20" -> "Sun, 20 Dec 2026" */
function formatDate(value: string): string {
  const [y, m, d] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Field label without the "(optional)" hint, for error messages and the email. */
function plainLabel(field: EnquiryField): string {
  return field.label.replace(/\s*\(optional\)\s*$/i, "");
}

/** Checks one field. Returns an error message, or null if the value is fine. */
function checkField(field: EnquiryField, value: string): string | null {
  const label = plainLabel(field);

  if (!value) {
    if (!isFieldRequired(field)) return null;
    return field.options
      ? `Please choose your ${label.toLowerCase()}.`
      : `Please enter your ${label.toLowerCase()}.`;
  }

  if (field.options) {
    return field.options.includes(value)
      ? null
      : "Please choose one of the options in the list.";
  }

  switch (field.name) {
    case "fullName":
      return value.length >= 2 && value.length <= 100
        ? null
        : "Your name must be between 2 and 100 characters.";
    case "email":
      return value.length <= 254 && EMAIL_PATTERN.test(value)
        ? null
        : "Please enter a valid email address, for example name@example.com.";
    case "phone":
      return PHONE_PATTERN.test(value)
        ? null
        : "Please enter a phone number of 7 to 20 characters, using only digits, spaces, + and -.";
    case "message":
      return value.length >= 10 && value.length <= 2000
        ? null
        : "Your message must be between 10 and 2000 characters.";
    case "preferredDate":
      if (!isRealDate(value)) return "Please choose a valid date.";
      return value >= todayInNepal()
        ? null
        : "Please choose today or a later date.";
    default:
      return value.length <= 200 ? null : "This answer is too long.";
  }
}

// ---------------------------------------------------------------------------
// Email
// ---------------------------------------------------------------------------
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmail(
  values: Record<string, string>,
  page: string,
  submittedAt: string,
) {
  const rows: [string, string][] = ENQUIRY_FIELDS.map((field) => {
    const raw = values[field.name];
    const shown =
      field.name === "preferredDate" && raw ? formatDate(raw) : raw;
    return [plainLabel(field), shown || "Not given"];
  });
  rows.push(["Sent from page", page], ["Submitted", submittedAt]);

  const name = values.fullName;
  const subject = values.preferredDate
    ? `New counselling booking: ${name}, ${formatDate(values.preferredDate)}${
        values.preferredTime ? ` ${values.preferredTime}` : ""
      }`
    : `New counselling request: ${name}`;

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <th align="left" valign="top" style="padding:10px 14px;border-bottom:1px solid #e6e7eb;background:#f3f8f5;color:#0b3a24;font-weight:700;width:190px">${escapeHtml(label)}</th>
          <td valign="top" style="padding:10px 14px;border-bottom:1px solid #e6e7eb;color:#1f2937">${escapeHtml(value).replace(/\r?\n/g, "<br>")}</td>
        </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5">
    <h1 style="margin:0 0 6px;font-size:20px;color:#027a3c">${escapeHtml(subject)}</h1>
    <p style="margin:0 0 18px;color:#687182">Sent by the enquiry form on the Tokyo Isesaki website. Reply to this email to answer ${escapeHtml(name)} directly.</p>
    <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e6e7eb">${htmlRows}
    </table>
  </body>
</html>`;

  const text = [
    subject,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `Reply to this email to answer ${name} directly.`,
  ].join("\n");

  return { subject, html, text };
}

// ---------------------------------------------------------------------------
// The Server Action
// ---------------------------------------------------------------------------
export async function sendEnquiry(
  _previousState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const now = Date.now();

  // 1. Spam traps. Bots get a normal-looking success so they do not retry,
  //    but nothing is sent.
  //    startedAt is filled in by JavaScript. If it is missing or not a valid
  //    number (for example, the visitor has JavaScript turned off), we do not
  //    treat it as spam: the honeypot and rate limit still apply.
  const honeypot = readText(formData, "company");
  const startedAtText = readText(formData, "startedAt");
  const startedAt = Number(startedAtText);
  const hasStartedAt =
    startedAtText !== "" && Number.isFinite(startedAt) && startedAt > 0;
  const tooFast = hasStartedAt && now - startedAt < MIN_FILL_TIME_MS;
  if (honeypot || tooFast) {
    return { ok: true, message: SUCCESS_MESSAGE, submissionId: now };
  }

  // 2. Validation (the real check; the browser's "required" is only a helper).
  const values: Record<string, string> = {};
  const fieldErrors: Record<string, string> = {};
  for (const field of ENQUIRY_FIELDS) {
    const raw = readText(formData, field.name);
    const value = field.type === "textarea" ? raw : singleLine(raw);
    values[field.name] = value;
    const error = checkField(field, value);
    if (error) fieldErrors[field.name] = error;
  }
  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  // 3. Rate limit (counts every request that would send an email).
  if (isRateLimited(await getClientIp(), now)) {
    console.warn("[enquiry] Rate limit reached, request not sent.");
    return { ok: false, message: RATE_LIMIT_MESSAGE };
  }

  // 4. Send with EmailJS (server-side REST API). All four settings are needed.
  const emailjs = {
    EMAILJS_SERVICE_ID: process.env.EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID: process.env.EMAILJS_TEMPLATE_ID,
    EMAILJS_PUBLIC_KEY: process.env.EMAILJS_PUBLIC_KEY,
    EMAILJS_PRIVATE_KEY: process.env.EMAILJS_PRIVATE_KEY,
  };
  const missing = Object.entries(emailjs)
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (missing.length > 0) {
    console.error(
      `[enquiry] Missing settings: ${missing.join(", ")}. Enquiry from ${values.fullName} was not sent.`,
    );
    return { ok: false, message: ENQUIRY_FALLBACK_MESSAGE };
  }

  const pageValue = readText(formData, "page");
  const page =
    pageValue.startsWith("/") && pageValue.length <= 200 ? pageValue : "Unknown";
  const submittedAt = `${new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date(now))} (Nepal time)`;
  const { subject, html } = buildEmail(values, page, submittedAt);

  try {
    const response = await fetch(EMAILJS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: emailjs.EMAILJS_SERVICE_ID,
        template_id: emailjs.EMAILJS_TEMPLATE_ID,
        user_id: emailjs.EMAILJS_PUBLIC_KEY,
        accessToken: emailjs.EMAILJS_PRIVATE_KEY,
        template_params: {
          subject,
          html,
          reply_to: values.email,
          from_name: values.fullName,
        },
      }),
      signal: AbortSignal.timeout(EMAILJS_TIMEOUT_MS),
    });

    // EmailJS answers 200 "OK" only when it accepted the email.
    if (response.status !== 200) {
      const detail = (await response.text().catch(() => "")).slice(0, 300);
      console.error(
        `[enquiry] EmailJS error ${response.status} ${detail} (enquiry from ${values.fullName})`,
      );
      return { ok: false, message: ENQUIRY_FALLBACK_MESSAGE };
    }

    console.info(`[enquiry] EmailJS accepted the enquiry from ${values.fullName}.`);
    return { ok: true, message: SUCCESS_MESSAGE, submissionId: now };
  } catch (err) {
    // Network failure or the 10-second timeout.
    console.error(
      `[enquiry] EmailJS error network ${err instanceof Error ? err.message : "unknown error"} (enquiry from ${values.fullName})`,
    );
    return { ok: false, message: ENQUIRY_FALLBACK_MESSAGE };
  }
}
