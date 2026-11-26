import type { Metadata } from "next";
import { Clock3, FileText, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm, type Field } from "@/components/enquiry-form";
import { IMAGES } from "@/components/site-data";
import { ButtonLink, PageHero, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us",
};

const CONTACT_FIELDS: Field[] = [
  { label: "Full Name" },
  { label: "Email", type: "email" },
  { label: "Phone Number", type: "tel" },
  {
    label: "Preferred Study Level",
    options: ["+2 / Language", "Bachelor's", "Master's", "Vocational"],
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
    placeholder: "Tell us about your study goals",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your future in Japan."
        text="Ask a question, visit our office or send an enquiry. Our team is here to help you understand your options."
        image={IMAGES.group}
      />
      <section className="section">
        <div className="container contact-layout">
          <aside>
            <SectionTitle
              eyebrow="Get in touch"
              title="Good plans begin with a conversation."
              text="Speak with our team for clear, personal guidance—without pressure."
            />
            <div className="contact-cards">
              <article>
                <MapPin />
                <div>
                  <strong>Visit our office</strong>
                  <span>Mahendrapool, Pokhara, Nepal</span>
                </div>
              </article>
              <article>
                <MessageCircle />
                <div>
                  <strong>Call us</strong>
                  <span>+977 01 400 0000</span>
                </div>
              </article>
              <article>
                <FileText />
                <div>
                  <strong>Email us</strong>
                  <span>hello@tokyoishashaki.com</span>
                </div>
              </article>
              <article>
                <Clock3 />
                <div>
                  <strong>Office hours</strong>
                  <span>Sunday–Friday, 9:30–5:30</span>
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
          <strong>Tokyo Ishashaki</strong>
          <span>Mahendrapool, Pokhara, Nepal</span>
        </div>
      </section>
    </>
  );
}
