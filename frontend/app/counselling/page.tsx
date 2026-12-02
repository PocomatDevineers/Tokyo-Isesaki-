import type { Metadata } from "next";
import Image from "next/image";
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
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Free Japan Study Counselling",
  description:
    "Book a free 1-on-1 Japan study or work counselling session in Pokhara to plan Japanese language classes, school admissions, COE documents, and visa preparation.",
  path: "/counselling",
});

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
      "Japanese Language Classes",
      "Vocational",
      "Undergraduate",
      "Graduate",
      "Japan Work / SSW Counselling",
      "Not sure yet",
    ],
  },
  { label: "Preferred Date", type: "date" },
  {
    label: "Preferred Time (Sun–Fri, 6 AM – 6 PM)",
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
        path="/counselling"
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
              <Image
                src={IMAGES.student2}
                alt="Counsellor"
                width={52}
                height={52}
                sizes="52px"
              />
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
