import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Courses & Study Pathways in Japan",
  description:
    "Explore Japanese language programs, vocational (Senmon) courses, IT, engineering, business, hospitality, healthcare, and design study pathways in Japan.",
  path: "/courses",
});

const COURSES: readonly [string, string, string, string][] = [
  [
    "Japanese Language",
    "Build fluency and prepare for academic progression.",
    IMAGES.brushWriting,
    "1–2 years",
  ],
  [
    "Vocational Courses",
    "Practical training connected to industry careers.",
    IMAGES.classroom,
    "2 years",
  ],
  [
    "Business",
    "Explore international business, finance and entrepreneurship.",
    IMAGES.business,
    "2–4 years",
  ],
  [
    "IT & Technology",
    "Build skills in software, data, networks and digital innovation.",
    IMAGES.coding,
    "2–4 years",
  ],
  [
    "Engineering",
    "Learn in one of the world's leading technology economies.",
    IMAGES.robotics,
    "2–4 years",
  ],
  [
    "Hospitality",
    "Prepare for tourism, hotels, culinary and service leadership.",
    IMAGES.hotelLobby,
    "2 years",
  ],
  [
    "Healthcare",
    "Explore care, health support and wellbeing pathways.",
    IMAGES.healthcare,
    "2–4 years",
  ],
  [
    "Design",
    "Develop creative thinking across visual, product and digital design.",
    IMAGES.design,
    "2–4 years",
  ],
  [
    "Business Management",
    "Gain practical leadership and organisational capability.",
    IMAGES.presentation,
    "2–4 years",
  ],
];

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Choose a course. Create your direction."
        text="Explore programs that connect your interests with meaningful study and career opportunities in Japan."
        image={IMAGES.lectureHall}
        path="/courses"
      />
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Explore by field"
            title="Study options for every ambition"
          />
          <div className="course-grid">
            {COURSES.map(([t, d, img, time]) => (
              <article className="image-card course-card" key={t}>
                <div className="image-wrap">
                  <Image
                    src={img}
                    alt={`${t} course in Japan`}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 960px) 50vw, 380px"
                  />
                  <span className="duration">
                    <Clock3 size={14} />
                    {time}
                  </span>
                </div>
                <div className="card-body">
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <Link href="/contact#book">
                    Find a program <ArrowRight size={16} />
                  </Link>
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
