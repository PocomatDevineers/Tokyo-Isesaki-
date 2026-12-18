import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, GraduationCap } from "lucide-react";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Success Stories",
  description:
    "Read real journeys from Nepali students guided by Tokyo Isesaki from Pokhara to Japanese language schools, vocational colleges, and universities across Japan.",
  path: "/success-stories",
});

const STORIES: readonly [string, string, string, string, string][] = [
  [
    "Aarati Shrestha",
    "Japanese Language",
    "Tokyo",
    "I felt supported from my first counselling session to my final document check.",
    IMAGES.tokyo,
  ],
  [
    "Prakash Rai",
    "IT & Technology",
    "Osaka",
    "The team helped me compare options honestly and prepare with a clear timeline.",
    IMAGES.osaka,
  ],
  [
    "Nirmala K.C.",
    "Business Management",
    "Fukuoka",
    "My parents and I always knew the next step. That made a big journey feel manageable.",
    IMAGES.fukuoka,
  ],
];

export default function SuccessPage() {
  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Every journey begins with a brave decision."
        text="Meet students who turned thoughtful planning, preparation and determination into a new beginning in Japan."
        image="/images/orientation-farewell-students.webp"
        imageAlt="Students and staff at the Tokyo Isesaki Orientation and Farewell Programme"
        path="/success-stories"
      />
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Student journeys"
            title="From Nepal to new possibilities"
          />
          <div className="story-stack">
            {STORIES.map(([n, p, d, q, img], i) => (
              <article
                className={`story-card ${i % 2 ? "reverse" : ""}`}
                key={n}
              >
                <Image
                  src={img}
                  alt={`${d}, Japan, where ${n} now studies`}
                  width={720}
                  height={600}
                  sizes="(max-width: 760px) 100vw, 460px"
                />
                <div>
                  <span className="eyebrow">
                    Story {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2>{n}</h2>
                  <p className="story-program">
                    <GraduationCap />
                    {p} · {d}, Japan
                  </p>
                  <blockquote>“{q}”</blockquote>
                  <div className="journey-mini">
                    <span>
                      <small>Before Japan</small>Exploring options
                    </span>
                    <ArrowRight />
                    <span>
                      <small>Application</small>Guided preparation
                    </span>
                    <ArrowRight />
                    <span>
                      <small>Now</small>Studying in {d}
                    </span>
                  </div>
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
