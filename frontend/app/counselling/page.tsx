import type { Metadata } from "next";
import {
  CalendarDays,
  CircleDollarSign,
  GraduationCap,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { EnquiryForm, type Field } from "@/components/enquiry-form";
import { IMAGES } from "@/components/site-data";
import { PageHero, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free Counselling",
};

const BOOKING_FIELDS: Field[] = [
  { label: "Full Name" },
  { label: "Email", type: "email" },
  { label: "Phone", type: "tel" },
  {
    label: "Education Level",
    options: ["+2", "Bachelor's", "Master's", "Other"],
  },
  {
    label: "Interested Program",
    options: [
      "Japanese Language",
      "Vocational",
      "Undergraduate",
      "Graduate",
      "Not sure yet",
    ],
  },
  { label: "Preferred Date", type: "date" },
  {
    label: "Preferred Time",
    options: ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"],
  },
  {
    label: "Message",
    type: "textarea",
    wide: true,
    placeholder: "What would you like to discuss?",
  },
];

const BENEFITS: readonly [LucideIcon, string, string][] = [
  [CircleDollarSign, "Completely free", "No hidden fees or obligation."],
  [UserRound, "Personalized", "Advice based on your academic profile."],
  [GraduationCap, "Student-focused", "Your goals and wellbeing come first."],
  [CalendarDays, "Flexible", "Choose a time that works for you."],
];

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Free Counselling"
        title="Book your free counselling session."
        text="A personal, no-pressure conversation to understand your goals and help you find the right next step."
        image={IMAGES.study}
      />
      <section className="section">
        <div className="container booking-layout">
          <div>
            <SectionTitle
              eyebrow="Your first step"
              title="30 minutes can bring real clarity."
            />
            <div className="booking-benefits">
              {BENEFITS.map(([Icon, t, d]) => (
                <article key={t}>
                  <Icon />
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="counsellor-note">
              <img src={IMAGES.student2} alt="Counsellor" />
              <div>
                <strong>Not sure what to ask?</strong>
                <p>
                  That&apos;s completely fine. We will guide the conversation.
                </p>
              </div>
            </div>
          </div>
          <div className="form-card">
            <h2>Choose your session</h2>
            <p>
              Tell us a little about yourself and your preferred time.
            </p>
            <EnquiryForm fields={BOOKING_FIELDS} button="Book Counselling" />
          </div>
        </div>
      </section>
    </>
  );
}
