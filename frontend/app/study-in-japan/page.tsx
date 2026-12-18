import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  GraduationCap,
  Map,
  MapPin,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { DESTINATIONS, IMAGES } from "@/components/site-data";
import { CtaBand, PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Study in Japan Guide from Nepal",
  description:
    "Complete guide to studying in Japan from Nepal: education pathways, top student cities (Tokyo, Osaka, Kyoto, Nagoya, Fukuoka), tuition, scholarships, part-time work, and COE timeline.",
  path: "/study-in-japan",
});

const INFO_ITEMS: readonly [LucideIcon, string, string][] = [
  [
    GraduationCap,
    "Education system",
    "Language schools, vocational colleges, universities and graduate schools create flexible routes.",
  ],
  [
    Building2,
    "Types of institutions",
    "Choose by qualification, teaching language, specialisation and outcomes.",
  ],
  [
    CircleDollarSign,
    "Cost of studying",
    "Tuition varies. We help you build a realistic total-cost plan.",
  ],
  [
    WalletCards,
    "Living expenses",
    "Plan for housing, food, transport, insurance and personal spending.",
  ],
  [
    Award,
    "Scholarships",
    "Government, university and private support may be available.",
  ],
  [
    BriefcaseBusiness,
    "Part-time work",
    "Eligible students may work within visa rules while prioritising study.",
  ],
];

const APPLICATION_TIMELINE: readonly [string, string][] = [
  ["12–15 months", "Counselling, language and budget planning"],
  ["9–12 months", "Institution and document preparation"],
  ["6–9 months", "Applications and institution review"],
  ["3–6 months", "COE and visa documentation"],
  ["1–2 months", "Travel and pre-departure"],
  ["Arrival", "Orientation and your new beginning"],
];

export default function StudyJapanPage() {
  return (
    <>
      <PageHero
        eyebrow="Study in Japan"
        title="Learn globally. Live boldly. Build your future."
        text="A complete guide to the education, destinations, costs and opportunities awaiting international students in Japan."
        image={IMAGES.pagodaFuji}
        imageAlt="Chureito Pagoda with Mount Fuji behind"
        imagePosition="65% 65%"
        path="/study-in-japan"
      />
      <section className="section">
        <div className="container split-layout">
          <div>
            <SectionTitle
              eyebrow="Why Japan"
              title="A place where tradition meets tomorrow"
              text="Japan offers rigorous education, exceptional public infrastructure and access to an innovative economy."
            />
            <div className="check-list two-col">
              {[
                "Respected qualifications",
                "Safe and clean cities",
                "Leading technology",
                "Rich culture and language",
                "International careers",
                "Excellent transport",
              ].map((x) => (
                <div key={x}>
                  <CheckCircle2 />
                  <span>{x}</span>
                </div>
              ))}
            </div>
          </div>
          <Image
            className="rounded-media"
            src={IMAGES.sakura}
            alt="Japan in cherry blossom season"
            width={800}
            height={600}
            sizes="(max-width: 760px) 100vw, 560px"
          />
        </div>
      </section>
      <section className="section cream-section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Plan with confidence"
            title="What students need to know"
          />
          <div className="info-grid">
            {INFO_ITEMS.map(([Icon, t, d]) => (
              <article key={t}>
                <Icon />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section map-section">
        <div className="container">
          <div className="title-row">
            <SectionTitle
              light
              eyebrow="Explore destinations"
              title="Where could Japan take you?"
              text="Select a city that matches your budget, learning goals and pace of life."
            />
            <div className="map-legend">
              <Map />
              Destination guide
            </div>
          </div>
          <div className="destination-grid">
            {DESTINATIONS.map(([name, text, img]) => (
              <article className="city-card" key={name}>
                <Image
                  src={img}
                  alt={name}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 960px) 50vw, 380px"
                />
                <div>
                  <span>
                    <MapPin size={14} /> Japan
                  </span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Application timeline"
            title="From exploration to arrival"
          />
          <div className="large-timeline">
            {APPLICATION_TIMELINE.map(([t, d], i) => (
              <article key={t}>
                <span>{i + 1}</span>
                <div>
                  <strong>{t}</strong>
                  <p>{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
