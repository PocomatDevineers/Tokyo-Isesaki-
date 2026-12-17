// The enquiry / booking form fields, shared by the form (components/enquiry-form.tsx)
// and the Server Action that checks and emails each submission
// (app/actions/send-enquiry.ts). Keeping one list means the server always
// validates exactly the fields, required flags and options the visitor sees.

export type EnquiryField = {
  /** FormData key, also used for the input id. */
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "textarea";
  options?: readonly string[];
  wide?: boolean;
  placeholder?: string;
  /** Defaults: inputs and selects are required, date and textarea are optional. */
  required?: boolean;
};

// One form for both general enquiries and counselling bookings.
// Preferred date/time are optional: fill them in to request a counselling session.
export const ENQUIRY_FIELDS: readonly EnquiryField[] = [
  { name: "fullName", label: "Full Name" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone Number", type: "tel" },
  {
    name: "educationLevel",
    label: "Education Level",
    options: ["+2", "Bachelor's", "Master's", "Other"],
  },
  {
    name: "program",
    label: "Interested Program",
    options: [
      "Japanese Language Classes",
      "Vocational",
      "Undergraduate",
      "Graduate",
      "Japan Work / SSW Counselling",
      "Not sure yet",
    ],
  },
  {
    name: "course",
    label: "Interested Course",
    options: [
      "Japanese Language",
      "Business",
      "IT & Technology",
      "Engineering",
      "Hospitality",
      "Other",
    ],
  },
  {
    name: "destination",
    label: "Preferred Japan Destination",
    options: ["Tokyo", "Osaka", "Kyoto", "Nagoya", "Fukuoka", "Not sure yet"],
  },
  {
    name: "preferredDate",
    label: "Preferred Counselling Date (optional)",
    type: "date",
    required: false,
  },
  {
    name: "preferredTime",
    label: "Preferred Time (optional)",
    required: false,
    options: [
      "7:00 AM",
      "9:00 AM",
      "11:00 AM",
      "1:00 PM",
      "3:00 PM",
      "5:00 PM",
    ],
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    wide: true,
    placeholder: "Tell us about your study or work goals in Japan",
  },
];

export function isFieldRequired(field: EnquiryField): boolean {
  return field.required ?? (field.type !== "date" && field.type !== "textarea");
}

/** What the Server Action returns to the form (useActionState). */
export type EnquiryState = {
  /** null before the first submission. */
  ok: boolean | null;
  message?: string;
  /** Field name -> error text. */
  fieldErrors?: Record<string, string>;
  /** Changes on every successful submission, so the form knows to reset. */
  submissionId?: number;
};

export const ENQUIRY_INITIAL_STATE: EnquiryState = { ok: null };

export const ENQUIRY_FALLBACK_MESSAGE =
  "Sorry, we couldn't send your request. Please call us on 061-577526 or 9846574759, or email tokyoisesaki88@gmail.com.";
