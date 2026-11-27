import type { Metadata } from "next";
import Image from "next/image";
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Tokyo Isesaki International Education Foundation Pvt. Ltd. (MOEST 2082/83 Reg. No. 899) in New Road, Pokhara—our mission, values, and Japan study advisors.",
  path: "/about",
});

const TEAM: readonly [string, string][] = [
  ["Maya Shrestha", "Senior Counsellor"],
  ["Rajan Adhikari", "Japan Education Advisor"],
  ["Nisha Karki", "Documentation Officer"],
  ["Suman Rai", "Visa Support Officer"],
  ["Yuki Tanaka", "Language Advisor"],
];

const VALUES: readonly [LucideIcon, string, string][] = [
  [HeartHandshake, "Care", "Every student is treated as an individual."],
  [ShieldCheck, "Integrity", "Clear, responsible and honest advice."],
  [Sparkles, "Excellence", "Careful work and high standards."],
  [Users, "Partnership", "Students, parents and schools move together."],
];

const TRUST_STATS: readonly [string, string][] = [
  ["500+", "Students guided"],
  ["10+", "Institution connections"],
  ["8", "Support stages"],
  ["1:1", "Personal counselling"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Helping Nepalese students reach their dreams in Japan."
        text="We combine personal care, informed guidance and a practical process to make international education feel clear and achievable."
        image={IMAGES.group}
        path="/about"
      />
      <section className="section">
        <div className="container split-layout">
          <div>
            <SectionTitle
              eyebrow="Overview & Registration"
              title="Built around one belief: good guidance changes lives."
              text="Tokyo Isesaki International Education Foundation Pvt. Ltd. is a MOEST 2082/83 registered institution (Reg. No. 899) located Near Baby Land, Ward 9, New Road, Pokhara, Gandaki Province 33700."
            />
            <p className="lead-copy">
              Specialising in Japanese language teaching and Japan study &amp;
              work counselling, we stay open Sunday–Friday from 6:00 AM to 6:00
              PM so students and families in Pokhara receive transparent,
              dependable guidance at every stage.
            </p>
            <div className="value-pills">
              <span>MOEST 2082/83 · Reg. No. 899</span>
              <span>Japanese Language Teaching</span>
              <span>Study &amp; Work Counselling</span>
              <span>New Road, Pokhara</span>
            </div>
          </div>
          <div className="image-composition">
            <Image
              className="main-image"
              src={IMAGES.group}
              alt="Education advisors"
              width={800}
              height={600}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <Image
              className="floating-image"
              src={IMAGES.study}
              alt="Student counselling"
              width={480}
              height={320}
              sizes="(max-width: 760px) 42vw, 240px"
            />
          </div>
        </div>
      </section>
      <section className="section cream-section">
        <div className="container mission-grid">
          <article>
            <span>01</span>
            <h3>Our mission</h3>
            <p>
              Empower Nepali students with reliable information, personal
              guidance and end-to-end support.
            </p>
          </article>
          <article className="featured">
            <span>02</span>
            <h3>Our vision</h3>
            <p>
              Become Nepal&apos;s most trusted bridge to Japanese education,
              known for outcomes and integrity.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Our promise</h3>
            <p>
              Communicate clearly, protect student interests and remain
              available throughout the journey.
            </p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Our values"
            title="The standards behind every conversation"
          />
          <div className="feature-grid four">
            {VALUES.map(([Icon, t, d]) => (
              <article className="feature-card" key={t}>
                <div className="icon-box">
                  <Icon />
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="container">
          <SectionTitle
            center
            light
            eyebrow="Why students trust us"
            title="Focused experience. Personal attention. Clear progress."
          />
          <div className="stats-grid light-stats">
            {TRUST_STATS.map(([n, l]) => (
              <div className="stat" key={l}>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="People behind your journey"
            title="Meet our team"
          />
          <div className="team-grid">
            {TEAM.map(([n, r], i) => (
              <article key={n}>
                <div className="team-photo">
                  <Image
                    src={i % 2 ? IMAGES.student : IMAGES.student2}
                    alt={n}
                    width={400}
                    height={500}
                    sizes="(max-width: 420px) 100vw, (max-width: 760px) 50vw, (max-width: 1240px) 33vw, 230px"
                  />
                </div>
                <h3>{n}</h3>
                <p>{r}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
