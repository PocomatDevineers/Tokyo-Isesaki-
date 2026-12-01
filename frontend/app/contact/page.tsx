import type { Metadata } from "next";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  FileText,
  GraduationCap,
  MapPin,
  MessageCircle,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { EnquiryForm, type Field } from "@/components/enquiry-form";
import { IMAGES } from "@/components/site-data";
import { PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us & Book Free Counselling",
  description:
    "Book a free Japan study or work counselling session or send an enquiry. Visit Tokyo Isesaki International Education Foundation Near Baby Land, Ward 9, New Road, Pokhara (Sun–Fri, 6 AM – 6 PM) or call +977 61-577526 / 984-6574759.",
  path: "/contact",
});

// One form for both general enquiries and counselling bookings.
// Preferred date/time are optional: fill them in to request a counselling session.
const CONTACT_FIELDS: Field[] = [
  { label: "Full Name" },
  { label: "Email", type: "email" },
  { label: "Phone Number", type: "tel" },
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
  {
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
    label: "Preferred Japan Destination",
    options: ["Tokyo", "Osaka", "Kyoto", "Nagoya", "Fukuoka", "Not sure yet"],
  },
  { label: "Preferred Counselling Date (optional)", type: "date", required: false },
  {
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
    label: "Message",
    type: "textarea",
    wide: true,
    placeholder: "Tell us about your study or work goals in Japan",
  },
];

// Office location on Google Maps (no API key needed).
// For the exact pin: on maps.google.com find the office -> Share -> "Embed a map"
// -> copy only the src="..." link and paste it here.
const MAP_QUERY =
  "Tokyo Isesaki International Education Foundation, New Road, Pokhara, Nepal";
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

const BENEFITS: readonly [LucideIcon, string, string][] = [
  [CircleDollarSign, "Completely free", "No hidden fees or obligation."],
  [UserRound, "Personalized", "Advice based on your academic profile."],
  [GraduationCap, "Student-focused", "Your goals and wellbeing come first."],
  [CalendarDays, "Flexible", "Choose a time that works for you."],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Free Counselling"
        title="Let's talk about your future in Japan."
        text="Book a free counselling session, visit our New Road, Pokhara office, call us directly or send an enquiry for Japanese language classes and Japan study/work counselling."
        image={IMAGES.group}
        path="/contact"
      />
      <section className="section">
        <div className="container contact-layout">
          <aside>
            <SectionTitle
              eyebrow="Overview & Contact Details"
              title="Good plans begin with a conversation."
              text="Tokyo Isesaki International Education Foundation Pvt. Ltd. provides Japanese language teaching and Japan study/work counselling in Pokhara."
            />
            <div className="contact-cards">
              <article className="wide">
                <MapPin />
                <div>
                  <strong>Address</strong>
                  <span>
                    Near Baby Land, Ward 9, New Road, Pokhara, Gandaki Province
                    33700
                  </span>
                </div>
              </article>
              <article>
                <MessageCircle />
                <div>
                  <strong>Phone</strong>
                  <span>
                    <a href="tel:+97761577526">+977 61-577526</a> /{" "}
                    <a href="tel:+9779846574759">+977 984-6574759</a>
                  </span>
                </div>
              </article>
              <article>
                <FileText />
                <div>
                  <strong>Email</strong>
                  <span>
                    <a href="mailto:tokyoisesaki88@gmail.com">
                      tokyoisesaki88@gmail.com
                    </a>
                  </span>
                </div>
              </article>
              <article className="wide">
                <Clock3 />
                <div>
                  <strong>Hours</strong>
                  <span>Sunday–Friday, 6:00 AM – 6:00 PM</span>
                </div>
              </article>
              <article className="wide">
                <BadgeCheck />
                <div>
                  <strong>Registration &amp; Services</strong>
                  <span>
                    MOEST 2082/83 registered (Reg. No. 899) · Japanese language
                    teaching and Japan study/work counselling.
                  </span>
                  <div className="contact-ext-links">
                    <a
                      href="https://www.facebook.com/p/Tokyo-isesaki-International-education-foundation-100041318187193/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Facebook Page <ArrowUpRight size={13} />
                    </a>
                    <a
                      href="https://www.bestforstudies.com/consultancy/tokyo-isesaki-international-education-foundation-pvt-ltd"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Best For Studies Listing <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            </div>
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
          </aside>
          {/* "Book Counselling" buttons across the site link to /contact#book */}
          <div className="form-card" id="book">
            <h2>Book free counselling or send an enquiry</h2>
            <p>
              Tell us a little about yourself. To book a free counselling
              session, add your preferred date and time.
            </p>
            <EnquiryForm fields={CONTACT_FIELDS} button="Send Request" />
          </div>
        </div>
      </section>
      <section className="office-map" aria-label="Office location map">
        <div className="map-lines" />
        <iframe
          className="map-frame"
          src={MAP_EMBED_URL}
          title="Map showing Tokyo Isesaki International Education Foundation, New Road, Pokhara"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="map-pin">
          <MapPin />
          <strong>Tokyo Isesaki International Education Foundation</strong>
          <span>
            Near Baby Land, Ward 9, New Road, Pokhara, Gandaki Province 33700
          </span>
          <a
            className="btn btn-primary btn-small map-directions"
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
          </a>
        </div>
      </section>
    </>
  );
}
