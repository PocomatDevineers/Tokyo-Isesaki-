import type { Metadata } from "next";
import {
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  FileText,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { EnquiryForm, type Field } from "@/components/enquiry-form";
import { IMAGES } from "@/components/site-data";
import { ButtonLink, PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Our Pokhara Office",
  description:
    "Visit Tokyo Isesaki International Education Foundation Near Baby Land, Ward 9, New Road, Pokhara (Sun–Fri, 6 AM – 6 PM), call +977 61-577526 / 984-6574759, or send an online enquiry.",
  path: "/contact",
});

const CONTACT_FIELDS: Field[] = [
  { label: "Full Name" },
  { label: "Email", type: "email" },
  { label: "Phone Number", type: "tel" },
  {
    label: "Preferred Pathway",
    options: [
      "+2 / Japanese Language",
      "Bachelor's",
      "Master's",
      "Vocational",
      "Japan Work / SSW",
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
  {
    label: "Message",
    type: "textarea",
    wide: true,
    placeholder: "Tell us about your study or work goals in Japan",
  },
];



export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your future in Japan."
        text="Visit our New Road, Pokhara office, call us directly or send an enquiry for Japanese language classes and Japan study/work counselling."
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
            <ButtonLink>Book Free Counselling</ButtonLink>
          </aside>
          <div className="form-card">
            <h2>Send an enquiry</h2>
            <p>
              Complete the form and a counsellor will respond within one working
              day.
            </p>
            <EnquiryForm fields={CONTACT_FIELDS} />
          </div>
        </div>
      </section>
      <section className="map-placeholder">
        <div className="map-lines" />
        <div className="map-pin">
          <MapPin />
          <strong>Tokyo Isesaki International Education Foundation</strong>
          <span>
            Near Baby Land, Ward 9, New Road, Pokhara, Gandaki Province 33700
          </span>
        </div>
      </section>
    </>
  );
}
