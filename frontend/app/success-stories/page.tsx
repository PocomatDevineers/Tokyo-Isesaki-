import type { Metadata } from "next";
import { ArrowRight, GraduationCap } from "lucide-react";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Success Stories",
};

const STORIES: readonly [string, string, string, string, string][] = [
  [
    "Aarati Shrestha",
    "Japanese Language",
    "Tokyo",
    "I felt supported from my first counselling session to my final document check.",
    IMAGES.student2,
  ],
  [
    "Prakash Rai",
    "IT & Technology",
    "Osaka",
    "The team helped me compare options honestly and prepare with a clear timeline.",
    IMAGES.student,
  ],
  [
    "Nirmala K.C.",
    "Business Management",
    "Fukuoka",
    "My parents and I always knew the next step. That made a big journey feel manageable.",
    IMAGES.study,
  ],
];

export default function SuccessPage() {
  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Every journey begins with a brave decision."
        text="Meet students who turned thoughtful planning, preparation and determination into a new beginning in Japan."
        image={IMAGES.hero}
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
                <img src={img} alt={n} />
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
