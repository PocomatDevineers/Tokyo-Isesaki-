import type { Metadata } from "next";
import Image from "next/image";
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink, CtaBand, PageHero, SectionTitle } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Tokyo Isesaki International Education Foundation Pvt. Ltd. (MOEST 2082/83 Reg. No. 899) in New Road, Pokhara—our mission, values, and Japan study advisors.",
  path: "/about",
});

// Managing Director's message: client-approved text, keep it word for word.
const MD_MESSAGE = [
  "It is my great pleasure to welcome you to the official website of Tokyo Isesaki International Education Foundation Pvt. Ltd. For more than 10 years, I have been dedicated to Japanese language education and to guiding Nepalese students who want to pursue higher education and build successful careers in Japan. Throughout this journey, I have seen how studying in Japan transforms students' lives by developing their knowledge, skills, confidence and global perspective.",
  "Our institution was founded with a clear vision: to promote quality Japanese language education in Nepal and to give reliable guidance to students who wish to pursue their academic and professional dreams in Japan. Tokyo, one of the world's leading cities, is a major centre for education, technology, business and culture. With excellent institutions, modern infrastructure and diverse opportunities, it is an attractive destination for Nepalese students. We give special priority to Tokyo, while also helping students explore suitable opportunities in other cities across Japan.",
  "We support students throughout their study-abroad journey: Japanese language preparation, career counselling, school and college selection, admission procedures, documentation, COE and visa guidance, and pre-departure orientation. Our goal is not simply to send students abroad, but to help them build a successful and meaningful future.",
  "We also believe that understanding Japanese culture is an essential part of learning the language. That is why we encourage students to experience Japanese traditions and lifestyle through activities such as the Tanabata Festival, sushi-making, origami, kanji quizzes, traditional Japanese dress and the Japanese tea ceremony.",
  "Honesty, transparency, professionalism and student satisfaction are the foundations of our work. We believe that quality education, proper guidance, dedication and discipline are the keys to success.",
  "Our long-term vision is to strengthen the educational and cultural relationship between Nepal and Japan, and to create new opportunities for Nepalese youth to achieve their dreams and build an international future.",
  "Finally, I would like to express my sincere gratitude to all our students, parents, educational partners and well-wishers for their continued trust and support.",
] as const;

const MD_QUOTE =
  "Our mission is not simply to teach the Japanese language; it is to turn students' dreams into reality and create opportunities for a brighter international future.";

// Counsellor's message: client-approved text, keep it word for word.
const COUNSELLOR_INTRO = [
  "Dear Students,",
  "Namaste and warm greetings from Tokyo Isesaki International Education Foundation, New Road, Pokhara.",
  "If you are dreaming of studying in Japan, you are already on the right path. Japan offers more than world-class education. It teaches discipline and respect, opens real opportunities, and helps you build a bright future for yourself and your family.",
  "As your Counsellor and Documentation Officer, I am here to guide you at every step.",
] as const;

const COUNSELLOR_POINTS: readonly [string, string][] = [
  [
    "Choosing the right path",
    "We help you choose the right Japanese language school, college or university for your academic background, your goals and your budget, not simply what is popular.",
  ],
  [
    "Japanese language preparation",
    "We guide your NAT, JLPT and J-CERT preparation, so you can meet your language requirement with confidence and settle into life in Japan more easily.",
  ],
  [
    "Complete documentation support",
    "From academic and financial documents and the affidavit to the COE application and visa interview preparation, we check every paper carefully so you can apply with confidence.",
  ],
  [
    "Honest guidance",
    "We believe in transparent counselling. We tell you the real cost, process, timeline and job opportunities in Japan. No false promises, only honest guidance.",
  ],
];

const COUNSELLOR_CLOSING = [
  "Studying in Japan takes patience, hard work and the right guidance. If you are serious, disciplined and ready to learn, a wonderful future is waiting for you in Japan.",
  "Please visit us for a free counselling session. Bring your academic documents and your questions, and we will plan your journey together.",
] as const;

// [photo, width, height, alt text, caption, extra class]
const GALLERY: readonly [string, number, number, string, string, string?][] = [
  [
    "/images/orientation-farewell-students.webp",
    1614,
    1069,
    "Students and staff in red scarves posing in front of the Tokyo Isesaki Orientation & Farewell Programme banner",
    "Orientation and Farewell Programme, 10th anniversary, 2082 Chaitra 20, City Square Banquet & Restaurant, Pokhara",
  ],
  [
    "/images/teacher-training-japan-foundation.webp",
    1422,
    1071,
    "A large group of Japanese language teachers posing in a hall beside a Japan Foundation banner",
    "Japanese Language Teacher Training in Pokhara with the Japan Foundation",
  ],
  [
    "/images/teacher-seminar-certificate.webp",
    1618,
    1084,
    "Raju Gautam holding his certificate of participation next to the seminar trainer",
    "Raju Gautam receiving his certificate at the Japanese Language Teacher's Seminar, 28 July 2025",
  ],
  [
    "/images/tanabata-festival.webp",
    601,
    1075,
    "Hanging colourful paper decorations on bamboo branches for Tanabata",
    "Tanabata Festival celebration",
    "gallery-img-top",
  ],
  [
    "/images/orientation-farewell-team.webp",
    1614,
    1074,
    "Tokyo Isesaki staff seated in front of students below the Orientation & Farewell Programme banner",
    "Our team with students at the Orientation and Farewell Programme",
  ],
];

