import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { IMAGES, SERVICES } from "@/components/site-data";
import {
  ButtonLink,
  CtaBand,
  PageHero,
  SectionTitle,
} from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services — Japanese Language & Visa Guidance",
  description:
    "Explore end-to-end Japan study and work counselling, JLPT/NAT Japanese language classes in Pokhara, school selection, COE documentation, visa preparation, and arrival support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Complete support for your Japan journey."
        text="Expert guidance, careful preparation and personal support—before, during and after your application."
        image="/images/meeting-japanese-guests.webp"
        imageAlt="The Tokyo Isesaki team with Japanese guests at a meeting"
        imagePosition="50% 68%"
        path="/services"
      />
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="End-to-end guidance"
            title="Support designed around you"
            text="Choose only what you need, or let our team guide your full journey through one connected process."
          />
          <div className="services-page-grid">
            {SERVICES.map(([Icon, title, text], i) => (
              <article className="service-detail" key={title}>
                <span className="service-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="icon-box">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href="/contact#book">
                  Discuss this service <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section cream-section">
        <div className="container split-layout">
          <Image
            className="rounded-media"
            src={IMAGES.counselling}
            alt="A counsellor talking one-to-one with a student"
            width={800}
            height={600}
            sizes="(max-width: 760px) 100vw, 560px"
          />
          <div>
            <SectionTitle
              eyebrow="Personal, not packaged"
              title="A plan made for your profile"
            />
            <div className="check-list">
              {[
                "Academic and career goal review",
                "Realistic pathway and intake planning",
                "Clear fees and document checklist",
                "Regular progress updates",
                "Pre-departure and transition support",
              ].map((x) => (
                <div key={x}>
                  <CheckCircle2 />
                  <span>{x}</span>
                </div>
              ))}
            </div>
            <ButtonLink>Talk to a counsellor</ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