const VALUES: readonly [LucideIcon, string, string][] = [
  [HeartHandshake, "Care", "Every student is treated as an individual."],
  [ShieldCheck, "Integrity", "Clear, responsible and honest advice."],
  [Sparkles, "Excellence", "Careful work and high standards."],
  [Users, "Partnership", "Students, parents and schools move together."],
];

const TRUST_STATS: readonly [string, string][] = [
  ["10+", "Years in Japanese language education"],
  ["Free", "First counselling session"],
  // Non-breaking spaces keep each "·" with the word before it when the line wraps.
  ["NAT\u00a0· JLPT\u00a0· J-CERT", "Language exam preparation"],
  ["MOEST 899", "Registered with the Ministry of Education"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Helping Nepalese students reach their dreams in Japan."
        text="We combine personal care, informed guidance and a practical process to make international education feel clear and achievable."
        image="/images/orientation-farewell-team.webp"
        imageAlt="Tokyo Isesaki team with students at the Orientation and Farewell Programme"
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
              src="/images/orientation-farewell-students.webp"
              alt="Students and staff gathered at the Tokyo Isesaki Orientation and Farewell Programme in Pokhara"
              width={1614}
              height={1069}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <Image
              className="floating-image"
              src="/images/teacher-training-japan-foundation.webp"
              alt="Japanese language teachers at a Japan Foundation teacher training session in Pokhara"
              width={1422}
              height={1071}
              sizes="(max-width: 760px) 42vw, 240px"
            />
          </div>
        </div>
      </section>
      <section id="md-message" className="section msg-section msg-md">
        <div className="container">
          <div className="msg-grid msg-grid-md">
            <figure className="msg-portrait msg-portrait-sm">
              <div className="msg-portrait-frame">
                <Image
                  src="/images/raju-gautam.webp"
                  alt="Portrait of Raju Gautam, Managing Director of Tokyo Isesaki"
                  width={380}
                  height={475}
                  sizes="320px"
                />
              </div>
              <figcaption>
                <strong>Raju Gautam</strong>
                <span>Managing Director</span>
              </figcaption>
            </figure>
            <div className="msg-body">
              <SectionTitle
                eyebrow="Welcome"
                title="Message from the Managing Director"
              />
              <div className="msg-letter">
                {MD_MESSAGE.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          </div>
          <blockquote className="msg-quote">
            <p>“{MD_QUOTE}”</p>
          </blockquote>
          <div className="msg-signature">
            <p>With best wishes,</p>
            <p className="msg-sign-name">Raju Gautam</p>
            <p>Managing Director</p>
            <p>Tokyo Isesaki International Education Foundation Pvt. Ltd.</p>
          </div>
        </div>
      </section>
      <section
        id="counsellor-message"
        className="section cream-section msg-section"
      >
        <div className="container msg-grid msg-grid-reverse">
          <figure className="msg-portrait">
            <div className="msg-portrait-frame">
              <Image
                src="/images/bhagawati-bhandari-gautam.webp"
                alt="Portrait of Mrs. Bhagawati Bhandari Gautam, Counsellor and Documentation Officer at Tokyo Isesaki"
                width={580}
                height={725}
                sizes="(max-width: 760px) calc(100vw - 28px), 420px"
              />
            </div>
            <figcaption>
              <strong>Mrs. Bhagawati Bhandari Gautam</strong>
              <span>Counsellor and Documentation Officer</span>
            </figcaption>
          </figure>
          <div className="msg-body">
            <SectionTitle
              eyebrow="From our counselling desk"
              title="A message from your counsellor"
            />
            <div className="msg-letter">
              {COUNSELLOR_INTRO.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <ol className="msg-points">
              {COUNSELLOR_POINTS.map(([title, text], i) => (
                <li key={title}>
                  <span className="msg-point-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>
                    <strong>{title}</strong> — {text}
                  </p>
                </li>
              ))}
            </ol>
            <div className="msg-letter">
              {COUNSELLOR_CLOSING.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="msg-signature">
              <p>With best wishes,</p>
              <p className="msg-sign-name">Mrs. Bhagawati Bhandari Gautam</p>
              <p>Counsellor and Documentation Officer</p>
              <p>
                Tokyo Isesaki International Education Foundation, New Road,
                Pokhara
              </p>
            </div>
            <p className="msg-tagline">
              Your Dream, Our Guidance — Let&apos;s Go to Japan Together.
            </p>
            <ButtonLink to="/contact#book">
              Book a free counselling session
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Life at Tokyo Isesaki"
            title="Activities and events"
          />
          <div className="gallery-grid">
            {GALLERY.map(([src, w, h, alt, caption, extra]) => (
              <figure className="gallery-item" key={src}>
                <div className="gallery-frame">
                  <Image
                    className={extra}
                    src={src}
                    alt={alt}
                    width={w}
                    height={h}
                    sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1024px) 50vw, 380px"
                  />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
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
          <div className="stats-grid light-stats msg-stats">
            {TRUST_STATS.map(([n, l]) => (
              <div className="stat" key={l}>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
